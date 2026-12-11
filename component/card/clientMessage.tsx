import { memo } from 'react'
import { Avatar } from "antd"
import { UserOutlined, StarOutlined } from '@ant-design/icons'

const ClientMessage = memo(() => {
	return (
		<div className=' h-[600px] w-[360px] overflow-y-scroll pb-3 rounded-3xl bg-gray-400'>
			<div className=' flex flex-col'>
				<div className='py-4 px-2'>Client Messages</div>
				<hr className='w-full h-[2px] bg-gray-400' />
				<div className='flex px-2 pt-2'>
					<Avatar
						size='large'
						icon={<UserOutlined />}
					/>
					<div className='flex flex-col ml-4 w-full'>
						<div className='flex'>
							<div className='flex-auto'>UserName</div>
							<StarOutlined />
						</div>
						<div>wenben wenben </div>
						<div className='flex justify-end'>Dec,12</div>
					</div>
				</div>
				<hr className='w-full h-[2px] bg-gray-400' />
				<div className='flex px-2 pt-2'>
					<Avatar
						size='large'
						icon={<UserOutlined />}
					/>
					<div className='flex flex-col ml-4 w-full'>
						<div className='flex'>
							<div className='flex-auto'>UserName</div>
							<StarOutlined />
						</div>
						<div>wenben wenben </div>
						<div className='flex justify-end'>Dec,12</div>
					</div>
				</div>
			</div>
		</div>
	)
})
export default ClientMessage