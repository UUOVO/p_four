import { profile } from '@/data/profile'

interface KnowledgeItem {
	keywords: string[]
	answer: string
}

const worksText = profile.works
	.map((work) => `· ${work.title}：${work.desc}（${work.path}）`)
	.join('\n')

const skillsText = profile.skills
	.map((group) => `${group.title}：${group.items.join('、')}`)
	.join('\n')

const highlightsText = profile.highlights
	.map((item, index) => `${index + 1}. ${item}`)
	.join('\n')

export const quickQuestions = [
	'介绍一下你自己',
	'做过哪些项目',
	'技术栈是什么',
	'项目亮点有哪些',
	'怎么联系你',
]

const knowledge: KnowledgeItem[] = [
	{
		keywords: ['你是谁', '介绍', '自我介绍', 'about', '本人'],
		answer: `我是 ${profile.name}，一名${profile.role}。${profile.intro}`,
	},
	{
		keywords: ['项目', '作品', '做过', '案例', 'portfolio'],
		answer: `这个站点收录的主要作品：\n${worksText}\n\n完整列表可以在「作品集」页面按分类查看。`,
	},
	{
		keywords: ['技术栈', '技能', '会什么', 'react', 'vue', 'typescript', '前端'],
		answer: `${skillsText}\n\n工程化使用 Webpack 5 + pnpm，动效使用 GSAP 与 Canvas。`,
	},
	{
		keywords: ['亮点', '难点', '优势', '优化', '性能'],
		answer: `这个项目的几个亮点：\n${highlightsText}`,
	},
	{
		keywords: ['联系', '邮箱', '微信', '电话', '招聘', '机会', '联系方式'],
		answer: `可以通过这些方式联系我：\n邮箱：${profile.email}\n城市：${profile.location}\n源码：${profile.github}`,
	},
	{
		keywords: ['可视化', 'echarts', '图表', '大屏', 'statistics'],
		answer:
			'可视化模块在 /statistics，包含 20+ 个 ECharts 图表：3D 柱状图、水球、仪表盘、词云、雷达图、无缝滚动等，数据由本地定时器动态更新。',
	},
	{
		keywords: ['动效', '动画', 'gsap', 'canvas', '游戏', 'example'],
		answer:
			'动效与 Canvas 在 /example：GSAP 时间线、文字雨、文字栅格化、3D 展览、滚动切图，以及消消乐和飞机大战两个小游戏。',
	},
	{
		keywords: ['组件', 'antd', 'ant design', '分页', '搜索框'],
		answer:
			'组件演示在 /comp：卡片布局、操作条、搜索框、分页器，基于 React + Ant Design + Tailwind 封装。',
	},
	{
		keywords: ['ai', '客服', '打字机', '模型', '对话', 'chat'],
		answer:
			'现在的我是纯前端 Mock：预置知识库 + 关键词匹配 + 打字机逐字输出，不依赖网络和密钥，现场演示不会挂。后续可以接入真实大模型，用 Serverless 代理隐藏 Key，并保留 Mock 作为降级。',
	},
	{
		keywords: ['部署', 'vercel', 'github', '上线', '性能', '打包', '拆包'],
		answer: `项目用 Webpack 5 构建，部署在 Vercel，配置了 SPA 路由重写，刷新不会 404。首屏 JS 从 2.94MB 拆到 276KB，按路由懒加载；图片从 15.2MB 压缩到约 5MB。源码：${profile.github}`,
	},
]

const fallback =
	'这个问题我还没准备答案。你可以问我：做过哪些项目、技术栈、项目亮点、怎么联系我。'

export function answerFor(question: string): string {
	const text = question.toLowerCase().trim()
	let best: KnowledgeItem | null = null
	let bestScore = 0

	for (const item of knowledge) {
		const score = item.keywords.reduce(
			(total, keyword) => (text.includes(keyword.toLowerCase()) ? total + 1 : total),
			0
		)
		if (score > bestScore) {
			bestScore = score
			best = item
		}
	}

	return best ? best.answer : fallback
}
