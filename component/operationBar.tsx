import { memo, useState, ReactNode } from 'react'

interface OperationBarProps {
	children?: ReactNode
	icon: string
	title: string
	status: string
	operateList: Array<{ name: string; methods: () => void }>
}
const OperationBar = memo<OperationBarProps>((props) => {
	const { icon, title, status, children, operateList } = props
	const [open, setOpen] = useState(false)

	return (
		<div className='py-4'>
			<div
				className='relative  min-w-xs opacity-100 flex flex-col my-1'
				style={{ width: '100%' }}
			>
				<div className='flex items-center border-[1px] border-gray-300 py-8 px-16 rounded-2xl'>
					<img
						src={icon ? icon : '/asset/image/bg-1.jpg'}
						className='w-30 h-30 rounded-md'
					/>
					<div className='text-2xl ml-16 md:flex-none flex-auto'>
						{title ? title : 'Title'}
					</div>
					<div className='md:flex-auto md:flex md:items-center md:justify-center hidden '>
						<div className=' w-10 h-10 mr-8 rounded-xl bg-2'></div>
						<div className='text-lg'>{status ? status : 'Update'}</div>
					</div>
					<div className='flex-none flex items-center'>
						{children}
						<div className='text-lg rounded-3xl border-gray-300 border-[1px] px-8 py-2 mr-16'>
							Open
						</div>
						<img
							src='/asset/image/baobiao.png'
							className='w-30 h-30'
							onClick={() => setOpen(!open)}
						/>
					</div>
				</div>
				{open ? (
					<div className='w-100 h-auto absolute top-[47px] right-0 overflow-hidden text-lg text-black rounded-lg bg-white'>
						{operateList.map((item, index) => (
							<div
								key={index}
								className='text-center my-2'
								onClick={() => item.methods()}
							>
								{item.name}
							</div>
						))}
					</div>
				) : (
					''
				)}
			</div>
		</div>
	)
})

export default OperationBar
