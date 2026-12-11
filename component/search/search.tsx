// input组件的集合
import { memo, useState } from 'react'
import { Input } from 'antd'
import { SearchOutlined, DownOutlined } from '@ant-design/icons'
import classNames from 'classnames'

import './search.scss'

interface searchProps {
	searchType: 'text' | 'select' | 'run'
	width: string
	className?: string
	value?: string
	rollTypeList?: Array<string>
	onSearch?: (value: number) => void // 选择下拉选项的某一项
	onchange?: (value: string) => void // 获取文本
	onClick?: () => void // 按钮点击候提交数据
	onClear?: () => void // 删除input框中的文本信息
}

export const SearchBar = memo<searchProps>((props) => {
	const {
		searchType,
		width,
		value,
		rollTypeList,
		onSearch,
		onchange,
		onClick,
		onClear,
		className,
	} = props
	const [roll, setRoll] = useState(false) // 控制打开下拉选择的标志
	const [isPress, setIsPress] = useState(false) // 控制跑马灯的停止标志
	const [selectValue, setSelectValue] = useState('下拉选择框')
	const layoutClassNames = classNames(className)

	const _renderSimple = () => {
		return (
			<div
				className='flex items-center'
				style={{ width: `${width}` }}
			>
				<Input
					size='large'
					prefix='🐷'
					value={value}
					suffix='🐇'
					onChange={(e) => onchange(e.target.value)}
				/>
				<div
					className='flex items-center justify-center px-8 text-black'
					onClick={() => onClick()}
				>
					<SearchOutlined style={{ fontSize: '1.2em' }} />
				</div>
			</div>
		)
	}

	const _renderSelect = () => {
		return (
			<div
				className={`relative h-80 flex flex-col border-[1px] border-gray-100 overflow-y-auto`}
			>
				{rollTypeList.map((item, index) => (
					<div
						key={index}
						className='py-2 text-center hover:bg-13 w-full text-black'
						onClick={() => {
							onSearch(index)
							setSelectValue(item)
							setRoll(false)
						}}
					>
						<div className='relative flex flex-col'>{item}</div>
					</div>
				))}
			</div>
		)
	}
	return (
		<div className={`${layoutClassNames} rounded-xl`}>
			{searchType === 'text' && _renderSimple()}

			{/* 下拉选择列表 */}
			{searchType === 'select' && (
				<div className={`relative w-[${width}] flex items-center`}>
					<Input
						size='large'
						prefix='🐷'
						value={selectValue}
						suffix='🐇'
						addonAfter={<DownOutlined onClick={() => setRoll(!roll)} />}
					/>
				</div>
			)}
			{roll && _renderSelect()}

			{/* 文字跑马灯 */}
			{searchType === 'run' && (
				<div
					className='flex items-center '
					style={{ width: `${width}` }}
					onClick={() => setIsPress(!isPress)}
				>
					<div className="relative flex-auto flex items-center py-4 px-8 border-gray-300 border-[1px] rounded-xl overflow-hidden after:content-['🐷'] after:absolute after:right-8 after:z-20 before:content-['🐇']">
						<Input
							className={
								isPress
									? 'w-[95%] bg-transparent border-none'
									: 'bg-transparent w-11/12 circleText z-0 border-none'
							}
							type='text'
							maxLength={140}
							value={value}
							onChange={(e) => onchange(e.target.value)}
						/>
					</div>
					<div
						className='flex items-center justify-center px-10 text-black'
						onClick={() => onClick()}
					>
						<SearchOutlined style={{ fontSize: '1.2em' }} />
					</div>
				</div>
			)}
		</div>
	)
})
