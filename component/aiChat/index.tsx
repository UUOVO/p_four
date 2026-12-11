import { memo, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ThemeContext } from '@store/context'
import { answerFor, quickQuestions } from './knowledge'

interface Message {
	id: number
	role: 'user' | 'bot'
	text: string
	done: boolean
}

const welcome: Message = {
	id: 0,
	role: 'bot',
	text: '你好，我是这个作品集的 AI 助手。可以问我项目、技术栈、亮点或联系方式。',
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
	const indexRef = useRef(0)
	const answerRef = useRef('')
	const idRef = useRef(1)
	const listRef = useRef<HTMLDivElement | null>(null)

	// 立刻结束打字机，把剩余文字一次性补全
	const finishTyping = useCallback((instant: boolean) => {
		if (timerRef.current !== null) {
			window.clearInterval(timerRef.current)
			timerRef.current = null
		}
		if (instant && answerRef.current) {
			setMessages((prev) =>
				prev.map((msg, index) =>
					index === prev.length - 1
						? { ...msg, text: answerRef.current, done: true }
						: msg
				)
			)
		}
		setTyping(false)
	}, [])

	// 打字机：定时把回答逐字写入最后一条机器人消息
	const startTyping = useCallback((answer: string) => {
		answerRef.current = answer
		indexRef.current = 0
		setTyping(true)
		timerRef.current = window.setInterval(() => {
			indexRef.current = Math.min(indexRef.current + 2, answer.length)
			const visible = answer.slice(0, indexRef.current)
			setMessages((prev) =>
				prev.map((msg, index) =>
					index === prev.length - 1 ? { ...msg, text: visible } : msg
				)
			)
			if (indexRef.current >= answer.length) {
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
		}, 24)
	}, [])

	useEffect(() => {
		return () => {
			if (timerRef.current !== null) {
				window.clearInterval(timerRef.current)
			}
		}
	}, [])

	// 新消息或展开面板时滚动到底部
	useEffect(() => {
		if (listRef.current) {
			listRef.current.scrollTop = listRef.current.scrollHeight
		}
	}, [messages, open])

	const send = (text: string) => {
		const question = text.trim()
		if (!question || typing) return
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
		startTyping(answerFor(question))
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
								Mock
							</span>
						</div>
						<div className='flex items-center gap-[10px]'>
							{typing ? (
								<button
									onClick={() => finishTyping(true)}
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
									{message.text ||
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
