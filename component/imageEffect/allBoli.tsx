// 与玻璃有关的图片效果集中地
import { memo } from 'react'
import './index.scss'

interface IBoliProps {
	type: 'mao' | 'pili'
}

const Boli = memo((props: IBoliProps) => {
	const { type } = props
	return (
		<div className='relative'>
			<img
				src='/asset/image/bg-3.jpg'
				className=' w-[900px] h-[600px]'
				alt='a cat'
			/>
			{/* 毛玻璃 */}
			{type === 'mao' && <div className='maoboli' />}
			{/* 玻璃反光 */}
			{type === 'pili' && <div className='pili' />}
		</div>
	)
})

export default Boli
