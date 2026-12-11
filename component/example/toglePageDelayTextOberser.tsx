// a demo for toggle page and text delay show 2
import { memo, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { Observer } from 'gsap/all'

gsap.registerPlugin(Observer)
const ObserverLay = memo(() => {
	const drag = useRef(null)
	useLayoutEffect(() => {
		const ctx = gsap.context(() => {
			const sections = document.querySelectorAll('section'),
				images = document.querySelectorAll('#bg'),
				outerWrappers = gsap.utils.toArray('#outer'),
				innerWrappers = gsap.utils.toArray('#inner'),
				wrap = gsap.utils.wrap(0, sections.length - 1) // 关于不能循环往复的问题，数组的长度拿多了
			let currentIndex = -1,
				animating = false

			gsap.set(outerWrappers, { yPercent: 100 })
			gsap.set(innerWrappers, { yPercent: -100 })

			function gotoSection(index: number, direction: number) {
				// 切屏
				index = wrap(index) // 限制了范围
				animating = true
				const fromTop = direction === -1, // 向下滚
					tl = gsap.timeline({
						defaults: { duration: 1.25, ease: 'power1.inOut' },
						onComplete: () => (animating = false),
					})
				if (currentIndex >= 0) {
					gsap.set(sections[currentIndex], { zIndex: 0 })
					tl.to(images[currentIndex], { yPercent: -15 * Number(fromTop) }).set(
						sections[currentIndex],
						{ autoAlpha: 0 }
					)
				}
				gsap.set(sections[index], { autoAlpha: 1, zIndex: 1 })
				tl.fromTo(
					[outerWrappers[index], innerWrappers[index]],
					{
						yPercent: (i) => (i ? -100 * Number(fromTop) : 100 * Number(fromTop)),
					},
					{
						yPercent: 0,
					},
					0
				).fromTo(images[index], { yPercent: 15 * Number(fromTop) }, { yPercent: 0 }, 0)

				currentIndex = index
			}

			Observer.create({
				type: 'wheel,touch,pointer',
				wheelSpeed: -1,
				onDown: () => !animating && gotoSection(currentIndex - 1, -1),
				onUp: () => !animating && gotoSection(currentIndex + 1, 1),
				tolerance: 10,
				preventDefault: true,
			})

			gotoSection(0, 1)
		}, drag)

		return () => ctx.revert()
	}, [])
	const textList = [
		{
			text: 'Scroll down',
			bg: 'bg-8',
		},
		{
			text: 'Animated with GSAP',
			bg: 'bg-2',
		},
		{
			text: 'GreenSock',
			bg: 'bg-3',
		},
		{
			text: 'Animation platform',
			bg: 'bg-4',
		},
		{
			text: 'Keep scrolling',
			bg: 'bg-5',
		},
	]

	return (
		<div
			ref={drag}
			className=' relative h-[900px] w-full'
		>
			{textList.map((item, index) => (
				<section
					key={index}
					className={`w-[650px] h-full top-0 fixed invisible ${item.bg}`}
				>
					<div
						id='outer'
						className='w-[650px] h-full overflow-y-hidden'
					>
						<div
							id='inner'
							className='w-[650px] h-full overflow-y-hidden'
						>
							<div
								id='bg'
								className='flex justify-center items-center absolute top-0 w-full h-full'
							>
								<div
									id='section-heading'
									className='text2 will-change-transform'
								>
									{item.text}
								</div>
							</div>
						</div>
					</div>
				</section>
			))}
		</div>
	)
})

export default ObserverLay
