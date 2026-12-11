// EdgeOne Makers 云函数：POST /api/chat
// 作用：在服务端转发对话到 agnes-2.5-flash（OpenAI 兼容接口）。
// API Key 只从环境变量读取，不会被打进前端产物，浏览器里看不到。

const DEFAULT_BASE_URL = 'https://apihub.agnes-ai.cn/v1/chat/completions'
const DEFAULT_MODEL = 'agnes-2.5-flash'
// 最多带上最近 12 条上下文，避免 token 失控
const MAX_HISTORY = 12

const reply = (body, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	})

const readEnv = (env, key, fallback) =>
	env?.[key] || process.env[key] || fallback

export async function onRequestPost(context) {
	const { request, env } = context
	const apiKey = readEnv(env, 'AGNES_API_KEY', '')
	const baseUrl = readEnv(env, 'AGNES_BASE_URL', DEFAULT_BASE_URL)
	const model = readEnv(env, 'AGNES_MODEL', DEFAULT_MODEL)

	if (!apiKey) {
		return reply({ error: '服务端未配置 AGNES_API_KEY' }, 503)
	}

	let body
	try {
		body = await request.json()
	} catch {
		return reply({ error: '请求体不是合法 JSON' }, 400)
	}

	const messages = Array.isArray(body?.messages) ? body.messages : []
	const normalized = messages
		.filter((item) => typeof item?.content === 'string' && item.content.trim())
		.map((item) => ({
			role:
				item.role === 'assistant'
					? 'assistant'
					: item.role === 'system'
						? 'system'
						: 'user',
			content: item.content.slice(0, 2000),
		}))
		.slice(-MAX_HISTORY)

	if (!normalized.length) {
		return reply({ error: '缺少 messages' }, 400)
	}

	let upstream
	try {
		upstream = await fetch(baseUrl, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${apiKey}`,
			},
			body: JSON.stringify({
				model,
				messages: normalized,
				stream: true,
				temperature: 0.6,
			}),
		})
	} catch (error) {
		return reply({ error: `上游请求失败：${error.message}` }, 502)
	}

	if (!upstream.ok || !upstream.body) {
		const detail = await upstream.text().catch(() => '')
		return reply({ error: `上游返回 ${upstream.status}`, detail: detail.slice(0, 300) }, 502)
	}

	// 直接把上游的 SSE 流转给浏览器，前端边收边打字
	return new Response(upstream.body, {
		headers: {
			'Content-Type': 'text/event-stream; charset=utf-8',
			'Cache-Control': 'no-cache, no-transform',
		},
	})
}

export default function onRequest(context) {
	if (context.request?.method === 'POST') {
		return onRequestPost(context)
	}
	return reply({ error: '只支持 POST' }, 405)
}
