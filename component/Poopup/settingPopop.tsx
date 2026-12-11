import { memo, useState } from 'react'
import CommonPop from './commonPop'

interface ISettingProps {
	settingOpen: boolean // 是否打开设置弹窗
	close: (value: number) => void // 全局关闭弹窗
	sendImgChange: (index: number, value: number) => void // 发送给全局的图片处理数据
}

export interface imgRel {
	name: string
	list: number[]
}

// 侧面的数组
const list = ['滤镜']
// 对应item的数据
const listMap = {
	0: [
		{ name: '模糊', list: [0, 10, 20, 30, 40, 50, 60, 70] },
		{
			name: '亮度',
			list: [0, 50, 105, 110, 125, 150],
		},
		{ name: '灰度', list: [0, 100] },
		{
			name: '透明度',
			list: [20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95, 100],
		},
		{ name: '对比度', list: [0, 50, 75, 100, 125, 150, 200] },
	],
}

const SettingPopup = memo<ISettingProps>((props) => {
	const { settingOpen, close, sendImgChange } = props
	const [columnIndex, setColumnIndex] = useState(0) // 侧面的当前数组索引

	// 获取当前索引的位置和对应的值
	const onChange = (index: number, value: number) => {
		sendImgChange(index, value)
	}

	// 渲染的主体
	const _renderContainer = () => {
		return listMap[columnIndex].map((item: imgRel, key: number) => {
			return (
				<div
					className='flex my-16 items-center flex-wrap'
					key={key}
				>
					<div className='w-60'>{item.name}</div>
					<div className='w-[300px] md:w-[700px] flex flex-wrap'>
						{_renderSquares(item.list, key)}
					</div>
				</div>
			)
		})
	}
	// 渲染的次体
	const _renderSquares = (list: number[], index: number) => {
		return list.map((item: number, key: number) => {
			return (
				<div
					className='flex items-center justify-center w-40 h-40 rounded-lg border-[1px] bg-5 border-solid mr-10 mt-10'
					key={key}
					onClick={() => onChange(index, item)}
				>
					{item}
				</div>
			)
		})
	}

	return (
		<>
			{settingOpen && (
				<CommonPop
					direction='horizon'
					title='设置'
					list={list}
					onCurrentIndex={(index) => setColumnIndex(index)}
					close={close}
				>
					{_renderContainer()}
				</CommonPop>
			)}
		</>
	)
})

export default SettingPopup
