// EdgeOne Makers 云函数：POST /api/chat
// 服务端代理多家 OpenAI 兼容模型，按顺序自动降级：
// agnes-2.5-flash → glm-4.7-flash → glm-4.6v-flash → gpt → gemini
// 所有 Key 只从环境变量读取，不会被打进前端产物。

const DEF = {
	agnes: 'https://apihub.agnes-ai.cn/v1/chat/completions',
	zhipu: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
	openai: 'https://api.openai.com/v1/chat/completions',
	gemini: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
}

const MAX_HISTORY = 12
// 只限制首包时间，不影响后续流式输出
const FIRST_BYTE_TIMEOUT = 8000
// 每个函数实例、每个 IP 每分钟的调用上限
const RATE_LIMIT = 20

const reply = (body, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	})

const hits = new Map()

const isLimited = (ip) => {
	const now = Date.now()
	const record = hits.get(ip) || { start: now, count: 0 }
	if (now - record.start > 60000) {
		record.start = now
		record.count = 0
	}
	record.count += 1
	hits.set(ip, record)
	if (hits.size > 500) hits.clear()
	return record.count > RATE_LIMIT
}

export async function onRequestPost(context) {
	const { request, env } = context
	const get = (key, fallback) => env?.[key] || process.env[key] || fallback

	const ip = (request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown')
		.split(',')[0]
		.trim()
	if (isLimited(ip)) {
		return reply({ error: '请求太频繁，请稍后再试' }, 429)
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

	// 只保留配置了 Key 的模型，按优先级排队
	const providers = [
		{
			name: 'agnes',
			key: get('AGNES_API_KEY', ''),
			base: get('AGNES_BASE_URL', DEF.agnes),
			model: get('AGNES_MODEL', 'agnes-2.5-flash'),
		},
		{
			name: 'zhipu',
			key: get('ZHIPU_API_KEY', ''),
			base: get('ZHIPU_BASE_URL', DEF.zhipu),
			model: get('ZHIPU_MODEL', 'glm-4.7-flash'),
		},
		{
			name: 'glm-vision',
			key: get('ZHIPU_API_KEY', ''),
			base: get('ZHIPU_BASE_URL', DEF.zhipu),
			model: get('GLM_VISION_MODEL', 'glm-4.6v-flash'),
		},
		{
			name: 'openai',
			key: get('OPENAI_API_KEY', ''),
			base: get('OPENAI_BASE_URL', DEF.openai),
			model: get('OPENAI_MODEL', 'gpt-4o-mini'),
		},
		{
			name: 'gemini',
			key: get('GEMINI_API_KEY', ''),
			base: get('GEMINI_BASE_URL', DEF.gemini),
			model: get('GEMINI_MODEL', 'gemini-2.5-flash'),
		},
	].filter((provider) => provider.key)

	if (!providers.length) {
		return reply({ error: '服务端未配置任何模型 Key' }, 503)
	}

	const errors = []
	for (const provider of providers) {
		const controller = new AbortController()
		const timer = setTimeout(() => controller.abort(), FIRST_BYTE_TIMEOUT)
		try {
			const upstream = await fetch(provider.base, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${provider.key}`,
				},
				body: JSON.stringify({
					model: provider.model,
					messages: normalized,
					stream: true,
					temperature: 0.6,
				}),
				signal: controller.signal,
			})
			// 首包已到，取消超时，让后续流式输出正常进行
			clearTimeout(timer)

			if (!upstream.ok || !upstream.body) {
				errors.push(`${provider.name}:${upstream.status}`)
				await upstream.text().catch(() => '')
				continue
			}

			return new Response(upstream.body, {
				headers: {
					'Content-Type': 'text/event-stream; charset=utf-8',
					'Cache-Control': 'no-cache, no-transform',
					'X-Model': provider.model,
				},
			})
		} catch (error) {
			clearTimeout(timer)
			errors.push(
				`${provider.name}:${error.name === 'AbortError' ? '超时' : error.message}`
			)
		}
	}

	return reply({ error: '所有模型都不可用', detail: errors.join(' | ').slice(0, 300) }, 502)
}

export default function onRequest(context) {
	if (context.request?.method === 'POST') {
		return onRequestPost(context)
	}
	return reply({ error: '只支持 POST' }, 405)
}
