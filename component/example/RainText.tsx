import { memo, useState, useEffect } from 'react'

import './index.scss'
// 文字雨案例
interface rainTextProps {
	textValue: string  // 文字雨中的文字内容
}

const RainText = memo<rainTextProps>((props) => {
	const { textValue } = props
	let list = []
	// 存储文字的数组
	const [textlist, setTextList] = useState([])
	// 生成随机文字
	const randomText = () => {
		const text = textValue ? textValue : '云破星出之夜，我对星低喃：吞噬我。'
		const letter = text[Math.floor(Math.random() * text.length)]
		return letter
	}

	useEffect(() => {
		const timer = setInterval(() => {
			const temp = {
				value: randomText(),
				left: Math.floor(Math.random() * 310),
				size: Math.random() * 1.1,
				duration: Math.random() * 10,
			}
			list = [temp, ...list]
			setTextList(list)
		}, 1000)
		return () => {
			clearInterval(timer)
		}
	}, [])

	return (
		<div className='relative h-[560px]'>
			<div
				id='cloud'
				className='relative w-[300px] h-[300px] bg-cover z-30'
				style={{ backgroundImage: 'url(/asset/image/cloud.png)' }}
			></div>
			{textlist.length &&
				textlist.map((item, index) => {
					return (
						<div
							key={index}
							style={{
								fontSize: `${0.5 + item.size}em`,
								top: '240px',
								left: `${item.left}px`,
								animationDuration: `${1 + item.duration}s`,
							}}
							className='text'
						>
							{item.value}
						</div>
					)
				})}
		</div>
	)
})

export default RainText
