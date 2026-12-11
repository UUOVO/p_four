// 3D分层图
import { memo } from 'react'

const LayerImg = memo(() => {
	return (
		<div className='flex flex-col skew-y-[-20deg] mt-100 relative cursor-pointer'>
			<div className='imgContainer skew-x-[45deg] origin-top grayscale'>
				<img
					alt='分层一'
					src='/asset/image/bg-2.jpg'
					className='relative h-[200px]'
				/>
				<img
					alt='分层二'
					src='/asset/image/bg-2.jpg'
					className='absolute top-0 left-0 h-[200px]'
				/>
				<img
					alt='分层三'
					src='/asset/image/bg-2.jpg'
					className='absolute top-0 left-0 h-[200px]'
				/>
			</div>
			<div className='pl-[200px] text-4xl text-white'>CSS黑白3D分层图像</div>
			<section className='pl-[240px] text-white skew-x-[45deg] break-all w-[1200px]'>
				《二泉映月》的音符如泉眼汩汩洇漫，我们知道那流浪着的该是一种无奈;《病中吟》的曲调如泪水缓缓流出，我们知道那流浪着的分明是一种悲凉;《良宵》的节拍如思念浓浓笼罩，我们知道那流浪着的更是一种彻骨的沧桑。不是二胡的流浪、音乐的流浪，那样的流浪是一个灵魂的流浪、一方土地的流浪，那样的流浪是一个时代的流浪、一个民族的流浪。
			</section>
			<div
				className='ml-[260px] text-lg text-white skew-x-[-10deg] border-double border-[6px] w-fit px-4 hover:border-[10px]'
				onClick={() => console.log('You rose to the bait.')}
			>
				更多内容
			</div>
		</div>
	)
})

export default LayerImg
