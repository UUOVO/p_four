// 完成心形栅格布局图片格子渲染
/**
 * 思路：把布局当做一个无数小格子堆起来的方块，只需要考虑每一行有多少格子要渲染
 */
import { random } from '@utils/tools'
import { memo, useEffect, useMemo, useState } from 'react'

interface ILoveImgProps {
	size: number // 方格的尺寸
	nums: number // 方格的个数
	imgRenderList?: string[] // 要渲染的图片列表
}
const _imgList = [
	'https://c-ssl.dtstatic.com/uploads/blog/202104/02/20210402180134_51250.thumb.400_0.jpg',
	'https://ts1.cn.mm.bing.net/th/id/R-C.5b60501ffb8263ead3d85888e64ebc58?rik=J73zRPy6SNL4ng&riu=http%3a%2f%2fn.sinaimg.cn%2fsinakd20230108ac%2f199%2fw2000h2999%2f20230108%2f5f13-a7a765a87cfd2c2b7d9a753fb3a10b45.jpg&ehk=MFzgCb73DEoIzETF4fDjE2h4odkVP7DOHHj3Su0cBCM%3d&risl=&pid=ImgRaw&r=0',
	'https://c-ssl.duitang.com/uploads/blog/202105/17/20210517111720_790d6.jpeg',
	'https://ts1.cn.mm.bing.net/th/id/R-C.acd8dd3f350e80a526ddc80eb6fbffe0?rik=05rjF3KDWrtLxA&riu=http%3a%2f%2fyweb1.cnliveimg.com%2f1423%2fimg%2f2023%2f0424%2f1682309338112.jpeg&ehk=IOuG1JiJ3CXC4oKjq2X0zneKWJ5rndfyl6cYZRUpp%2bM%3d&risl=&pid=ImgRaw&r=0',
	'https://pic3.zhimg.com/v2-652893076014b352d7fd789cb863d309_r.jpg?source=1940ef5c',
	'https://c-ssl.dtstatic.com/uploads/blog/202306/22/ZOSDdNGgUmX5j0v.thumb.400_0.png',
	'https://gd-hbimg.huaban.com/f5f315186c3979dbab0cc6c62107034c75a061c05a216-biznoa_fw658',
]

const LoveImg = memo((props: ILoveImgProps) => {
	const { size, nums, imgRenderList } = props
	const [isLoading, setIsLoading] = useState(false)
	const [current, setCurrent] = useState('') // 获取当前要展示的图片信息
	const [gridList, setGridList] = useState(new Array(nums * nums).fill(0)) // 填充网格的
	const imgList = imgRenderList || _imgList
	// 点击方格的方法（第一版是改色）
	// const change = (dex: number) => {
	// 	gridList[dex] = !gridList[dex]
	// 	setGridList([...gridList])
	// }
	// 点击方格的方法（第二版是放大）
	const change = (dex: number) => {
		setCurrent(gridList[dex])
	}

	// 关闭弹窗
	const close = () => {
		setCurrent(null)
	}

	useEffect(() => {
		const len = gridList.length // 方格长度
		const line_num = len / nums // 获取方格行数
		const fillList = [] // 获取要渲染的格子的位置信息
		let m = 2 // 第一行左右两边各渲染的格子数

		for (let i = 1; i < line_num - 1; i++) {
			const avg = i * nums + Math.floor(nums / 2) // 每行的中间值
			const n = Math.floor((avg - i * nums - m) / 2) // 中间不填色的格子(包括中间值)
			if (n > 0) {
				// 当n>0,代表处于凹陷的行数，分两段渲染，当n<=0时渲染倒三角
				const left = avg - n - m, // 渲染的起始位置
					right = avg + n // 渲染的结束位置
				const color = [
					{
						start: left,
						end: left + m,
					},
					{
						start: right,
						end: right + m,
					},
				]
				fillList.push(...color)
			} else {
				const color = {
					start: i * nums - n,
					end: (i + 1) * nums + n,
				}
				fillList.push(color)
			}
			m += 2
		}
		fillList.forEach((item) => {
			// 标记gridList列表中要渲染的元素
			const { start, end } = item
			for (let j = start; j < end + 1; j++) {
				gridList[j] = 1
			}
		})
		const _list = gridList.map((item) => {
			// 把标记的元素替换成图片
			if (item) {
				item = imgList[random(0, imgList.length)]
			} else {
				item = 0
			}
			return item
		})
		setGridList(_list)
		setIsLoading(true)
	}, [])
	return (
		<div className='w-full h-screen flex justify-center'>
			{isLoading ? (
				<div
					className='gap-px justify-center items-center'
					style={{
						display: 'grid',
						gridTemplateRows: `repeat(${nums}, ${size}px)`,
						gridTemplateColumns: `repeat(${nums}, ${size}px)`,
					}}
				>
					{gridList.map((item, index: number) => (
						<div
							key={index}
							className='overflow-hidden text-[8px]'
							style={{
								height: `${size || 10}px`,
								width: `${size || 10}px`,
								background: '#235D3A',
							}}
							onClick={() => change(index)}
						>
							{typeof item === 'string' ? (
								<img
									src={item}
									alt='pic'
								/>
							) : null}
						</div>
					))}
				</div>
			) : null}
			{current ? (
				<div
					className='absolute w-full h-screen flex items-center justify-center '
					onClick={() => close()}
				>
					<div className='w-[400px] bg-white'>
						<img
							src={current}
							alt='pic'
							rel='noreferrer'
						/>
					</div>
				</div>
			) : (
				''
			)}
		</div>
	)
})

export default LoveImg
/**
 * 
 * * * * * * * * * * *
 * * 1 1 * * * 1 1 * *
 * 1 1 1 1 * 1 1 1 1 *   从中间开始，第一行左右两边各空n格，然后改变m格子，第二行左右各空n-1格，改变m+1格
 1 1 1 1 1 1 1 1 1 1 1	 直到n-1 === avg时，空avg，m++，之后不空格直到到边界，开始左右从边界递减一格
 * 1 1 1 1 1 1 1 1 1 *	 求：n=（行数 * nums） 到 avg的距离-m / 2,
 * * 1 1 1 1 1 1 1 * *	 即遍历行数, n=(item - (index+1) * nums) - m ) / 2,当n===0，全行all in,当n<0,左右各空一格，依次递增
 * * * 1 1 1 1 1 * * *	 
 * * * * 1 1 1 * * * *	 
 * * * * * * * * * * *   
 */
