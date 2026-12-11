import { memo, useState } from 'react'
import { random } from 'lodash'
/**
 * 三消完成，少了动画无关紧要
 */

// 配色区域
const colors = [
	'#52BE80', // SHALLOW_GREEN
	'#008000', // GREEN
	'#FF5733', // ORANGE
	'#FD91A8', // PINK
	'#C0C0C0', // GRAY
	'#EBFD91', // YELLOW
	'#339CFF', // BLUE
	'', // 空
]

interface ISelectItemType {
	outside: number
	inside: number
}

interface IGrid {
	color: number
	select: boolean
	eliminate: boolean
}

const Crush = memo(() => {
	const gridNum = 5
	const [score, setScore] = useState(0)
	const [randList, setRandList] = useState<IGrid[][]>(
		Array.from(
			Array(gridNum).fill({ color: 1, select: false, eliminate: false }),
			() =>
				new Array(gridNum).fill({ color: 1, select: false, eliminate: false })
		)
	)
	const [start, setStart] = useState(false) // 判断游戏开始的标志
	const [selectItem, setSelectItem] = useState<ISelectItemType>()

	// 游戏开始生成二维数组 --- tick  现在数组中的行就是布局里的列
	const createRandList = () => {
		const _randList = randList.map((Litem) => {
			const temp = Litem.map((item) => {
				item.color = random(6)
				return { ...item }
			})
			return temp
		})
		setStart(!start)
		setScore(0)
		setRandList([..._randList])
	}

	/**
	 * 把需要消除的全部消掉
	 * @param data 位置信息
	 */
	const eliminateFn = (data) => {
		const { left, right, top, bottom, x, y } = data
		if (left + right - 1 >= 3) {
			randList[x].splice(y - left + 1, left + right - 1) // 数组中的横向，布局上纵向
			setScore(left + right - 1 + score)
		} else if (top + bottom - 1 >= 3) {
			const _x = x - top + 1, _y = x + bottom - 1
			for (let i = _x; i <= _y; i++) {
				randList[i].splice(y, 1)
			}
			setScore(top + bottom - 1 + score)
		}
		console.log(randList, 1111)
	}

	/**
	 * 下落 -- 逐个入位法，可以添加动画效果
	 * @description 最后遍历数组，把长度不够的补上对应长度
	 */
	const n = randList.length
	const drop = () => {
		for (let i = 0; i < n; i++) {
			if (randList[i].length !== n) {
				randList[i].unshift({ color: random(6), select: false, eliminate: false })
				drop()
			}
		}
	}

	/**
	 * 判断两个元素是否可以交换，以选择的点为中心向外扩散查找，连续有3个以上（包含自己）
	 * @param x 当前元素横坐标
	 * @param y 当权元素纵坐标
	 * @returns boolean 是否可以交换
	 */
	const hasChange = (x: number, y: number) => {
		const n = randList.length - 1
		const currentColor = randList[x][y].color
		const num = {
			left: 0,
			right: 0,
			top: 0,
			bottom: 0
		}
		for (let i = x; i <= n; i++) {
			if (randList[i][y] && randList[i][y].color === currentColor) num.bottom += 1 // 布局右
			else break
		}
		for (let i = x; i >= 0; i--) {
			if (randList[i][y] && randList[i][y].color === currentColor) num.top += 1 // 布局左
			else break
		}
		for (let i = y; i <= n; i++) {
			if (randList[x][i] && randList[x][i].color === currentColor) num.right += 1 // 布局下
			else break
		}
		for (let i = y; i >= 0; i--) {
			if (randList[x][i] && randList[x][i].color === currentColor) num.left += 1 // 布局上
			else break
		}
		const { left, right, top, bottom } = num
		if (left + right - 1 >= 3 || top + bottom - 1 >= 3) {
			const _data = { ...num, x, y }
			return [true, _data]
		}
		return [false]
	}

	const findEliminate = async (index: number, LIndex: number) => {
		randList[index][LIndex].select = !randList[index][LIndex].select // 设置选中状态，重复选取消选中

		if (!selectItem) {
			setSelectItem({ outside: index, inside: LIndex }) // 记录第一选择的元素位置,只有一个选择不处理
			return
		} else {
			const { outside, inside } = selectItem as ISelectItemType
			// 重置判断：对角线不能选，超出1格范围不能选，重复同一元素前面处理了
			if (
				(index === selectItem.outside && LIndex === selectItem.inside) ||
				Math.abs(index - outside) > 1 ||
				Math.abs(LIndex - inside) > 1 ||
				(Math.abs(index - outside) > 1 && Math.abs(LIndex - inside) > 1)
			) {
				randList[index][LIndex].select = false
				setSelectItem(null)
				return
			}
			;[randList[index][LIndex], randList[outside][inside]] = [
				randList[outside][inside],
				randList[index][LIndex],
			] // 先交换

			// 不可以交换判断，只要一个可以交换就可以
			const chang1 = hasChange(index, LIndex)
			const chang2 = hasChange(selectItem.outside, selectItem.inside)
			if (!chang1[0] && !chang2[0]) {
				;[randList[index][LIndex], randList[outside][inside]] = [
					randList[outside][inside],
					randList[index][LIndex],
				] // 换回来--- 也可以说是不交换，全部完成后可以加动画
			}
			randList[index][LIndex].select = false // 交换完重置
			randList[outside][inside].select = false
			setSelectItem(null)
			if (chang1[0]) eliminateFn(chang1[1])
			if (chang2[0]) eliminateFn(chang2[1])
			drop()
		}
		setRandList([...randList])
	}

	// 渲染内部的列
	const _renderInner = (item: IGrid[], index: number) => {
		return (
			item &&
			item.map((LItem: IGrid, LIndex: number) => (
				<div
					className={`h-55 rounded-xl mb-5 last:mb-0 ${LItem.select && 'border-2 border-solid border-black'
						}`}
					key={LIndex}
					style={{ background: `${colors[LItem.color]}` }}
					onClick={() => findEliminate(index, LIndex)}
				>
					{`(${index},${LIndex})`}
				</div>
			))
		)
	}

	return (
		<div className='relative w-full flex-none flex flex-col items-center'>
			<div className="w-[300px] flex items-center justify-between">
				<div
					className='rounded-lg p-10 bg-15'
					onClick={createRandList}
				>
					{!start ? '开始游戏' : '重新开始'}
				</div>
				<div>分数：{score}</div>
			</div>
			<div className='w-[300px] h-[300px] border-1 rounded-md border-solid border-4 flex justify-between'>
				{randList &&
					randList.map((item: IGrid[], index: number) => (
						<div
							key={index}
							className='w-55 flex flex-col text-center leading-[50px] text-black justify-end'
						>
							{_renderInner(item, index)}
						</div>
					))}
			</div>
		</div>
	)
})

export default Crush
