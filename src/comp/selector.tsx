import PageLayout from '@component/layout/index'
import Pagination from '@component/pagination'
import { ThemeContext } from '@store/context'
import { memo, useContext, useMemo, useState } from 'react'

interface RowItem {
	id: number
	title: string
	owner: string
	tag: string
	date: string
}

const tags = ['前端', '可视化', '工程化', '性能']

// 用固定规则生成 137 条示例数据，保证每次渲染结果一致
const tableData: RowItem[] = Array.from({ length: 137 }, (_, index) => {
	const id = index + 1
	return {
		id,
		title: `示例条目 ${id} · ${['需求评审', '接口联调', '样式走查', '性能优化'][id % 4]}`,
		owner: ['阿吉', '小满', '老周', '一诺'][id % 4],
		tag: tags[id % tags.length],
		date: `2024-${String((id % 12) + 1).padStart(2, '0')}-${String((id % 28) + 1).padStart(2, '0')}`,
	}
})

const Selector = memo(() => {
	const theme = useContext(ThemeContext)
	const [current, setCurrent] = useState(1)
	const [pageSize, setPageSize] = useState(10)
	const [uncontrolledTotal, setUncontrolledTotal] = useState(0)
	const [disabled, setDisabled] = useState(false)
	const [loading, setLoading] = useState(false)

	const pageData = useMemo(
		() => tableData.slice((current - 1) * pageSize, current * pageSize),
		[current, pageSize]
	)

	const panel = theme
		? 'border-black/10 bg-white/70'
		: 'border-white/15 bg-white/5'
	const muted = theme ? 'text-gray-600' : 'text-gray-300'

	const apiRows = [
		['total / pageSize', '数据总数与每页条数，页码总数由两者计算得出'],
		['current / defaultCurrent', '受控与非受控两种用法，内部都会做越界钳制'],
		['showSizeChanger / showQuickJumper', '每页条数切换、跳页输入，回车即跳转'],
		['disabled / loading', '禁用与加载态，加载中屏蔽交互并标记 aria-busy'],
		['siblingCount / size', '当前页左右展开的页码数量与组件尺寸'],
	]

	return (
		<PageLayout>
			<div className='px-[20px] md:px-[32px] pb-[80px]'>
				<section className='mx-auto max-w-[1100px] pt-[80px]'>
					<h1 className='text-[36px] md:text-[44px]'>分页器</h1>
					<p className={`mt-[16px] max-w-[760px] text-[15px] leading-[28px] ${muted}`}>
						手写的受控分页组件：页码省略号、首尾跳转、每页条数切换、快速跳页与加载态，
						支持键盘操作与 aria 语义，下面是和真实列表联动的效果。
					</p>
				</section>

				{/* 基础用法：和列表联动 */}
				<section className='mx-auto max-w-[1100px] pt-[40px]'>
					<div className='flex items-end justify-between'>
						<h2 className='text-[24px]'>基础用法</h2>
						<span className={`text-[13px] ${muted}`}>
							受控模式 · 共 {tableData.length} 条
						</span>
					</div>

					<div className={`mt-[18px] rounded-2xl border ${panel} p-[18px] md:p-[24px]`}>
						<div className='flex flex-col divide-y divide-black/5'>
							{pageData.map((row) => (
								<div
									key={row.id}
									className='flex flex-wrap items-center gap-[10px] py-[12px] text-[14px]'
								>
									<span className={`w-[70px] text-[13px] ${muted}`}>#{row.id}</span>
									<span className='flex-1 min-w-[180px]'>{row.title}</span>
									<span
										className={`px-[10px] py-[3px] rounded-full text-[12px] ${
											theme ? 'bg-black/5' : 'bg-white/10'
										}`}
									>
										{row.tag}
									</span>
									<span className={`w-[70px] text-[13px] ${muted}`}>{row.owner}</span>
									<span className={`w-[100px] text-[13px] ${muted}`}>{row.date}</span>
								</div>
							))}
						</div>

						<div className='mt-[18px] flex flex-wrap items-center justify-between gap-[12px]'>
							<Pagination
								total={tableData.length}
								current={current}
								pageSize={pageSize}
								showTotal
								showSizeChanger
								showQuickJumper
								onChange={(page, size) => {
									setCurrent(page)
									setPageSize(size)
								}}
							/>
							<span className={`text-[13px] ${muted}`}>
								当前第 {current} 页 / 共 {Math.ceil(tableData.length / pageSize)} 页
							</span>
						</div>
					</div>
				</section>

				{/* 非受控 + 小尺寸 */}
				<section className='mx-auto max-w-[1100px] pt-[40px]'>
					<h2 className='text-[24px]'>非受控与小尺寸</h2>
					<p className={`mt-[8px] text-[14px] ${muted}`}>
						不传 current 时组件自己维护页码，适合简单场景；小尺寸用于表格底部。
					</p>

					<div className={`mt-[18px] rounded-2xl border ${panel} p-[18px] md:p-[24px]`}>
						<div className='flex flex-wrap items-center gap-[16px]'>
							<Pagination
								total={tableData.length}
								defaultPageSize={20}
								defaultCurrent={3}
								showSizeChanger
								pageSizeOptions={[20, 30]}
								onChange={(page) => setUncontrolledTotal(page)}
							/>
							<span className={`text-[13px] ${muted}`}>
								onChange 收到页码：{uncontrolledTotal || '—'}
							</span>
						</div>
						<div className='mt-[16px] flex flex-wrap items-center gap-[16px]'>
							<Pagination
								total={86}
								size='small'
								defaultPageSize={5}
								siblingCount={2}
							/>
							<span className={`text-[13px] ${muted}`}>
								size=&quot;small&quot; · siblingCount=2
							</span>
						</div>
					</div>
				</section>

				{/* 禁用与加载态 */}
				<section className='mx-auto max-w-[1100px] pt-[40px]'>
					<h2 className='text-[24px]'>禁用与加载态</h2>
					<p className={`mt-[8px] text-[14px] ${muted}`}>
						请求中或数据不可操作时统一走同一套禁用逻辑，避免重复点击翻页。
					</p>

					<div className={`mt-[18px] rounded-2xl border ${panel} p-[18px] md:p-[24px]`}>
						<div className='flex flex-wrap items-center gap-[20px]'>
							<label className='flex items-center gap-[8px] text-[14px]'>
								<input
									type='checkbox'
									checked={disabled}
									onChange={(e) => setDisabled(e.target.checked)}
								/>
								禁用
							</label>
							<label className='flex items-center gap-[8px] text-[14px]'>
								<input
									type='checkbox'
									checked={loading}
									onChange={(e) => setLoading(e.target.checked)}
								/>
								加载中
							</label>
						</div>
						<div className='mt-[18px]'>
							<Pagination
								total={tableData.length}
								current={current}
								pageSize={pageSize}
								disabled={disabled}
								loading={loading}
								showTotal
								onChange={(page, size) => {
									setCurrent(page)
									setPageSize(size)
								}}
							/>
						</div>
					</div>
				</section>

				{/* API 说明 */}
				<section className='mx-auto max-w-[1100px] pt-[40px]'>
					<h2 className='text-[24px]'>核心参数</h2>
					<div className={`mt-[18px] overflow-hidden rounded-2xl border ${panel}`}>
						{apiRows.map(([name, desc], index) => (
							<div
								key={name}
								className={`flex flex-col md:flex-row md:items-center gap-[6px] md:gap-[20px] px-[18px] py-[14px] text-[14px] ${
									index === 0 ? '' : theme ? 'border-t border-black/5' : 'border-t border-white/10'
								}`}
							>
								<code className='md:w-[320px] text-[13px] font-mono'>{name}</code>
								<span className={muted}>{desc}</span>
							</div>
						))}
					</div>
				</section>
			</div>
		</PageLayout>
	)
})

export default Selector
