import { memo } from 'react'
import { Link } from 'react-router-dom'

const NotFound = memo(() => {
	return (
		<div className='h-screen w-screen flex flex-col items-center justify-center gap-[20px]'>
			<div className='text-[80px] leading-none'>404</div>
			<div className='text-[18px] opacity-60'>页面不存在或已经被移动</div>
			<Link
				to='/home'
				className='mt-[8px] px-[24px] py-[10px] rounded-full border border-current text-[15px] hover:opacity-70 transition'
			>
				返回首页
			</Link>
		</div>
	)
})

export default NotFound
