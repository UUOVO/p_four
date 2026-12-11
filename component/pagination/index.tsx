import { memo, useCallback, useContext, useMemo, useState } from 'react'
import classNames from 'classnames'
import { ThemeContext } from '@store/context'

// 页码项：数字表示具体页码，ellipsis 表示省略号占位
export type PaginationItem = number | 'left-ellipsis' | 'right-ellipsis'

export interface PaginationProps {
	total: number // 数据总条数
	current?: number // 受控页码
	defaultCurrent?: number // 非受控初始页码
	pageSize?: number // 受控每页条数
	defaultPageSize?: number // 非受控每页条数
	pageSizeOptions?: number[] // 每页条数可选项
	showSizeChanger?: boolean // 是否展示每页条数切换
	showQuickJumper?: boolean // 是否展示跳页输入框
	showTotal?: boolean // 是否展示总条数
	disabled?: boolean // 禁用整个分页器
	loading?: boolean // 加载中，屏蔽交互
	siblingCount?: number // 当前页左右各展示几个页码
	size?: 'default' | 'small' // 尺寸
	className?: string
	onChange?: (page: number, pageSize: number) => void
}

const clamp = (value: number, min: number, max: number) =>
	Math.min(Math.max(value, min), max)

// 生成页码序列：首尾页 + 当前页两侧若干页 + 省略号
export const getPageItems = (
	current: number,
	totalPages: number,
	siblingCount = 1
): PaginationItem[] => {
	if (totalPages <= 0) return []
	if (totalPages === 1) return [1]

	const items: PaginationItem[] = [1]
	let start = Math.max(2, current - siblingCount)
	let end = Math.min(totalPages - 1, current + siblingCount)

	// 靠近首页/尾页时把窗口铺满，避免页码数量抖动
	if (current - siblingCount <= 2) {
		start = 2
		end = Math.min(totalPages - 1, siblingCount * 2 + 3)
	} else if (current + siblingCount >= totalPages - 1) {
		start = Math.max(2, totalPages - (siblingCount * 2 + 2))
		end = totalPages - 1
	}

	if (start > 2) items.push('left-ellipsis')
	for (let page = start; page <= end; page += 1) items.push(page)
	if (end < totalPages - 1) items.push('right-ellipsis')
	items.push(totalPages)

	return items
}

