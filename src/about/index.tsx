import { memo, useContext } from 'react'
import { Link } from 'react-router-dom'
import Layout from '@component/layout/index'
import { ThemeContext } from '@store/context'
import { profile } from '@/data/profile'

const About = memo(() => {
	const theme = useContext(ThemeContext)
	const chip = theme ? 'border-black/15' : 'border-white/20'
	const panel = theme ? 'border-black/10 bg-white/70' : 'border-white/15 bg-white/5'
	const muted = theme ? 'text-gray-600' : 'text-gray-300'

	return (
		<Layout>
			<div className='px-[20px] md:px-[32px] pb-[80px]'>
				<section className='mx-auto max-w-[900px] pt-[80px]'>
					<div className='text-[12px] tracking-[0.4em] opacity-50'>ABOUT ME</div>
					<h1 className='mt-[20px] text-[44px]'>关于我</h1>
					<div className='mt-[24px] flex flex-col gap-[16px]'>
						{profile.about.map((text) => (
							<p key={text} className={`text-[16px] leading-[32px] ${muted}`}>
								{text}
							</p>
						))}
					</div>
				</section>

				<section className='mx-auto max-w-[900px] pt-[48px]'>
					<h2 className='text-[26px]'>技能栈</h2>
					<div className='mt-[20px] grid grid-cols-1 md:grid-cols-2 gap-[16px]'>
						{profile.skills.map((group) => (
							<div key={group.title} className={`rounded-2xl border ${panel} p-[20px]`}>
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

				<section className='mx-auto max-w-[900px] pt-[48px]'>
					<h2 className='text-[26px]'>这个站点解决了什么</h2>
					<ul className='mt-[20px] flex flex-col gap-[12px]'>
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

				<section className={`mx-auto mt-[48px] max-w-[900px] rounded-2xl border ${chip} p-[28px]`}>
					<h2 className='text-[26px]'>联系方式</h2>
					<div className={`mt-[16px] flex flex-col gap-[10px] text-[15px] ${muted}`}>
						<span>邮箱：{profile.email}</span>
						<span>城市：{profile.location}</span>
						<a
							href={profile.github}
							target='_blank'
							rel='noreferrer'
							className='hover:opacity-70'
						>
							源码：{profile.github}
						</a>
					</div>
					<div className='mt-[24px] flex flex-wrap gap-[12px]'>
						<Link
							to='/works'
							className='px-[24px] py-[10px] rounded-full bg-2 text-black text-[15px] hover:opacity-80 transition'
						>
							查看作品
						</Link>
					</div>
				</section>
			</div>
		</Layout>
	)
})

export default About
