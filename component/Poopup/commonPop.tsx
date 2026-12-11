import { memo, ReactElement, useContext } from 'react'
import { ThemeContext } from '@store/context'
import { themeFn } from '@env/index'
interface ICommonProps {
	children: ReactElement
	direction: 'column' | 'horizon' // 通用设置的弹窗的方向
	list: Array<string> // 侧边栏的title数组
	title: string // 该弹窗的名称
	close: (value: number) => void
	onCurrentIndex: (index: number) => void // 获取当前索引
}

const CommonPop = memo<ICommonProps>((props) => {
	const theme = useContext(ThemeContext)
	const { children, close, direction, list, title, onCurrentIndex } = props
	const { sunMoon, popbg1, popbg2 } = themeFn(theme)

	return (
		<div className={`${sunMoon}`}>
			{/* 遮罩 */}
			<div
				className='absolute w-screen h-screen z-50'
				style={{ background: 'rgba(255,255,255,0.8)' }}
				onClick={() => {
					close(0)
				}}
			/>
			{/* 弹窗 */}
			{direction === 'column' ? (
				<div
					className='absolute top-1/4 left-[10%] w-[600px] h-[300px] md:w-[900px] md:h-[600px] flex flex-col border-solid border-gray-300 border-[1px] rounded-xl z-[60]'
					style={{ background: `${popbg1}` }}
				>
					<div
						className='flex flex-row justify-around py-2 border-b border-b-gray-200 rounded-xl md:text-2xl text-xl'
						style={{ background: `${popbg2}` }}
					>
						{list.map((item, index) => (
							<div
								key={index}
								onClick={() => {
									onCurrentIndex(index)
								}}
							>
								{item}
							</div>
						))}
					</div>
					<div className='overflow-y-scroll flex flex-wrap justify-around'>
						{children}
					</div>
				</div>
			) : (
				<div
					className='absolute top-1/4 left-[10%] w-[400px] h-[300px] md:w-[900px] md:h-[600px] flex overflow-hidden border-solid border-gray-300 border-[1px] rounded-xl z-[60]'
					style={{ background: `${popbg1}` }}
				>
					<div
						className='flex-none flex flex-col text-left p-8 border-b border-b-gray-200 rounded-xl overflow-y-scroll md:text-2xl text-lg'
						style={{ background: `${popbg2}` }}
					>
						<div className='font-bold'>{title}</div>
						{list.map((item, index) => {
							return (
								<div
									key={index}
									className='my-12 hover:text-9'
									onClick={() => {
										onCurrentIndex(index)
									}}
								>
									{item}
								</div>
							)
						})}
					</div>
					<div className='flex flex-col px-16 overflow-y-scroll'>{children}</div>
				</div>
			)}
		</div>
	)
})

export default CommonPop
