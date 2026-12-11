import PageLayout from '@component/layout'
import OperationBar from '@component/operationBar'
import { memo } from 'react'

const Bar = memo(() => {
	// const del = () => {}
	// const edit = () => {}
	// const copy = () => {}

	// const operateList = [
	// 	{
	// 		name: '删除',
	// 		methods: del(),
	// 	},
	// 	{
	// 		name: '编辑',
	// 		methods: edit(),
	// 	},
	// 	{
	// 		name: '复制',
	// 		methods: copy(),
	// 	},
	// ]
	return (
		<PageLayout>
			<OperationBar
				operateList={[]}
				icon={''}
				title={''}
				status={''}
			/>
		</PageLayout>
	)
})

export default Bar
