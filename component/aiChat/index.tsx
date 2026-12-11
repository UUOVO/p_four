import { memo, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ThemeContext } from '@store/context'
import { answerFor, buildSystemPrompt, quickQuestions } from './knowledge'

interface Message {
	id: number
	role: 'user' | 'bot'
	text: string
	done: boolean
}

interface HistoryItem {
	role: 'user' | 'assistant'
	content: string
}

const welcome: Message = {
	id: 0,
	role: 'bot',
	text: '你好，我是这个作品集的 AI 助手。项目、技术栈、亮点、联系方式都可以问我。',
	done: true,
}

const ChatIcon = () => (
	<svg
		width='22'
		height='22'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='1.8'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M21 11.5a8.4 8.4 0 0 1-8.5 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.2a8.4 8.4 0 0 1-.9-3.8A8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5z' />
	</svg>
)

const CloseIcon = ({ size = 18 }: { size?: number }) => (
	<svg
		width={size}
		height={size}
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
	>
		<path d='M18 6 6 18M6 6l12 12' />
	</svg>
)

const AiChat = memo(() => {
	// true: 白天；false：黑夜
	const theme = useContext(ThemeContext)
	const [open, setOpen] = useState(false)
	const [input, setInput] = useState('')
	const [messages, setMessages] = useState<Message[]>([welcome])
	const [typing, setTyping] = useState(false)
	const timerRef = useRef<number | null>(null)
	// 已经收到但还没打出来的文字
	const bufferRef = useRef('')
	// 上游是否已经结束（流关闭或降级完成）
	const closedRef = useRef(false)
	// 是否已经收到过第一个有效字符（用于去掉开头的空行）
	const receivedRef = useRef(false)
	const abortRef = useRef<AbortController | null>(null)
	const idRef = useRef(1)
	const listRef = useRef<HTMLDivElement | null>(null)
	// 本次回答是否来自真实模型
	const [live, setLive] = useState(false)

	// 立刻结束打字机，把剩余文字一次性补全
	const finishTyping = useCallback((instant: boolean) => {
		if (timerRef.current !== null) {
			window.clearInterval(timerRef.current)
			timerRef.current = null
		}
		if (instant) {
			closedRef.current = true
			const rest = bufferRef.current
			bufferRef.current = ''
			if (rest) {
				setMessages((prev) =>
					prev.map((msg, index) =>
						index === prev.length - 1
							? { ...msg, text: msg.text + rest, done: true }
							: msg
					)
				)
			}
		}
		setTyping(false)
	}, [])

	// 打字机：定时从缓冲区取字符写入最后一条机器人消息
	const startReveal = useCallback(() => {
		if (timerRef.current !== null) return
		setTyping(true)
		timerRef.current = window.setInterval(() => {
			if (bufferRef.current) {
				const step = Math.min(2, bufferRef.current.length)
				const chunk = bufferRef.current.slice(0, step)
				bufferRef.current = bufferRef.current.slice(step)
				setMessages((prev) =>
					prev.map((msg, index) =>
						index === prev.length - 1 ? { ...msg, text: msg.text + chunk } : msg
					)
				)
				return
			}
			if (closedRef.current) {
				if (timerRef.current !== null) {
					window.clearInterval(timerRef.current)
					timerRef.current = null
				}
				setMessages((prev) =>
					prev.map((msg, index) =>
						index === prev.length - 1 ? { ...msg, done: true } : msg
					)
				)
				setTyping(false)
			}
		}, 16)
	}, [])

	useEffect(() => {
		return () => {
			if (timerRef.current !== null) {
				window.clearInterval(timerRef.current)
			}
			abortRef.current?.abort()
		}
	}, [])

	// 新消息或展开面板时滚动到底部
	useEffect(() => {
		if (listRef.current) {
			listRef.current.scrollTop = listRef.current.scrollHeight
		}
	}, [messages, open])

	// 请求 /api/chat，边收 SSE 边写进缓冲区；失败则降级到本地知识库
	const ask = async (question: string, history: HistoryItem[]) => {
		const controller = new AbortController()
		abortRef.current = controller
		try {
			const response = await fetch('/api/chat', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					messages: [
						{ role: 'system', content: buildSystemPrompt() },
						...history,
						{ role: 'user', content: question },
					],
				}),
				signal: controller.signal,
			})
			if (!response.ok || !response.body) {
				throw new Error(`接口不可用：${response.status}`)
			}
			setLive(true)
			const reader = response.body.getReader()
			const decoder = new TextDecoder()
			let raw = ''
			while (true) {
				const { value, done } = await reader.read()
				if (done) break
				raw += decoder.decode(value, { stream: true })
				let newline = raw.indexOf('\n')
				while (newline >= 0) {
					const line = raw.slice(0, newline).trim()
					raw = raw.slice(newline + 1)
					newline = raw.indexOf('\n')
					if (!line.startsWith('data:')) continue
					const chunk = line.slice(5).trim()
					if (!chunk || chunk === '[DONE]') continue
					try {
						let content = JSON.parse(chunk)?.choices?.[0]?.delta?.content
						if (typeof content !== 'string') continue
						// 首段去掉开头的空行，避免气泡顶部留白
						if (!receivedRef.current) {
							content = content.replace(/^\s+/, '')
							if (!content) continue
							receivedRef.current = true
						}
						bufferRef.current += content
					} catch {
						// 分片被截断时跳过，等下一段拼完整
					}
				}
			}
		} catch {
			if (!bufferRef.current && !controller.signal.aborted) {
				setLive(false)
				bufferRef.current = answerFor(question)
			}
		} finally {
			closedRef.current = true
			abortRef.current = null
		}
	}

	const send = (text: string) => {
		const question = text.trim()
		if (!question || typing) return
		// 只带最近 6 条上下文，控制 token
		const history: HistoryItem[] = messages
			.filter((message) => message.text.trim())
			.slice(-6)
			.map((message) => ({
				role: message.role === 'user' ? 'user' : 'assistant',
				content: message.text,
			}))
		const userMessage: Message = {
			id: idRef.current++,
			role: 'user',
			text: question,
			done: true,
		}
		const botMessage: Message = {
			id: idRef.current++,
			role: 'bot',
			text: '',
			done: false,
		}
		setMessages((prev) => [...prev, userMessage, botMessage])
		setInput('')
		bufferRef.current = ''
		closedRef.current = false
		receivedRef.current = false
		startReveal()
		void ask(question, history)
	}

	const submit = (event: FormEvent) => {
		event.preventDefault()
		send(input)
	}

	const panel = theme
		? 'bg-white/95 text-gray-900 border-black/10'
		: 'bg-[#151a22]/95 text-primary border-white/15'
	const botBubble = theme ? 'bg-gray-100 text-gray-800' : 'bg-white/10 text-primary'
	const inputBg = theme ? 'bg-gray-100 text-gray-800' : 'bg-white/10 text-primary'
	const muted = theme ? 'text-gray-500' : 'text-gray-400'
	const divider = theme ? 'border-black/10' : 'border-white/10'

	return (
		<>
			<button
				onClick={() => setOpen((value) => !value)}
				aria-label={open ? '关闭 AI 助手' : '打开 AI 助手'}
				className='fixed right-[24px] bottom-[76px] z-[999] flex items-center justify-center w-[52px] h-[52px] rounded-full bg-2 text-black shadow-lg hover:opacity-90 transition'
			>
				{open ? <CloseIcon size={20} /> : <ChatIcon />}
				{!open ? (
					<span className='absolute top-[4px] right-[4px] w-[9px] h-[9px] rounded-full bg-green-400' />
				) : null}
			</button>

			{open ? (
				<div
					role='dialog'
					aria-label='AI 助手'
					className={`fixed right-[24px] bottom-[140px] z-[999] flex flex-col w-[360px] max-w-[calc(100vw_-_32px)] h-[520px] max-h-[calc(100vh_-_180px)] rounded-2xl border ${panel} shadow-2xl overflow-hidden`}
				>
					<div
						className={`flex items-center justify-between px-[16px] py-[12px] border-b ${divider}`}
					>
						<div className='flex items-center gap-[8px]'>
							<span className='w-[8px] h-[8px] rounded-full bg-green-400' />
							<span className='text-[15px]'>AI 助手</span>
							<span
								className={`text-[11px] px-[6px] py-[2px] rounded-full border ${divider} ${muted}`}
							>
								{live ? '在线模型' : 'Mock'}
							</span>
						</div>
						<div className='flex items-center gap-[10px]'>
							{typing ? (
								<button
									onClick={() => {
										abortRef.current?.abort()
										finishTyping(true)
									}}
									className={`text-[12px] ${muted} hover:opacity-70 transition`}
								>
									停止
								</button>
							) : null}
							<button
								onClick={() => setOpen(false)}
								aria-label='关闭面板'
								className={`${muted} hover:opacity-70 transition`}
							>
								<CloseIcon />
							</button>
						</div>
					</div>

					<div
						ref={listRef}
						className='flex-1 overflow-y-auto px-[16px] py-[14px] flex flex-col gap-[12px]'
					>
						{messages.map((message) => (
							<div
								key={message.id}
								className={`flex ${
									message.role === 'user' ? 'justify-end' : 'justify-start'
								}`}
							>
								<div
									className={`max-w-[85%] rounded-2xl px-[12px] py-[9px] text-[13px] leading-[22px] whitespace-pre-line ${
										message.role === 'user' ? 'bg-2 text-black' : botBubble
									}`}
								>
									{message.text.replace(/\*\*/g, '') ||
										(message.role === 'bot' && !message.done ? '正在输入…' : '')}
								</div>
							</div>
						))}
					</div>

					<div
						className={`flex flex-wrap gap-[6px] px-[12px] pt-[10px] pb-[8px] border-t ${divider}`}
					>
						{quickQuestions.map((question) => (
							<button
								key={question}
								onClick={() => send(question)}
								disabled={typing}
								className={`text-[11px] px-[9px] py-[4px] rounded-full border ${divider} ${muted} hover:opacity-70 disabled:opacity-40 transition`}
							>
								{question}
							</button>
						))}
					</div>

					<form
						onSubmit={submit}
						className={`flex items-center gap-[8px] px-[12px] py-[10px] border-t ${divider}`}
					>
						<input
							value={input}
							onChange={(event) => setInput(event.target.value)}
							placeholder='问问项目、技术栈或联系方式'
							className={`flex-1 rounded-full px-[12px] py-[8px] text-[13px] outline-none ${inputBg}`}
						/>
						<button
							type='submit'
							disabled={typing || !input.trim()}
							className='px-[14px] py-[8px] rounded-full bg-2 text-black text-[13px] disabled:opacity-40 transition'
						>
							发送
						</button>
					</form>
				</div>
			) : null}
		</>
	)
})

export default AiChat
