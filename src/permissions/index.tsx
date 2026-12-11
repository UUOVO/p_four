// 分配各种权限的库，可以给普通用户，游客，管理员等分配权限
import { memo } from 'react'
import Layout from '@component/layout'
import DragList from '@component/example/dragList'

const Permissions = memo(() => {
	return (
		<Layout>
			<div className='relative px-[16px] md:px-32 py-16 h-screen'>
				{/* 实现三角标 */}
				{/* <div className='w-[0px] h-[0px] border-l-[15px] border-l-1 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent' /> */}
				{/* 心形栅格布局图片渲染 */}
				{/* <LoveImg
					size={18}
					nums={45}
				/> */}
				{/* 列表可拖拽 */}
				<DragList />
			</div>
		</Layout>
	)
})

export default Permissions
