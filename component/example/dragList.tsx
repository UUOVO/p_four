/**
 * 功能：可拖拽的列表
 * 思路：
 * 知识点：https://juejin.cn/post/6986159088736403487
 * html5后，给标签元素添加draggable，可以监听元素的拖拽事件
 * 拖拽事件涉及托起、放下，
 * 托起事件（拖拽元素）：拖拽元素 自身的事件
 *    ondragstart: 当鼠标按下并且开始移动拖拽元素后，触发此事件，整个拖拽周期只触发一次；
 *    ondrag：拖拽过程中会不断触发此事件；
 *    ondragend：鼠标松开结束拖拽后，会触发此事件的执行，整个拖拽周期只触发一次。
 * 拖放事件（目标元素）：当拖拽的元素拖到一个目标元素上时，目标元素 会触发以下事件
 *    ondragenter：拖拽元素移动到目标元素时，触发此事件；
 *    ondragover：拖拽元素停留在目标元素时，会持续触发此事件；
 *    ondragleave：拖拽元素离开目标元素时（没有在目标元素上放下），触发此事件；
 *    ondrop：拖拽元素在目标元素放下（松开鼠标），触发此事件。
 * 数据交换:event.dataTransfer
 *    event.dataTransfer.setData 默认只能传递 string 类型数据，如果是一个对象，可以使用 JSON.stringify 转换。
 */

// 目前可以正常拖拽，现在要考虑是否给它添加移动时，元素会随着上下移动而上下走动，（添加动画）

import { memo, useState } from 'react'

const DragList = memo(() => {
	const [list, setList] = useState([1, 2, 3, 4, 5])
  const [changeIndex, setChangeIndex] = useState(0)

	const dragStart = (e, index: number) => {
    console.log("开始拖拽",e)
    e.target.classList.add('bg-2')
    e.dataTransfer.setData('value',"数据传递")
  }

	const drag = (e, index: number) => {}

  const dragEnd = (e, index: number) => {
    console.log("拖拽结束",e)
    e.target.classList.remove('bg-2')
    list.forEach((item, dex) => {
      const val = list[index]
      if( dex === changeIndex) {
        list[index] = item
        list[ changeIndex] = val
      }
    })
    console.log(list,index,changeIndex)
    e.dataTransfer.getData('value')
    setList([...list])
    setChangeIndex(index)
  }

  const moveTarget = (e, index: number) => {
    console.log("移动到目标", e,index)
    setChangeIndex(index)
    e.target.classList.add('bg-1')
    e.target.classList.add('scale-50')
  }
  const waitTarget = (e) => {
    console.log("停留在目标")
    e.preventDefault()
  }
  const leaveTarget = (e) => {
    console.log("离开目标",e)
    e.target.classList.remove('bg-1')
    e.target.classList.remove('scale-50')
  }
  const dropTarget = (e) => {
    console.log("放下跟目标交换",e)
    const value = e.dataTransfer.getData('value')
    e.target.classList.remove('bg-1')
    e.target.classList.remove('scale-50')

    console.log(value)
  }

	return (
		<div className='w-200 h-[600px] overflow-y-scroll bg-white'>
			{list.map((item, index) => (
				<div
					key={index}
					className='w-full h-50 text-3xl text-center border-2 text-black border-black'
					draggable='true'
					onDragStart={(e) => dragStart(e, index)}
					onDrag={(e) => drag(e, index)}
          onDragEnd={(e) => dragEnd(e, index)}
          onDragEnter={(e) => moveTarget(e, index)}
					onDragOver={(e) => waitTarget(e)}
          onDragLeave={(e) => leaveTarget(e)}
          onDrop={(e) => dropTarget(e)}
				>
					{item}
				</div>
			))}
		</div>
	)
})

export default DragList
