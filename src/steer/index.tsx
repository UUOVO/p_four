import { memo, useMemo, useState } from 'react'
import { Alert, Space, Table } from 'antd'
import classNames from 'classnames'
import Layout from '@component/layout'
import { TableMessagePop } from '@component/Poopup/tablemessagePop'
import '../../index.scss'
export interface IRowProps {
	key: number
	name: string
	age: number
	address: string
	description: string
	lock: boolean
}
// 练习表格组件
const Steer = memo(() => {
	// 除表头的其他行的样式
	const rowClassNames = classNames('text-center')
	const [isShow, setIsShow] = useState(false)
	const [isStatus, setIsStatus] = useState(0) // 当前状态是0添加，1编辑
	const [editData, setEditData] = useState(null)
	// 控制表格的数据dataSource，数据多自动生成翻页导航
	const [data, setData] = useState([] as IRowProps[])
	for (let i = 1; i <= 100; i++) {
		data.push({
			key: i,
			name: 'John Brown',
			age: Number(`${i}2`),
			address: `New York No. ${i} Lake Park`,
			description: `My name is John Brown, I am ${i}2 years old, living in New York No. ${i} Lake Park.`,
			lock: false,
		})
	}
	const [columns, setColumn] = useState([
		{
			title: 'Name',
			dataIndex: 'name',
		},
		{
			title: 'Age',
			dataIndex: 'age',
			sorter: (a, b) => a.age - b.age,
		},
		{
			title: 'Address',
			dataIndex: 'address',
			filters: [
				// 给Address做筛选条件
				{
					text: 'London',
					value: 'London',
				},
				{
					text: 'New York',
					value: 'New York',
				},
			],
			onFilter: (value, record) => record.address.indexOf(value) === 0,
		},
		{
			title: 'Description',
			dataIndex: 'description',
		},
		{
			title: 'Operate',
			key: 'operate',
			sorter: true,
			render: (record: IRowProps) => {
				// 返回Action单元格添加删除或者更多操作
				return (
					<Space size='middle'>
						{!record.lock ? (
							<>
								<Space onClick={() => onDelete(record.key)}>Delete</Space>
								<Space onClick={() => onEdit(record)}>Edit</Space>
							</>
						) : null}
						<Space onClick={() => onAdd()}>New add</Space>
						<Space onClick={() => onLock(record.key)}>Lock</Space>
					</Space>
				)
			},
		},
	])

	// 表头colums
	const tableColumns = columns.map((item: any) => ({ ...item }))

	const onAdd = () => {
		// 弹个窗把信息填了，然后存到data中
		console.log('add')
		setIsShow(true)
		setIsStatus(0)
	}

	const onEdit = (record: IRowProps) => {
		// 弹个窗把对应的信息给它让他修改，根据key值覆盖data的数据
		console.log('edit')
		setIsShow(false) // 关闭添加弹窗
		setIsShow(true) // 展示编辑弹窗
		setIsStatus(1) // 设置编辑状态
		setEditData(record) // 存储当前编辑的记录
	}

	const onDelete = (index: number) => {
		const _data = data.filter((item) => item.key !== index)
		setData(_data)
		setColumn([...columns])
		console.log('delete', index, '成功')
	}

	const onLock = (index: number) => {
		// 锁定： 不能删除编辑， 置顶：一直在第一位，第一位有了，就要考虑权重，权重高在前面，然后其他没置顶的按key顺序排至置顶元素后
		const _data = data.map((item) => {
			if (item.key === index) {
				item.lock = true
			}
			return item
		})
		setData(_data)
		console.log('lock')
	}

	// 添加 | 编辑信息
	const handleAdd = (values: any) => {
		if (!isStatus) {
			values.key = data.length
			data.unshift(values)
			setData([...data])
			setIsShow(false)
		} else {
			const obj = {}
			for (const [key, value] of Object.entries(values)) {
				if (value) obj[key] = value
			}
			const _data = data.map((item) => {
				if (item.key === editData.key) {
					item = { ...editData, ...obj }
				}
				return item
			})
			setData(_data)
			setIsShow(false)
		}
	}

	// 关闭弹窗
	const handleClose = () => {
		setIsShow(false)
	}

	// 调用window.print()后打印页面一直在loading没有数据
	// 打印前
	const onbeforeprint = () => {
		const newStr = document.getElementById('printcontent').innerHTML
		const oldStr = document.body.innerHTML // 点击表格铺满全屏，无法操作其它的，原因newStr和oldStr写反
		document.body.innerHTML = newStr
		window.print()
		window.document.body.innerHTML = oldStr
		// location.reload()
	}

	const onafterprint = () => {
		console.log('取消打印| 打印结束')
	}
	window.onbeforeprint = onbeforeprint
	window.onafterprint = onafterprint

	return (
		<Layout>
			<div className='relative my-auto px-[16px] md:px-32 py-16'>
				<div id='printcontent'>
					<Table
						rowClassName={rowClassNames}
						bordered={true}
						columns={tableColumns}
						dataSource={data}
					/>
				</div>
				<div onClick={onbeforeprint}>打印</div>
				<div className='absolute left-1/3 top-1/3 w-[400px] bg-primary rounded-md z-20'>
					<TableMessagePop
						show={isShow}
						data={editData}
						onFinish={handleAdd}
						onClose={handleClose}
					/>
				</div>
			</div>
		</Layout>
	)
})

export default Steer
