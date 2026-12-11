import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Pagination, { getPageItems } from '@component/pagination'

describe('getPageItems 页码序列', () => {
	it('页码总数较少时全部展示', () => {
		expect(getPageItems(1, 4)).toEqual([1, 2, 3, 4])
		expect(getPageItems(3, 5)).toEqual([1, 2, 3, 4, 5])
	})

	it('中间页左右各留一个页码并出现两侧省略号', () => {
		expect(getPageItems(6, 12)).toEqual([
			1,
			'left-ellipsis',
			5,
			6,
			7,
			'right-ellipsis',
			12,
		])
	})

	it('靠近首页时铺满窗口，只在右侧出现省略号', () => {
		expect(getPageItems(1, 12)).toEqual([
			1,
			2,
			3,
			4,
			5,
			'right-ellipsis',
			12,
		])
	})

	it('靠近尾页时铺满窗口，只在左侧出现省略号', () => {
		expect(getPageItems(12, 12)).toEqual([
			1,
			'left-ellipsis',
			8,
			9,
			10,
			11,
			12,
		])
	})

	it('总页数为 0 时返回空数组', () => {
		expect(getPageItems(1, 0)).toEqual([])
	})
})

describe('Pagination 交互', () => {
	it('首屏渲染当前页并禁用上一页', () => {
		render(<Pagination total={137} />)

		expect(screen.getByLabelText('第 1 页')).toHaveAttribute('aria-current', 'page')
		expect(screen.getByLabelText('上一页')).toBeDisabled()
		expect(screen.getByLabelText('下一页')).toBeEnabled()
		// 137 条 / 每页 10 条 = 14 页，首屏只露出右侧省略号
		expect(screen.getAllByText('•••')).toHaveLength(1)
	})

	it('点击页码与下一页都会抛出 onChange', async () => {
		const user = userEvent.setup()
		const onChange = vi.fn()
		render(<Pagination total={137} onChange={onChange} />)

		await user.click(screen.getByLabelText('第 3 页'))
		expect(onChange).toHaveBeenLastCalledWith(3, 10)

		await user.click(screen.getByLabelText('下一页'))
		// 非受控模式下页码已经切到 3，下一页即第 4 页
		expect(onChange).toHaveBeenLastCalledWith(4, 10)
		expect(screen.getByLabelText('第 4 页')).toHaveAttribute('aria-current', 'page')
	})

	it('受控模式下点击不会自行改页码，只回调', async () => {
		const user = userEvent.setup()
		const onChange = vi.fn()
		render(<Pagination total={137} current={1} onChange={onChange} />)

		await user.click(screen.getByLabelText('第 3 页'))

		expect(onChange).toHaveBeenCalledWith(3, 10)
		expect(screen.getByLabelText('第 1 页')).toHaveAttribute('aria-current', 'page')
	})

	it('切换每页条数会回到第一页并抛出新的 pageSize', async () => {
		const user = userEvent.setup()
		const onChange = vi.fn()
		render(<Pagination total={137} defaultPageSize={10} showSizeChanger onChange={onChange} />)

		await user.selectOptions(screen.getByLabelText('每页条数'), '20')

		expect(onChange).toHaveBeenCalledWith(1, 20)
	})

	it('跳页输入框回车后按输入页码切换', async () => {
		const user = userEvent.setup()
		const onChange = vi.fn()
		render(<Pagination total={137} showQuickJumper onChange={onChange} />)

		const input = screen.getByLabelText('跳至指定页码')
		await user.type(input, '9{Enter}')

		expect(onChange).toHaveBeenCalledWith(9, 10)
		expect(input).toHaveValue('')
	})

	it('跳页输入越界时钳制到最后一页', async () => {
		const user = userEvent.setup()
		const onChange = vi.fn()
		render(<Pagination total={137} showQuickJumper onChange={onChange} />)

		await user.type(screen.getByLabelText('跳至指定页码'), '999{Enter}')

		expect(onChange).toHaveBeenCalledWith(14, 10)
	})

	it('禁用状态不响应任何点击', async () => {
		const user = userEvent.setup()
		const onChange = vi.fn()
		render(<Pagination total={137} disabled onChange={onChange} />)

		await user.click(screen.getByLabelText('第 2 页'))
		await user.click(screen.getByLabelText('下一页'))

		expect(onChange).not.toHaveBeenCalled()
		expect(screen.getByLabelText('第 2 页')).toBeDisabled()
	})

	it('加载态标记 aria-busy 并屏蔽点击', async () => {
		const user = userEvent.setup()
		const onChange = vi.fn()
		render(<Pagination total={137} loading onChange={onChange} />)

		expect(screen.getByRole('navigation', { name: '分页导航' })).toHaveAttribute('aria-busy', 'true')

		await user.click(screen.getByLabelText('下一页'))
		expect(onChange).not.toHaveBeenCalled()
	})

	it('总数不足一页时上一页与下一页都禁用', async () => {
		const user = userEvent.setup()
		const onChange = vi.fn()
		render(<Pagination total={6} showTotal onChange={onChange} />)

		expect(screen.getByText('共 6 条，当前 1-6')).toBeInTheDocument()
		expect(screen.getByLabelText('上一页')).toBeDisabled()
		expect(screen.getByLabelText('下一页')).toBeDisabled()

		await user.click(screen.getByLabelText('第 1 页'))
		expect(onChange).not.toHaveBeenCalled()
	})

	it('尾页时下一页禁用', () => {
		render(<Pagination total={137} current={14} />)

		expect(screen.getByLabelText('第 14 页')).toHaveAttribute('aria-current', 'page')
		expect(screen.getByLabelText('下一页')).toBeDisabled()
		expect(screen.getByLabelText('上一页')).toBeEnabled()
	})
})
