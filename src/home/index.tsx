import { memo, useContext } from 'react'
import { Link } from 'react-router-dom'
import Layout from '@component/layout/index'
import { ThemeContext } from '@store/context'
import { profile } from '@/data/profile'

const Home = memo(() => {
	// true: 白天；false：黑夜
	const theme = useContext(ThemeContext)
	const panel = theme
		? 'border-black/10 bg-white/70 hover:border-black/30'
		: 'border-white/15 bg-white/5 hover:border-white/40'
	const chip = theme ? 'border-black/15' : 'border-white/20'
	const muted = theme ? 'text-gray-600' : 'text-gray-300'

	return (
		<Layout>
			<div className='px-[20px] md:px-[32px] pb-[80px]'>
				{/* 个人信息 */}
				<section className='mx-auto max-w-[1100px] pt-[80px] md:pt-[110px] pb-[60px]'>
					<div className='text-[12px] tracking-[0.4em] opacity-50'>
						PORTFOLIO · FRONTEND ENGINEER
					</div>
					<h1 className='mt-[28px] text-[44px] sm:text-[64px] md:text-[96px] leading-[1.05]'>
						{profile.name}
					</h1>
					<p className='mt-[16px] text-[22px] sm:text-[30px] md:text-[40px] opacity-80'>
						{profile.role}
					</p>
					<p className={`mt-[32px] max-w-[760px] text-[16px] md:text-[18px] leading-[30px] md:leading-[34px] ${muted}`}>
						{profile.intro}
					</p>
					<div className='mt-[40px] flex flex-wrap items-center gap-[16px]'>
						<Link
							to='/works'
							className='px-[28px] py-[12px] rounded-full border border-transparent bg-2 text-black text-[16px] hover:opacity-80 transition'
						>
							查看作品
						</Link>
						<Link
							to='/about'
							className={`px-[28px] py-[12px] rounded-full border ${chip} text-[16px] hover:opacity-70 transition`}
						>
							关于我
						</Link>
						<a
							href={`mailto:${profile.email}`}
							className={`px-[28px] py-[12px] rounded-full border ${chip} text-[16px] hover:opacity-70 transition`}
						>
							联系我
						</a>
					</div>
				</section>

				{/* 数据概览 */}
				<section className='mx-auto max-w-[1100px] py-[40px]'>
					<div className={`grid grid-cols-2 md:grid-cols-4 gap-[16px] border-t border-b ${theme ? 'border-black/10' : 'border-white/10'} py-[32px]`}>
						{profile.stats.map((item) => (
							<div key={item.label}>
								<div className='text-[36px] leading-none'>{item.value}</div>
								<div className={`mt-[12px] text-[14px] ${muted}`}>{item.label}</div>
							</div>
						))}
					</div>
				</section>

				{/* 技术栈 */}
				<section className='mx-auto max-w-[1100px] py-[40px]'>
					<h2 className='text-[28px]'>技术栈</h2>
					<div className='mt-[24px] grid grid-cols-1 md:grid-cols-2 gap-[16px]'>
						{profile.skills.map((group) => (
							<div key={group.title} className={`rounded-2xl border ${chip} p-[20px]`}>
								<div className='text-[15px] opacity-60'>{group.title}</div>
								<div className='mt-[14px] flex flex-wrap gap-[10px]'>
									{group.items.map((skill) => (
										<span
											key={skill}
											className={`px-[12px] py-[6px] rounded-full border ${chip} text-[13px]`}
										>
											{skill}
										</span>
									))}
								</div>
							</div>
						))}
					</div>
				</section>

				{/* 精选作品 */}
				<section className='mx-auto max-w-[1100px] py-[40px]'>
					<div className='flex items-end justify-between'>
						<h2 className='text-[28px]'>精选作品</h2>
						<Link to='/works' className={`text-[14px] ${muted} hover:opacity-70`}>
							查看全部 →
						</Link>
					</div>
					<div className='mt-[24px] grid grid-cols-1 md:grid-cols-2 gap-[20px]'>
						{profile.works.map((work) => (
							<Link
								key={work.title}
								to={work.path}
								className={`group rounded-2xl border ${panel} p-[24px] transition duration-300 hover:-translate-y-[6px]`}
							>
								<div className='text-[12px] tracking-[0.2em] opacity-50'>
									{work.category}
								</div>
								<div className='mt-[14px] text-[24px]'>{work.title}</div>
								<p className={`mt-[12px] text-[14px] leading-[26px] ${muted}`}>
									{work.desc}
								</p>
								<div className='mt-[20px] flex flex-wrap gap-[8px]'>
									{work.tags.map((tag) => (
										<span
											key={tag}
											className={`px-[10px] py-[4px] rounded-full border ${chip} text-[12px]`}
										>
											{tag}
										</span>
									))}
								</div>
								<div className='mt-[20px] text-[13px] opacity-40 group-hover:opacity-80 transition'>
									查看演示 →
								</div>
							</Link>
						))}
					</div>
				</section>

				{/* 项目亮点 */}
				<section className='mx-auto max-w-[1100px] py-[40px]'>
					<h2 className='text-[28px]'>项目亮点</h2>
					<ul className='mt-[24px] flex flex-col gap-[14px]'>
						{profile.highlights.map((item) => (
							<li
								key={item}
								className={`rounded-xl border ${chip} px-[20px] py-[16px] text-[15px] leading-[28px] ${muted}`}
							>
								{item}
							</li>
						))}
					</ul>
				</section>

				{/* 联系方式 */}
				<section
					id='contact'
					className={`mx-auto mt-[40px] max-w-[1100px] rounded-2xl border ${chip} p-[32px]`}
				>
					<h2 className='text-[28px]'>聊聊机会</h2>
					<p className={`mt-[12px] text-[15px] leading-[28px] ${muted}`}>
						如果这个站点里的某个交互让你感兴趣，欢迎直接联系我。
					</p>
					<div className='mt-[24px] flex flex-wrap gap-[16px]'>
						<a
							href={`mailto:${profile.email}`}
							className='px-[24px] py-[10px] rounded-full bg-2 text-black text-[15px] hover:opacity-80 transition'
						>
							{profile.email}
						</a>
						<a
							href={profile.github}
							target='_blank'
							rel='noreferrer'
							className={`px-[24px] py-[10px] rounded-full border ${chip} text-[15px] hover:opacity-70 transition`}
						>
							Gitee 源码
						</a>
					</div>
					<div className={`mt-[32px] text-[12px] ${muted}`}>
						© {new Date().getFullYear()} {profile.name} · 用 React + Webpack 构建
					</div>
				</section>
			</div>
		</Layout>
	)
})

export default Home
