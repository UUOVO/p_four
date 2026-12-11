import { useLayoutEffect, useState } from 'react'
import '../../index.scss'

const color = ['/asset/image/flower/flower-blue.png', '/asset/image/flower/flower-grey.png', '/asset/image/flower/flower-purple.png', '/asset/image/flower/flower-green.png']

const MoveStar = () => {
	const [stars, setStars] = useState([{ x: 0, y: 0 }])
	const [position, setPosition] = useState({ x: 0, y: 0 })

	useLayoutEffect(() => {
		window.addEventListener('mousemove', moveStars)

		return () => {
			window.removeEventListener('mousemove', moveStars)
		}
	}, [stars])

	const moveStars = (e) => {
		setPosition({ x: e.clientX, y: e.clientY })
		if (stars.length <= 100) {
			if (Math.abs(e.clientX - position.x) > 5 || Math.abs(e.clientY - position.y) > 5) {
				stars.push({
					x: e.clientX ,
					y: e.clientY,
				})
		}
			setStars([...stars])
		} else {
			setStars([{ x: 0, y: 0 }])
		}
	}

	return (
		<div className='starry-trail-container'>
			{stars.map((star, index) => (
				<div
					key={index}
					className='star'
					style={{
						left: `${star.x}px`,
						top: `${star.y}px`,
						background: `url(${color[Math.floor(Math.random() * 6)]}) no-repeat center/contain`,
					}}
				/>
			))}
		</div>
	)
}

export default MoveStar
