import { memo, useContext, useEffect, useRef } from 'react'
import { ThemeContext } from '@store/context'

const TRAIL_LIFE = 520 // 每个拖尾点的存活时间（毫秒）
const MAX_POINTS = 44 // 拖尾点上限，避免无限增长

const MouseTrail = memo(() => {
	// true: 白天；false：黑夜
	const theme = useContext(ThemeContext)
	const themeRef = useRef(theme)
	themeRef.current = theme
	const canvasRef = useRef<HTMLCanvasElement | null>(null)

	useEffect(() => {
		const canvas = canvasRef.current
		if (!canvas) return
		// 仅在完全没有悬停能力的触屏设备上关闭
		if (window.matchMedia('(hover: none)').matches) return

		const context = canvas.getContext('2d')
		if (!context) return

		let width = 0
		let height = 0
		const resize = () => {
			const ratio = Math.min(window.devicePixelRatio || 1, 2)
			width = window.innerWidth
			height = window.innerHeight
			canvas.width = Math.floor(width * ratio)
			canvas.height = Math.floor(height * ratio)
			canvas.style.width = `${width}px`
			canvas.style.height = `${height}px`
			context.setTransform(ratio, 0, 0, ratio, 0, 0)
		}
		resize()

		const points: Array<{ x: number; y: number; life: number }> = []
		const target = { x: -100, y: -100 }
		const smooth = { x: -100, y: -100 }
		let active = false
		let lastX = -100
		let lastY = -100
		let dirty = { x: 0, y: 0, w: 0, h: 0 }

		const onMove = (event: PointerEvent) => {
			target.x = event.clientX
			target.y = event.clientY
			// 第一次移动时直接对齐，避免从屏幕外拖出一条线
			if (smooth.x < 0) {
				smooth.x = target.x
				smooth.y = target.y
				lastX = target.x
				lastY = target.y
			}
			active = true
		}
		const onLeave = () => {
			active = false
		}

		window.addEventListener('pointermove', onMove, { passive: true })
		window.addEventListener('resize', resize)
		document.documentElement.addEventListener('pointerleave', onLeave)

		let frame = 0
		let previous = performance.now()

		const draw = (now: number) => {
			// 限制单帧步长，切后台再回来不会跳变
			const delta = Math.min(now - previous, 48)
			previous = now

			// 帧率无关的缓动，鼠标跟随更顺滑
			const ease = 1 - Math.pow(1 - 0.32, delta / 16.67)
			smooth.x += (target.x - smooth.x) * ease
			smooth.y += (target.y - smooth.y) * ease

			if (active && Math.hypot(smooth.x - lastX, smooth.y - lastY) > 1.2) {
				points.push({ x: smooth.x, y: smooth.y, life: 1 })
				lastX = smooth.x
				lastY = smooth.y
				if (points.length > MAX_POINTS) {
					points.splice(0, points.length - MAX_POINTS)
				}
			}

			// 只清理上一帧画过的区域，避免整屏重绘
			context.clearRect(dirty.x, dirty.y, dirty.w, dirty.h)

			const dark = !themeRef.current
			const rgb = dark ? '168,255,146' : '74,160,90'
			context.globalCompositeOperation = dark ? 'lighter' : 'source-over'
			context.lineCap = 'round'
			context.lineJoin = 'round'

			let minX = Number.POSITIVE_INFINITY
			let minY = Number.POSITIVE_INFINITY
			let maxX = Number.NEGATIVE_INFINITY
			let maxY = Number.NEGATIVE_INFINITY

			for (let index = 0; index < points.length; index += 1) {
				const point = points[index]
				point.life -= delta / TRAIL_LIFE
				if (point.life <= 0) continue
				const alpha = Math.pow(point.life, 1.5) * (dark ? 0.75 : 0.42)
				const radius = 1.2 + point.life * (dark ? 7 : 5.5)

				// 相邻点连线，形成连续的彗星尾
				const previous = index > 0 ? points[index - 1] : null
				if (previous && previous.life > 0) {
					const lineLife = Math.min(previous.life, point.life)
					context.beginPath()
					context.strokeStyle = `rgba(${rgb},${Math.pow(lineLife, 1.5) * (dark ? 0.4 : 0.2)})`
					context.lineWidth = 0.8 + point.life * (dark ? 6 : 5)
					context.moveTo(previous.x, previous.y)
					context.lineTo(point.x, point.y)
					context.stroke()
				}

				context.beginPath()
				context.fillStyle = `rgba(${rgb},${alpha})`
				context.arc(point.x, point.y, radius, 0, Math.PI * 2)
				context.fill()

				minX = Math.min(minX, point.x - radius)
				minY = Math.min(minY, point.y - radius)
				maxX = Math.max(maxX, point.x + radius)
				maxY = Math.max(maxY, point.y + radius)
			}

			while (points.length > 0 && points[0].life <= 0) {
				points.shift()
			}

			// 鼠标头部柔光
			if (active) {
				const glow = context.createRadialGradient(
					smooth.x,
					smooth.y,
					0,
					smooth.x,
					smooth.y,
					26
				)
				glow.addColorStop(0, `rgba(${rgb},${dark ? 0.42 : 0.26})`)
				glow.addColorStop(1, `rgba(${rgb},0)`)
				context.beginPath()
				context.fillStyle = glow
				context.arc(smooth.x, smooth.y, 26, 0, Math.PI * 2)
				context.fill()

				context.beginPath()
				context.fillStyle = `rgba(${rgb},${dark ? 0.95 : 0.75})`
				context.arc(smooth.x, smooth.y, 2.8, 0, Math.PI * 2)
				context.fill()

				minX = Math.min(minX, smooth.x - 26)
				minY = Math.min(minY, smooth.y - 26)
				maxX = Math.max(maxX, smooth.x + 26)
				maxY = Math.max(maxY, smooth.y + 26)
			}

			dirty =
				maxX > minX
					? {
						x: minX - 8,
						y: minY - 8,
						w: maxX - minX + 16,
						h: maxY - minY + 16,
					}
					: { x: 0, y: 0, w: 0, h: 0 }

			frame = requestAnimationFrame(draw)
		}

		frame = requestAnimationFrame(draw)

		return () => {
			cancelAnimationFrame(frame)
			window.removeEventListener('pointermove', onMove)
			window.removeEventListener('resize', resize)
			document.documentElement.removeEventListener('pointerleave', onLeave)
		}
	}, [])

	return (
		<canvas
			ref={canvasRef}
			aria-hidden='true'
			className='fixed inset-0 z-50 pointer-events-none'
		/>
	)
})

export default MouseTrail