const Pagination = memo<PaginationProps>((props) => {
	const {
		total,
		current,
		defaultCurrent = 1,
		pageSize,
		defaultPageSize = 10,
		pageSizeOptions = [10, 20, 50],
		showSizeChanger = false,
		showQuickJumper = false,
		showTotal = false,
		disabled = false,
		loading = false,
		siblingCount = 1,
		size = 'default',
		className,
		onChange,
	} = props

	const theme = useContext(ThemeContext)
	const [innerCurrent, setInnerCurrent] = useState(defaultCurrent)
	const [innerPageSize, setInnerPageSize] = useState(defaultPageSize)
	const [jumpValue, setJumpValue] = useState('')

	const pageSizeValue = pageSize ?? innerPageSize
	const totalPages = Math.max(1, Math.ceil(total / Math.max(pageSizeValue, 1)))
	// 受控时也做一次兜底，避免外部传入越界页码导致白屏
	const currentPage = clamp(current ?? innerCurrent, 1, totalPages)

	const pageItems = useMemo(
		() => getPageItems(currentPage, totalPages, siblingCount),
		[currentPage, totalPages, siblingCount]
	)

	const sizeCls =
		size === 'small'
			? 'h-28 min-w-28 px-8 text-[12px]'
			: 'h-36 min-w-36 px-12 text-[14px]'

	// 同一元素上不能同时出现两种底色，否则会被 Tailwind 的生成顺序覆盖
	const itemCls =
		'inline-flex items-center justify-center rounded-lg border transition select-none'
	const surfaceCls = theme
		? 'border-black/10 bg-white/80 text-gray-700'
		: 'border-white/20 bg-white/10 text-gray-200'
	const activeCls = theme
		? 'border-transparent bg-black text-white'
		: 'border-transparent bg-white text-black'
	const disabledCls = 'cursor-not-allowed opacity-40'
	const hoverCls = theme ? 'hover:border-black/40' : 'hover:border-white/60'

	const interactive = !disabled && !loading

	const getBtnCls = (isActive: boolean, extra?: string) =>
		classNames(
			itemCls,
			sizeCls,
			extra,
			isActive ? activeCls : surfaceCls,
			!interactive ? disabledCls : !isActive && hoverCls
		)

	const commit = useCallback(
		(nextPage: number, nextSize: number) => {
			if (!interactive) return
			const limit = Math.max(1, Math.ceil(total / Math.max(nextSize, 1)))
			const page = clamp(nextPage, 1, limit)
			if (page === currentPage && nextSize === pageSizeValue) return
			if (current === undefined) setInnerCurrent(page)
			if (pageSize === undefined) setInnerPageSize(nextSize)
			onChange?.(page, nextSize)
		},
		[interactive, total, currentPage, pageSizeValue, current, pageSize, onChange]
	)

	const handleJump = () => {
		const next = Number(jumpValue)
		setJumpValue('')
		if (!Number.isFinite(next) || next < 1) return
		commit(Math.floor(next), pageSizeValue)
	}

	const rangeStart = total === 0 ? 0 : (currentPage - 1) * pageSizeValue + 1
	const rangeEnd = Math.min(currentPage * pageSizeValue, total)

	const renderItem = (item: PaginationItem) => {
		if (item === 'left-ellipsis' || item === 'right-ellipsis') {
			return (
				<span
					key={item}
					aria-hidden='true'
					className={classNames(
						itemCls,
						sizeCls,
						'border-transparent bg-transparent'
					)}
				>
					•••
				</span>
			)
		}
		const isActive = item === currentPage
		return (
			<button
				key={item}
				type='button'
				aria-label={`第 ${item} 页`}
				aria-current={isActive ? 'page' : undefined}
				disabled={!interactive}
				onClick={() => commit(item, pageSizeValue)}
				className={getBtnCls(isActive)}
			>
				{item}
			</button>
		)
	}

	return (
		<nav
			aria-label='分页导航'
			aria-busy={loading || undefined}
			className={classNames(
				'flex flex-wrap items-center gap-[8px]',
				loading && 'cursor-progress opacity-60',
				className
			)}
		>
			{showTotal ? (
				<span
					className={classNames(
						'text-[13px]',
						theme ? 'text-gray-600' : 'text-gray-300'
					)}
				>
					共 {total} 条，当前 {rangeStart}-{rangeEnd}
				</span>
			) : null}

			<button
				type='button'
				aria-label='上一页'
				disabled={!interactive || currentPage <= 1}
				onClick={() => commit(currentPage - 1, pageSizeValue)}
				className={getBtnCls(false, 'px-10')}
			>
				上一页
			</button>

			{pageItems.map(renderItem)}

			<button
				type='button'
				aria-label='下一页'
				disabled={!interactive || currentPage >= totalPages}
				onClick={() => commit(currentPage + 1, pageSizeValue)}
				className={getBtnCls(false, 'px-10')}
			>
				下一页
			</button>

			{showSizeChanger ? (
				<select
					aria-label='每页条数'
					value={pageSizeValue}
					disabled={!interactive}
					onChange={(e) => commit(1, Number(e.target.value))}
					className={classNames(
						itemCls,
						sizeCls,
						surfaceCls,
						'px-8',
						interactive ? 'cursor-pointer' : disabledCls
					)}
				>
					{pageSizeOptions.map((option) => (
						<option key={option} value={option}>
							{option} 条/页
						</option>
					))}
				</select>
			) : null}

			{showQuickJumper ? (
				<span className='flex items-center gap-[6px] text-[13px]'>
					<span className={theme ? 'text-gray-600' : 'text-gray-300'}>跳至</span>
					<input
						aria-label='跳至指定页码'
						inputMode='numeric'
						value={jumpValue}
						disabled={!interactive}
						onChange={(e) => setJumpValue(e.target.value.replace(/\D/g, ''))}
						onKeyDown={(e) => {
							if (e.key === 'Enter') handleJump()
						}}
						className={classNames(
							itemCls,
							sizeCls,
							surfaceCls,
							'w-56 justify-start px-8 text-center',
							!interactive && disabledCls
						)}
					/>
					<span className={theme ? 'text-gray-600' : 'text-gray-300'}>页</span>
				</span>
			) : null}
		</nav>
	)
})

export default Pagination
