// 研究scrollTrigger
//下一个研究鼠标滑动展示的图案，每滑动30px会产生一个图案，然后图案自上而下落地消失，猜测，应该是把图案存储在一个数组中，当数组完时等待下一个滑动从0开时。
import { memo, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
const GsapScrollTrigger = memo(() => {
	const comp = useRef(null)
	useLayoutEffect(() => {
		const ctx = gsap.context(() => {
			const boxes = gsap.utils.toArray(['#box1', '#box2', '#box3']) // 相当于["#box1","#box2","#box3"]
			boxes.forEach((box: HTMLElement) =>
				gsap.to(box, {
					x: 150,
					rotation: 360,
					duration: 1,
					delay: 2,
					// scrollTrigger: {
					// 	trigger: box, // 这里只能是单独的选择器，所以遍历
					// 	start: 'top center',
					// 	end: '+=500',
					// 	scrub: true,
					// 	toggleActions: 'restart pause reverse pause',
					// },
				})
			)
		}, comp)

		return () => ctx.revert()
	}, [])
	return (
		<div
			ref={comp}
			className='flex-center column'
		>
			<div
				id='box1'
				className='w-100 h-100 bg-1'
			>
				1
			</div>
			<div
				id='box2'
				className='w-100 h-100 bg-2'
			>
				2
			</div>
			<div
				id='box3'
				className='w-100 h-100 bg-3'
			>
				3
			</div>
		</div>
	)
})

export default GsapScrollTrigger
