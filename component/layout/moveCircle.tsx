import { useLayoutEffect, useState } from 'react'
import '../../index.scss'

const color = [	'#ff0000',
		'#ff7300',
		'#fffb00',
		'#48ff00',
		'#00ffd5',
		'#002bff',
		'#7a00ff',
		'#ff00c8']

const moveCircle = () => {
	const [stars, setStars] = useState([{ x: -1, y: -1 }])
	const [position, setPosition] = useState({ x: 0, y: 0 })

	useLayoutEffect(() => {
		window.addEventListener('mousemove', moveStars)

		return () => {
			window.removeEventListener('mousemove', moveStars)
		}
	}, [stars])

	const moveStars = (e) => {
		const eleWidth = 16 // 元素大小
		const x = e.clientX - position.x
		const y = e.clientY - position.y
		const angle = Math.atan2(y, x)
		const distance = Math.min(20, Math.hypot(x, y))
		const offsetX = Math.cos(angle) * distance // 偏移量
		const offsetY = Math.sin(angle) * distance
		if (offsetX > 5 || offsetY > 5) {
			// 边界或溢出不添加
			if(e.clientX - eleWidth <= 0 || e.clientY - eleWidth <= 0) return;
			// 用来控制天街的元素不要太密集
			if(x > eleWidth || y > eleWidth) {
				stars.unshift({
					x: e.clientX,
					y: e.clientY,
				})
			}
		} else {
			// 添加新的效果
			// let _start = []

		}
		setStars([...stars])
		setPosition({ x: e.clientX, y: e.clientY })
	}

	return (
		<div className='starry-trail-container'>
			{stars.map((star, index) => (
				<div
					key={index}
					className='flower'
					style={{
						left: `${star.x}px`,
						top: `${star.y}px`,
						background: `${color[Math.floor(Math.random() * 8)]}`,
					}}
				/> 
			))}
		</div>
	)
}

export default moveCircle
