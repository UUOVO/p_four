import PageLayout from '@component/layout'
import OperationBar from '@component/operationBar'
import { ThemeContext } from '@store/context'
import { memo, useContext, useState } from 'react'

interface TaskRow {
	id: number
	title: string
	status: string
	icon: string
}

const initialRows: TaskRow[] = [
	{
		id: 1,
		title: '组件库文档整理',
		status: '进行中',
		icon: '/asset/image/bg-1.jpg',
	},
	{
		id: 2,
		title: '可视化大屏改版',
		status: '待评审',
		icon: '/asset/image/bg-3.jpg',
	},
	{
		id: 3,
		title: '埋点与性能上报',
		status: '已完成',
		icon: '/asset/image/bg-1.jpg',
	},
]

const Bar = memo(() => {
	const theme = useContext(ThemeContext)
	const [rows, setRows] = useState(initialRows)
	const [logs, setLogs] = useState<string[]>([])

	const log = (text: string) => setLogs((prev) => [text, ...prev].slice(0, 5))

	const copyRow = (row: TaskRow) => {
		log(`复制「${row.title}」`)
		setRows((prev) => [
			...prev,
			{ ...row, id: Date.now(), title: `${row.title}（副本）` },
		])
	}

	const toggleStatus = (row: TaskRow) => {
		const next = row.status === '已完成' ? '进行中' : '已完成'
		log(`「${row.title}」状态更新为${next}`)
		setRows((prev) =>
			prev.map((item) => (item.id === row.id ? { ...item, status: next } : item))
		)
	}

	const removeRow = (row: TaskRow) => {
		log(`删除「${row.title}」`)
		setRows((prev) => prev.filter((item) => item.id !== row.id))
	}

	const muted = theme ? 'text-gray-600' : 'text-gray-300'

	return (
		<PageLayout>
			<div className='px-[20px] md:px-[32px] pb-[80px]'>
				<section className='mx-auto max-w-[900px] pt-[80px]'>
					<h1 className='text-[36px] md:text-[44px]'>操作条</h1>
					<p className={`mt-[16px] text-[15px] leading-[28px] ${muted}`}>
						通用操作条：左侧图标与标题、右侧状态与下拉操作列表，
						操作项通过回调交给业务方，支持编辑、复制、删除等组合。
					</p>
				</section>

				<section className='mx-auto max-w-[900px] pt-[32px]'>
					{rows.map((row) => (
						<OperationBar
							key={row.id}
							icon={row.icon}
							title={row.title}
							status={row.status}
							operateList={[
								{ name: '切换完成状态', methods: () => toggleStatus(row) },
								{ name: '复制', methods: () => copyRow(row) },
								{ name: '删除', methods: () => removeRow(row) },
							]}
						/>
					))}
					{rows.length === 0 ? (
						<div className={`mt-[16px] text-[14px] ${muted}`}>
							列表已清空，刷新页面可恢复示例数据。
						</div>
					) : null}
				</section>

				<section className='mx-auto max-w-[900px] pt-[24px]'>
					<div className={`text-[13px] leading-[26px] ${muted}`}>
						<div className='mb-[6px]'>操作记录</div>
						{logs.length === 0 ? (
							<div>暂无操作，点击右侧图标展开菜单试试。</div>
						) : (
							logs.map((item, index) => (
								<div key={`${item}-${index}`}>· {item}</div>
							))
						)}
					</div>
				</section>
			</div>
		</PageLayout>
	)
})

export default Bar
