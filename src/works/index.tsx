import { memo, useContext } from 'react'
import { Link } from 'react-router-dom'
import Layout from '@component/layout/index'
import { ThemeContext } from '@store/context'

interface WorkEntry {
	title: string
	desc: string
	path?: string
	status?: string
}

interface WorkGroup {
	title: string
	desc: string
	entries: WorkEntry[]
}

const workGroups: WorkGroup[] = [
	{
		title: '数据可视化',
		desc: 'ECharts 全家桶与可视化大屏的布局练习',
		entries: [
			{
				title: '可视化图表面板',
				desc: '3D 柱状图、水球、仪表盘、词云、雷达图与无缝滚动等 20+ 图表。',
				path: '/statistics',
			},
		],
	},
	{
		title: '动效与 Canvas',
		desc: 'GSAP 时间线、Canvas 绘制与 CSS 特效',
		entries: [
			{
				title: '动效案例合集',
				desc: '文字雨、圆形/八边形 3D 展览、文字栅格化、滚动时间轴与切图。',
				path: '/example',
			},
			{
				title: '图片特效',
				desc: '毛玻璃、玻璃反光、3D 图层分层与菱形相册。',
				path: '/example',
			},
			{
				title: '小游戏',
				desc: '消消乐与飞机大战，练习游戏循环、碰撞检测与状态管理。',
				path: '/example',
			},
		],
	},
	{
		title: '组件库',
		desc: '基于 React + Ant Design + Tailwind 的组件封装',
		entries: [
			{
				title: '卡片布局',
				desc: '响应式卡片列表，包含进度、头像组与日期信息。',
				path: '/comp/card',
			},
			{
				title: '操作条',
				desc: '带下拉菜单的通用操作条组件。',
				path: '/comp/bar',
			},
			{
				title: '搜索组件',
				desc: '自定义样式的搜索框，支持受控输入与点击事件。',
				path: '/comp/search',
			},
			{
				title: '分页器',
				desc: '手写分页组件：受控/非受控、页码省略、每页条数切换与快速跳页。',
				path: '/comp/selector',
			},
		],
	},
	{
		title: '交互与工程实践',
		desc: '中后台交互与算法练习',
		entries: [
			{
				title: '中后台表格',
				desc: 'Ant Design Table 的排序、筛选、增删改查与打印。',
				path: '/steer',
			},
			{
				title: '拖拽排序',
				desc: '基于 react-dnd 的列表拖拽排序练习。',
				path: '/permissions',
			},
		],
	},
	{
		title: 'AI 助手',
		desc: '把个人信息和技术栈做成可以对话的客服',
		entries: [
			{
				title: 'AI 客服 / 打字机对话',
				desc: '预置知识库问答、关键词匹配与逐字输出，规划中。',
				status: '开发中',
			},
		],
	},
]

const Works = memo(() => {
	const theme = useContext(ThemeContext)
	const panel = theme
		? 'border-black/10 bg-white/70 hover:border-black/30'
		: 'border-white/15 bg-white/5 hover:border-white/40'
	const muted = theme ? 'text-gray-600' : 'text-gray-300'

	return (
		<Layout>
			<div className='px-[20px] md:px-[32px] pb-[80px]'>
				<section className='mx-auto max-w-[1100px] pt-[80px]'>
					<h1 className='text-[44px]'>作品集</h1>
					<p className={`mt-[16px] max-w-[720px] text-[16px] leading-[30px] ${muted}`}>
						按类别归档的练习与作品。每个入口都能直接打开对应演示，方便按兴趣深入查看。
					</p>
				</section>

				{workGroups.map((group) => (
					<section key={group.title} className='mx-auto max-w-[1100px] pt-[48px]'>
						<div className='flex items-end justify-between'>
							<h2 className='text-[26px]'>{group.title}</h2>
							<span className={`text-[13px] ${muted}`}>{group.desc}</span>
						</div>
						<div className='mt-[20px] grid grid-cols-1 md:grid-cols-2 gap-[16px]'>
							{group.entries.map((entry) =>
								entry.path ? (
									<Link
										key={entry.title}
										to={entry.path}
										className={`group rounded-2xl border ${panel} p-[22px] transition duration-300 hover:-translate-y-[4px]`}
									>
										<div className='flex items-center justify-between'>
											<div className='text-[20px]'>{entry.title}</div>
											<span className='text-[12px] opacity-40 group-hover:opacity-80 transition'>
												进入 →
											</span>
										</div>
										<p className={`mt-[10px] text-[14px] leading-[26px] ${muted}`}>
											{entry.desc}
										</p>
									</Link>
								) : (
									<div
										key={entry.title}
										className={`rounded-2xl border ${panel} p-[22px] opacity-70`}
									>
										<div className='flex items-center justify-between'>
											<div className='text-[20px]'>{entry.title}</div>
											<span className='text-[12px] px-[10px] py-[4px] rounded-full border border-current opacity-60'>
												{entry.status}
											</span>
										</div>
										<p className={`mt-[10px] text-[14px] leading-[26px] ${muted}`}>
											{entry.desc}
										</p>
									</div>
								)
							)}
						</div>
					</section>
				))}
			</div>
		</Layout>
	)
})

export default Works
