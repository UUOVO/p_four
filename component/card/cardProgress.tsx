import { memo } from 'react'
import { EditOutlined } from '@ant-design/icons'

import { Progress, Avatar } from 'antd'

export interface progressData {
	num: number
	color: string
	status: 'active' | 'normal' | 'exception' | 'success'
}

interface cardProgressPropds {
	bgColor: string
	createMonth: string
	createDate: string
	title: string
	desc: string
	progressData: progressData
	joinData: Array<{ avaterUrl: string; createUser: string }>
}

const CardProgress = memo<cardProgressPropds>((props) => {
	const {
		bgColor,
		createMonth,
		createDate,
		title,
		desc,
		progressData,
		joinData,
	} = props

	return (
		<div className={`w-auto flex flex-col ${bgColor} rounded-xl`}>
			<div className='flex p-8'>
				<div className='flex-auto text-gray-700'>{createMonth}</div>
				<EditOutlined style={{ fontSize: '1.2em', color: '#000' }} />
			</div>
			<div className='px-4 flex flex-col items-center'>
				<p className='text-lg text-black'>{title}</p>
				<p className='text-sm text-gray-500'>{desc}</p>
				<div className='w-full py-2 text-black'>
					<div>Progress</div>
					<Progress
						percent={progressData.num}
						status={progressData.status}
						strokeColor={progressData.color}
						size='small'
					/>
				</div>
			</div>
			<hr className={`${bgColor} h-[2px] w-full`} />
			<div className='p-4 flex justify-center items-center'>
				<div className='flex-auto'>
					<Avatar.Group maxCount={6}>
						{joinData &&
							joinData.map((item, key) => {
								const { avaterUrl } = item
								return avaterUrl ? (
									<Avatar
										key={key}
										src={item.avaterUrl}
									/>
								) : (
									<Avatar
										key={key}
										style={{ backgroundColor: '#f56a00' }}
									>
										{item.createUser}
									</Avatar>
								)
							})}
					</Avatar.Group>
				</div>
				<div className='flex-none rounded-2xl py-4 px-10 bg-12 text-sm text-white'>
					{createDate}
				</div>
			</div>
		</div>
	)
})

export default CardProgress
