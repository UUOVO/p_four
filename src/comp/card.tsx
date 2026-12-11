import CardLayout, { ItemDataType } from '@component/card'
import PageLayout from '@component/layout'
import { memo } from 'react'

const Card = memo(() => {
	const titleData = [
		{
			total: 10,
			itemName: '工作',
		},
		{
			total: 95,
			itemName: '学习',
		},
		{
			total: 85,
			itemName: '生活',
		},
	]

	const itemdata: ItemDataType[] = [
		{
			bgColor: 'bg-1',
			createMonth: 'December 10, 2024',
			createDate: '2 Days Left',
			title: 'Web Designing',
			desc: 'Prototyping',
			progressData: { num: 60, color: 'green', status: 'active' },
			joinData: [
				{
					avaterUrl: '/asset/image/candy.jpg',
					createUser: 'Q',
				},
				{
					avaterUrl: '',
					createUser: 'K',
				},
			],
		},
		{
			bgColor: 'bg-1',
			createMonth: 'May 01, 2024',
			createDate: '3 Hours',
			title: 'Web Designing',
			desc: 'Prototyping',
			progressData: { num: 60, color: 'green', status: 'active' },
			joinData: [
				{
					avaterUrl: '/asset/image/candy.jpg',
					createUser: 'Q',
				},
				{
					avaterUrl: '',
					createUser: 'K',
				},
				{
					avaterUrl: '/asset/image/candy.jpg',
					createUser: 'T',
				},
				{
					avaterUrl: '',
					createUser: 'P',
				},
				{
					avaterUrl: '/asset/image/candy.jpg',
					createUser: 'U',
				},
				{
					avaterUrl: '',
					createUser: 'W',
				},
				{
					avaterUrl: '/asset/image/candy.jpg',
					createUser: 'U',
				},
				{
					avaterUrl: '',
					createUser: 'W',
				},
			],
		},
	]
	return (
		<PageLayout>
			<CardLayout
				time='2024年-4月'
				title='主题'
				selectIndex={true}
				titleData={titleData}
				itemData={itemdata}
			/>
		</PageLayout>
	)
})

export default Card
