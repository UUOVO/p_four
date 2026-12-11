import { forwardRef, useImperativeHandle, useState } from 'react'

type ChildProp = Record<string, never>

export interface ChildRef {
	change: () => void
}

export const Test1 = forwardRef<ChildRef, ChildProp>((props, ref) => {
	const [list, setList] = useState([
		{ id: 1, val: '选项1' },
		{ id: 2, val: '选项2' },
		{ id: 3, val: '选项3' },
	])

	const change = () => {
		list.push({
			id: list[list.length - 1].id + 1,
			val: `选项${list[list.length - 1].id + 1}`,
		})
		setList([...list])
	}

	useImperativeHandle(ref, () => ({
		change,
	}))

	return (
		<div className='w-full grid grid-cols-3 gap-8'>
			{list.map((item, index) => (
				<div
					key={index}
					className='py-10 text-center border-2 rounded-md border-white'
				>
					{item.val}
				</div>
			))}
		</div>
	)
})
