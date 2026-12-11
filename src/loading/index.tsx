import { memo } from 'react'

const Loading = memo(() => {
	return (
		<div className='h-screen w-screen flex flex-col items-center justify-center gap-[16px]'>
			<div className='w-[36px] h-[36px] rounded-full border-2 border-gray-400 border-t-transparent animate-spin' />
			<div className='text-[13px] opacity-50'>页面加载中</div>
		</div>
	)
})

export default Loading
