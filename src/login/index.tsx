import { memo, useCallback, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { Link, useNavigate } from 'react-router-dom'

const Login = memo(() => {
	const comp = useRef(null)
	const navigate = useNavigate()

	// 一键体验：写入本地登录态，直接进入作品集
	const enterPortfolio = useCallback(() => {
		localStorage.setItem(
			'token',
			JSON.stringify({ username: 'guest', guest: true })
		)
		navigate('/home')
	}, [navigate])

	useLayoutEffect(() => {
		const ctx = gsap.context(() => {
			const tl = gsap.timeline()
			// .from()  从透明度到不透明度
			// .to()  从不透明度到透明度
			tl.from(['#intro1', '#intro2', '#intro3', '#intro4'], {
				xPercent: -100,
				opacity: 0,
				duration: 1.2,
				delay: 0.2,
				stagger: 1.6, //允许每个动画中有延时，创建交错延时效果
			})
				.to(['#intro1', '#intro2', '#intro3', '#intro4'], {
					xPercent: -100,
					opacity: 1,
					duration: 1,
					stagger: 0.4,
				})
				.from(['#text1', '#text2'], {
					opacity: 0,
					duration: 1.3,
				})
		}, comp)

		return () => ctx.revert()
	}, [])

	return (
		<div className='relative' ref={comp}>
			{/* 跳过动画，直接进入作品集 */}
			<div className='fixed top-[24px] right-[32px] z-50 flex items-center gap-[12px]'>
				<span className='hidden md:block text-[12px] text-gray-500'>
					演示站点，无需登录
				</span>
				<button
					onClick={enterPortfolio}
					className='px-[18px] py-[8px] rounded-full border border-gray-300 bg-white/70 text-gray-700 text-[13px] hover:opacity-70 transition'
				>
					跳过动画
				</button>
			</div>

			<div
				id='intro1'
				className='h-screen p-10 bg-gray-50 absolute top-0 left-0 z-10 w-full flex flex-col font-MeriendaOne pl-30 text-center justify-center items-center'
			>
				<h1 className='text-[40px] sm:text-[64px] md:text-8xl mb-10'>学而不厌，诲人不倦。</h1>
			</div>
			<div
				id='intro2'
				className='h-screen p-10 bg-gray-50 absolute top-0 left-0 z-10 w-full flex flex-col font-MeriendaOne pl-30 text-center justify-center items-center '
			>
				<h1 className='text-[40px] sm:text-[64px] md:text-8xl mb-10'>
					苟利国家生死以，
					<br />
					岂因祸福避趋之！
				</h1>
			</div>
			<div
				id='intro3'
				className='h-screen p-10 bg-gray-50 absolute top-0 left-0 z-10 w-full flex flex-col font-MeriendaOne pl-30 text-center justify-center items-center '
			>
				<h1 className='text-[40px] sm:text-[64px] md:text-8xl mb-10'>
					世界是一场空虚的宇宙，
					<br />
					有时候仍像是一个梦。
				</h1>
			</div>
			<div
				id='intro4'
				className='h-screen p-10 bg-gray-50 absolute top-0 left-0 z-10 w-full flex flex-col font-MeriendaOne pl-30 text-center justify-center items-center'
			>
				<h1 className='text-[40px] sm:text-[64px] md:text-8xl mb-10'>
					为天地立心，
					<br />
					为生民立命，
					<br />
					为往圣继绝学，
					<br />
					为万世开太平。
				</h1>
			</div>

			<div
				onClick={enterPortfolio}
				className='relative h-screen flex bg-gray-700 justify-center font-MeriendaOne place-items-center flex-col text-center z-30 text-primary cursor-pointer'
			>
				{/* 加个音效 */}
				<h1 id='text1' className='text-[52px] md:text-[112px] leading-none'>
					Welcome
				</h1>
				<h1 id='text2' className='mt-20 text-[16px] md:text-[20px] opacity-70'>
					点击任意位置进入前端作品集
				</h1>
				<button
					onClick={enterPortfolio}
					className='mt-[32px] px-[30px] py-[12px] rounded-full bg-2 text-black text-[15px] hover:opacity-80 transition'
				>
					一键进入
				</button>
				<Link
					to='/loginPage'
					onClick={(event) => event.stopPropagation()}
					className='mt-[28px] text-[13px] opacity-60 underline hover:opacity-90 transition'
				>
					查看登录页演示
				</Link>
			</div>
		</div>
	)
})

export default Login
