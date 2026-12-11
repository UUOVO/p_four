// 菱形相册 完成
import { memo, useState, useRef } from 'react'
import './index.scss'

export const DiamondAlbum = memo(() => {
	const photoRef = useRef([])
	const [testList, setTestList] = useState([
		{ id: 1, url: '/asset/image/box1.jpg', class: '' },
		{ id: 2, url: '/asset/image/box2.jpg', class: '' },
		{ id: 3, url: '/asset/image/box3.jpg', class: '' },
		{ id: 4, url: '/asset/image/box4.jpg', class: '' },
		{ id: 5, url: '/asset/image/box5.jpg', class: '' },
		{ id: 6, url: '/asset/image/box6.jpg', class: '' },
		{ id: 7, url: '/asset/image/box7.jpg', class: '' },
		{ id: 8, url: '/asset/image/box8.jpg', class: '' },
		{ id: 9, url: '/asset/image/box1.jpg', class: '' },
		{ id: 10, url: '/asset/image/box2.jpg', class: '' },
		{ id: 11, url: '/asset/image/box3.jpg', class: '' },
		{ id: 12, url: '/asset/image/box4.jpg', class: '' },
		{ id: 13, url: '/asset/image/box5.jpg', class: '' },
		{ id: 14, url: '/asset/image/box6.jpg', class: '' },
		{ id: 15, url: '/asset/image/box7.jpg', class: '' },
		{ id: 16, url: '/asset/image/box8.jpg', class: '' },
		{ id: 17, url: '/asset/image/box1.jpg', class: '' },
		{ id: 18, url: '/asset/image/box2.jpg', class: '' },
		{ id: 19, url: '/asset/image/box3.jpg', class: '' },
		{ id: 20, url: '/asset/image/box4.jpg', class: '' },
		{ id: 21, url: '/asset/image/box5.jpg', class: '' },
	])

	const handleMouseMove = (
		e: React.MouseEvent<HTMLDivElement, MouseEvent>,
		id: number
	) => {
		const rect = photoRef.current[id].getBoundingClientRect()
		const x = e.clientX - rect.left - rect.width / 2
		const y = e.clientY - rect.top - rect.height / 2
		testList.forEach((item) => {
			if (item.id === id) {
				item.class = `rotate(0deg) translate3d(${x * -0.5}px,${
					y * -0.5
				}px,0) scale(1.6)`
			} else {
				item.class = ''
			}
		})
		setTestList([...testList])
	}

	const handleMouseLeave = (id: number) => {
		testList.forEach((item) => {
			if (item.id === id) {
				item.class = 'rotate(-45deg) scale(1.5)'
			} else {
				item.class = ''
			}
		})
		setTestList([...testList])
	}

	return (
		<div className='line'>
			{testList.map((item, index) => (
				<div
					key={index}
					ref={(f) => {
						photoRef.current[item.id] = f
					}}
					className='box bg-3'
					onMouseMove={(e) => handleMouseMove(e, item.id)}
					onMouseLeave={() => handleMouseLeave(item.id)}
				>
					<img
						src={item.url}
						className='img'
						style={{ transform: item.class }}
					/>
				</div>
			))}
		</div>
	)
})
