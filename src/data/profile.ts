// 面试展示站的内容源：姓名、联系方式、技术栈、精选作品都从这里读取
// 换内容只需要改这个文件，不用动页面结构
export interface WorkItem {
	title: string
	category: string
	desc: string
	tags: string[]
	path: string
}

export interface SkillGroup {
	title: string
	items: string[]
}

export const profile = {
	name: 'UUOVO',
	role: '前端开发工程师',
	slogan: '把想法做成可以点、可以看、可以玩的页面',
	intro:
		'专注 React 技术栈、数据可视化与前端动效。这个站点收录了我在组件封装、ECharts 可视化、Canvas / GSAP 动效和小游戏方向的练习与作品，代码全部开源在 Gitee。',
	// TODO: 换成真实姓名、邮箱和求职城市
	email: 'your-email@example.com',
	location: '待填写',
	github: 'https://gitee.com/ovouu/p_four',
	stats: [
		{ value: '20+', label: 'ECharts 图表' },
		{ value: '15+', label: '动效与交互案例' },
		{ value: '10+', label: '封装组件' },
		{ value: '2', label: 'Canvas 小游戏' },
	],
	skills: [
		{
			title: '框架与语言',
			items: ['React 18', 'TypeScript', 'JavaScript (ES6+)'],
		},
		{
			title: '工程化',
			items: ['Webpack 5', 'pnpm', 'Babel', 'ESLint'],
		},
		{
			title: '样式与动效',
			items: ['Tailwind CSS', 'Sass', 'GSAP', 'Canvas'],
		},
		{
			title: '可视化与组件',
			items: ['ECharts', 'Ant Design', 'react-dnd'],
		},
	] as SkillGroup[],
	works: [
		{
			title: '数据可视化大屏',
			category: '数据可视化',
			desc: '20+ 个 ECharts 图表：3D 柱状图、水球、仪表盘、词云、雷达与无缝滚动。',
			tags: ['ECharts', '3D', '大屏适配'],
			path: '/statistics',
		},
		{
			title: '动效与交互实验室',
			category: '动效',
			desc: 'GSAP 时间线、Canvas 文字雨、文字栅格化、滚动切图与 3D 展览。',
			tags: ['GSAP', 'Canvas', 'CSS'],
			path: '/example',
		},
		{
			title: '组件与页面搭建',
			category: '组件化',
			desc: '卡片布局、操作条、搜索框、分页器等组件的封装与响应式适配。',
			tags: ['React', 'Ant Design', 'Tailwind'],
			path: '/comp/card',
		},
		{
			title: '中后台表格与拖拽',
			category: '工程实践',
			desc: 'Ant Design Table 的排序、筛选、增删改查与拖拽排序练习。',
			tags: ['AntD Table', 'react-dnd'],
			path: '/steer',
		},
	] as WorkItem[],
	highlights: [
		'主题系统：白天/黑夜、皮肤、滤镜与背景图片统一由 Context 驱动，切换即时生效。',
		'路由体系：React Router 6 的嵌套路由与登录态跳转，保留登录页作为交互演示。',
		'部署方式：Webpack 生产构建 + Vercel 静态托管，配置 SPA 路由重写，刷新不丢页面。',
	],
	about: [
		'我是一名前端开发工程师，日常使用 React + TypeScript 搭建页面，喜欢把交互细节和视觉动效打磨到可以演示的程度。',
		'这个站点最初是一个练习仓库，后来被我改造成作品集：可视化、动效、组件、小游戏都按类别归档，方便按兴趣深入查看。',
	],
}
