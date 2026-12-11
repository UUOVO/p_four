import { memo } from 'react'
import { UnorderedListOutlined, AppstoreOutlined } from '@ant-design/icons'
import CardProgress, { progressData } from './cardProgress'

export interface ItemDataType {
	bgColor: string	// 小卡背景颜色
	createMonth: string	// 小卡创建年月
	createDate: string	// 小卡距离创建过了多久
	title: string	// 小卡主题
	desc: string	// 小卡的描述
	progressData: progressData 	// 进度条信息
	joinData: Array<{ avaterUrl: string, createUser: string }>	// 小卡参与的用户头像和名字信息
}
interface cardProps {
	title: string // 卡片主题
	time: string // 卡片创建时间
	selectIndex: boolean // 切换选项卡模式
	itemData: ItemDataType[]
	titleData: { total: number; itemName: string }[]	// 对小卡的统计
}

const CardLayout = memo<cardProps>((props: cardProps) => {
	const { title, time, itemData, titleData, selectIndex } = props

	return (
		<div className='px-32 py-16'>
			<div
				className='w-[400px] p-24 md:w-full h-auto rounded-lg'
				style={{ background: 'rgba(255,255,255,0.6)' }}
			>
				<div className='flex text-2xl pb-8 border-b '>
					<div className='flex-auto'>{title}</div>
					{time}
				</div>
				<div className=' flex flex-col'>
					<div className='mb-16 flex-none flex items-center text-xl'>
						<div className='flex-auto flex mt-8'>
							{titleData.map((item, index) => {
								return (
									<div
										key={index}
										className='flex flex-col mr-16 last:mr-0 items-center'
									>
										<div>{item.total}</div>
										<div className='text-lg'>{item.itemName}</div>
									</div>
								)
							})}
						</div>
						<div className='flex-none flex'>
							<UnorderedListOutlined
								style={{ fontSize: '1.2em' }}
								className={`gezi p-8 rounded-lg ${!selectIndex ? 'bg-black text-white' : ''
									}`}
							/>
							<AppstoreOutlined
								style={{ fontSize: '1.2em' }}
								className={`gezi p-8 rounded-lg ${selectIndex ? 'bg-black text-white' : ''
									}`}
							/>
						</div>
					</div>
					<div className='h-[600px] overflow-y-auto'>
						<div className='grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
							{itemData &&
								itemData.map((item, key) => (
									<CardProgress
										key={key}
										bgColor={item.bgColor}
										createMonth={item.createMonth}
										createDate={item.createDate}
										title={item.title}
										desc={item.desc}
										progressData={item.progressData}
										joinData={item.joinData}
									/>
								))}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
})

export default CardLayout
