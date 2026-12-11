// a demo for toggle page and text delay show
import { memo, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const TogglePageDelayText = memo(() => {
	const comp = useRef(null)
	const [currentIndex, setCurrentIndex] = useState(0)
	useLayoutEffect(() => {
		const ctx = gsap.context(() => {
			const t1 = gsap.timeline()
			// 搭配鼠标切换页面，进入页面后获取文本对应的id，延迟显示文本
			t1.from(`#text-${currentIndex}`, {
				opacity: 0,
				duration: 5,
				delay: 0.3,
				stagger: 5,
			})
		}, comp)

		return () => ctx.revert()
	}, [currentIndex])
	const [obj, setObj] = useState({
		bg: 'red',
		text: '1111111111',
	})
	const [datalist, setDatalist] = useState([
		{
			bg: 'red',
			text: '1111111111',
		},
		{
			bg: 'green',
			text: '2222222',
		},
		{
			bg: 'yellow',
			text: '55555555',
		},
	])

	// 鼠标控制切换
	const handleScroll = (e: React.WheelEvent<HTMLDivElement>) => {
		const ele = comp.current
		if (e.nativeEvent.deltaY <= 0) {
			if (ele.scrollTop <= 0) {
				if (currentIndex <= 0) {
					setCurrentIndex(datalist.length - 1)
					setObj(datalist[datalist.length - 1])
				} else {
					setCurrentIndex(currentIndex - 1)
					setObj(datalist[currentIndex - 1])
				}
			}
		} else {
			if (ele.scrollTop + ele.clientHeight >= ele.scrollHeight) {
				if (currentIndex >= datalist.length - 1) {
					setCurrentIndex(0)
					setObj(datalist[0])
				} else {
					setCurrentIndex(currentIndex + 1)
					setObj(datalist[currentIndex + 1])
				}
			}
		}
	}

	return (
		<div
			ref={comp}
			className='relative w-full flex items-center justify-center'
			onWheel={(e) => handleScroll(e)}
		>
			<div
				className='h-[500px] w-[300px]'
				style={{ background: `${obj.bg}` }}
			>
				<div
					id={`text-${currentIndex}`}
					className='h-full flex items-center justify-center text-black'
					style={{ animation: 'fade-in 2s ease 2s' }}
				>
					{obj.text}
				</div>
			</div>
		</div>
	)
})

export default TogglePageDelayText
