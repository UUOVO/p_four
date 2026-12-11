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
			'这个助手接的是 agnes-2.5-flash 大模型，走 EdgeOne 云函数做服务端代理，Key 只放在环境变量里，前端拿不到。模型或网络不可用时会自动降级到本地知识库，保证演示不中断。',
	},
	{
		keywords: ['部署', 'vercel', 'github', '上线', '性能', '打包', '拆包'],
		answer: `项目用 Webpack 5 构建，部署在 Vercel，配置了 SPA 路由重写，刷新不会 404。首屏 JS 从 2.94MB 拆到 276KB，按路由懒加载；图片从 15.2MB 压缩到约 5MB。源码：${profile.github}`,
	},
]

const fallback =
	'这个问题我还没准备答案。你可以问我：做过哪些项目、技术栈、项目亮点、怎么联系我。'

// 真实模型使用的人设与资料，内容全部来自 profile.ts，改资料只需改一个文件
export function buildSystemPrompt(): string {
	return `你是 ${profile.name} 作品集网站里的 AI 助手，代表 ${profile.name} 回答访客（多为面试官或招聘方）的问题。

回答要求：
1. 只依据下面的资料回答，资料里没有的信息就说“这个我还不知道”，不要编造项目、公司、学历或薪资。
2. 面向面试场景，先给结论再补一句细节，控制在 120 字以内，可用短句分点。
3. 用中文，语气自然、自信，不要自称大模型或 AI 接口。
4. 用纯文本回答：不要用 Markdown 语法（不要 **、#、表格、代码块），分点就用「·」开头；开头不要换行。
5. 被问到联系方式时，直接给出下面的邮箱与所在城市。

资料：
姓名：${profile.name}
职位：${profile.role}
简介：${profile.intro}
邮箱：${profile.email}
城市：${profile.location}
源码：${profile.github}

技术栈：
${skillsText}

代表作品：
${worksText}

项目亮点：
${highlightsText}`
}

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
