// 使用gsap Observer完成八边形立体展览
import { memo, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { Observer, Draggable } from 'gsap/all'
import "./index.scss"

gsap.registerPlugin(Draggable)
const Octagonal = memo(() => {
	useLayoutEffect(() => {
		const images = gsap.utils.toArray('.octangonal-item ') as Element[]
		const dragDistancePerRotation = 1000,
			radius = 400, // 旋转的半径
			proxy = document.createElement('div'),
			progressWrap = gsap.utils.wrap(0, 1), // 返回给定索引之后的范围中数字的下一项，超出最大值时回到开头，超出最小值回到结尾
			spin = gsap.fromTo(
				images,
				{
					rotationY: (i) => (i * 360) / images.length,
				},
				{
					rotationY: '-=360',
					duration: 20,
					ease: 'none',
					repeat: -1,
					transformOrigin: '50% 50%' + -radius + 'px',
				}
			)
		// 拖动时会重新赋值，不能用 const
		let startProgress: number | undefined

		Draggable.create(proxy, {
			trigger: '.octangonal',
			type: 'x', // 只能在x轴上拖动，向左向右
			inertia: true, // 开启惯性
			allowNativeTouchScrolling: true, // 允许本机触摸滚动
			onDrag: updateRotation, // 拖动的函数
			onPress() { // 按住元素时触发
				gsap.killTweensOf(spin); // 终止补间
				spin.timeScale(0); // 在动画中缩放时间的因子， 1为正常速度，0 没有速度
				startProgress = spin.progress(); // 获取，设置补间的进度
			},
			onThrowUpdate: updateRotation, // 每次更新/渲染InertiaPlugin补间时都要调用的函数
			onRelease() { // 释放元素
				if (!this.tween || !this.tween.isActive()) { // 如果没有补间动画或者有但是没启动则正常运行
					gsap.to(spin, { timeScale: 1, duration: 1 })
				}
			},
			onThrowComplete() { // InertiaPlugin补间完成时都要调用的函数
				gsap.to(spin, { timeScale: 1, duration: 1 })
			}
		})

		function updateRotation() {
			// this 指向Draggable实例
			const p = startProgress + (this.startX - this.x) / dragDistancePerRotation
			spin.progress(progressWrap(p))
		}

		let num = 1 // 空值缩小时到0.3后不再继续缩小
		Observer.create({
			target: '.octangonal',
			type: 'wheel,pointer',
			wheelSpeed: 0.5,
			onWheel: (res) => {
				if (res.deltaY > 0) {
					gsap.from('.octangonal', {
						scale: num,
						onStart() {
							if (num >= 0.3) {
								num -= 0.1
							}
						},
					})
				} else {
					gsap.from('.octangonal', {
						scale: '+=0.1'
					})
				}
			}
		})
	}, [])
	return (
		<div className='relative h-[450px] mt-50 flex justify-center items-center text-center text-14 text-5xl octangonal' >
			<div className='octangonal-item absolute bg-3 opacity-60 h-[300px] w-[180px]'>
				8
			</div>
			<div className='octangonal-item absolute bg-2 opacity-60 h-[300px] w-[180px]'>
				7
			</div>
			<div className='octangonal-item absolute bg-4 opacity-60 h-[300px] w-[180px]'>
				6
			</div>
			<div className='octangonal-item absolute bg-1 opacity-60 h-[300px] w-[180px]'>
				5
			</div>
			<div className='octangonal-item absolute bg-6 opacity-40 h-[300px] w-[180px]'>
				4
			</div>
			<div className='octangonal-item absolute bg-7 opacity-60 h-[300px] w-[180px]'>
				3
			</div>
			<div className='octangonal-item absolute bg-8 opacity-60 h-[300px] w-[180px]'>
				2
			</div>
			<div className='octangonal-item absolute bg-9 opacity-60 h-[300px] w-[180px]'>
				1
			</div>
		</div>
	)
})

export default Octagonal
