// 滚动时间轴特效
import { memo, useState, useRef } from 'react'

import './index.scss'

const TimeLineImg = memo(() => {
	const scrollRef = useRef(null) // 获取滚动布局的dom
	const [currentBg, setCurrentBg] = useState('rgba(60,60,60,0.3)') // 改变当前背景
	const [currentIndex, setCurrentIndex] = useState(0) // 获取当前数组的索引
	const [timeList] = useState([
		{
			url: '/asset/image/bg-1.jpg',
			year: 2001,
			title: '《O》',
			desc: '每一个不曾起舞的日子，都是对生活的辜负！',
			class: '',
		},
		{
			url: '/asset/image/bg-2.jpg',
			year: 2002,
			title: '《P》',
			desc: '没有什么是一个滑稽解决不了的，如果有，那就两个！',
			class: '',
		},
		{
			url: '/asset/image/bg-3.jpg',
			year: 2003,
			title: '《Q》',
			desc: '活着的意义并不大，但不活着就没有意义。',
			class: '',
		},
		{
			url: '/asset/image/bg-1.jpg',
			year: 2004,
			title: '《R》',
			desc: '十里佳酿千里醉，九尺暖阳半寸寒。',
			class: '',
		},
		{
			url: '/asset/image/bg-1.jpg',
			year: 2004,
			title: '《S》',
			desc: '十里佳酿千里醉，九尺暖阳半寸寒。',
			class: '',
		},
		{
			url: '/asset/image/bg-1.jpg',
			year: 2004,
			title: '《T》',
			desc: '十里佳酿千里醉，九尺暖阳半寸寒。',
			class: '',
		},
	])
	const [isClick, setIsClick] = useState(false) // 判断遮罩是否点击

	// 处理遮罩的点击事件
	const handleMask = () => {
		setIsClick(true)
		setCurrentBg(`url(${timeList[0].url})`)
		timeList[0].class = 'over'
	}

	// 处理滚轮滚动的事件
	const handleScroll = (e) => {
		if (!isClick) return
		const ele = scrollRef.current
		if (e.nativeEvent.deltaY <= 0) {
			if (ele.scrollTop <= 0) {
				if (currentIndex < 0) return
				setCurrentIndex(currentIndex - 1)
			}
		} else {
			if (ele.scrollTop + ele.clientHeight >= ele.scrollHeight) {
				if (currentIndex > timeList.length - 1) return
				setCurrentIndex(currentIndex + 1)
			}
		}
		timeList.map((item, index) => {
			if (index === currentIndex) {
				item.class = 'over '
				setCurrentBg(`url(${item.url}) `)
			} else {
				item.class = ''
			}
		})
	}

	return (
		<div
			className='flex justify-center'
			style={{ background: currentBg }}
		>
			<div
				className='relative timeline w-[870px]'
				ref={scrollRef}
				onWheel={(e) => handleScroll(e)}
			>
				<div
					className='mask'
					onClick={() => handleMask()}
				>
					{isClick || (
						<div className=' pt-[208px]'>
							<div className='text-5xl'>作者: Lemon</div>
							<div className='text-3xl pt-40'>谏言：多动手，没什么难的！</div>
						</div>
					)}
				</div>

				<div className='px-20 flex flex-col'>
					{timeList.map((item, index: number) => (
						<div
							className='flex item'
							key={index}
						>
							<div
								key={index}
								className={`pt-20 flex flex-col w-[400px] md:w-[800px] lg:w-[400px] ${item.class} animation`}
							>
								<img
									src={item.url}
									className='w-[400px] md:w-[800px] lg:w-[400px]'
								/>
								<div className='text-white text-4xl -mt-20'>{item.year}</div>
								<div className='break-words text-lg font-semibold text-white pt-40'>
									{item.desc}
								</div>
							</div>
							<div
								className={`pt-[150px] text-5xl text-white ${item.class || 'hidden'
									}`}
							>
								{item.title}
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
})

export default TimeLineImg
