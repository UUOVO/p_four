import { memo, useState, useEffect, useRef } from 'react'

import './index.scss'

// 圆形立体展览
interface circleShowProps {
  widthOuter: number  // 旋转容器的宽度
  heightOuter: number // 旋转容器的高度
  recyleNum: number // 旋转的图片数量

}

const CircleShow = memo<circleShowProps>((props) => {
  const { widthOuter, heightOuter, recyleNum } = props
  // 图片div 的数据信息
  const [box, setBox] = useState([])
  // 用来作触发页面渲染的标识
  const [flag, setFlag] = useState(0)
  // 标记宽度为0 的情况
  const [count, setCount] = useState(0)
  // 弧度数： 把圆平分成八个部分的每一个对应的角度数
  const rad = (360 / recyleNum) * Math.PI / 180
  // 图片div的外围容器的大小
  const [outerWidth, setOuterWidth] = useState(widthOuter ? widthOuter : 600)
  const [outerHeight, setOuterHeight] = useState(heightOuter ? heightOuter : 600)
  // 圆的半径
  const radius = outerWidth / 2
  // 外围容器的top值 = Math.cos(rad * index) * 圆的半径 - 图片的高度的一半
  // 外围容器的left值 = Math.sin(rad * index) * 圆的半径 - 图片的宽度的一半  ==== 求每一个圆心角的直角边

  // 生成原点的位置（虚拟的原点）
  const dotLeft = outerWidth / 2
  const dotTop = outerHeight / 2

  // 生成图片div 的位置信息
  if (!box.length) {
    for (let i = 0; i < 8; i++) {
      box.push({
        img: `/asset/image/box${i + 1}.jpg`,
        left: Math.floor(Math.sin(rad * i) * radius + dotLeft) - 140 / 2,
        top: Math.floor(Math.cos(rad * i) * radius + dotTop) - 200 / 2
      })
    }
  }

  // 设置动起来的速度=== 设置角度  
  const [speed, setSpeed] = useState(0)
  // 让图片div动起来

  const move = () => {
    setSpeed(speed < 360 ? speed + 2 : 2)
    // 运动的弧度数
    const distance = (speed * Math.PI) / 180
    const _box = box.map((item, index) => {
      item.img = `/asset/image/box${index + 1}.jpg`,
        item.left = Math.sin(rad * index + distance) * radius + dotLeft - 140 / 2,
        item.top = Math.cos(rad * index + distance) * radius + dotTop - 200 / 2
      return item
    })
    setBox(_box)
  }

  // 调用定时器
  useEffect(() => {
    const timer = setInterval(() => {
      move()
      setFlag(flag + 1)
    }, 100)
    return () => {
      clearInterval(timer)
    }
  }, [])

  // 缩放布局
  const changeWeel = (e) => {
    const Y = e.deltaY
    // 向下滚，放大
    if (Y < 0) {
      setOuterWidth(outerWidth + 10)
      setOuterHeight(outerHeight + 10)
    } else {
      // 向上滚，缩小
      setOuterWidth(outerWidth - 10)
      setOuterHeight(outerHeight - 10)
      // 用来标记宽高为0 
      if (outerHeight === 0) {
        setCount(count + 1)
      }
      // 只有当标记不为0并且宽度小于默认的宽度时，让宽度回到默认宽度，否则清除标记，重新判断
      if (count && outerWidth < 600) {
        setOuterWidth(Math.abs(outerWidth + 10))
        setOuterHeight(Math.abs(outerHeight + 10))
      } else if (count && outerWidth >= 600) {
        setCount(0)
      }
    }
  }


  return (
    // 可移动可旋转可收缩有倒影的圆形立体图片展览
    <div className='relative w-full h-[900px] floorboard bg-black flex justify-center items-center' onWheel={(e) => changeWeel(e)}>
      <div className='relative bg-transparent z-30 circle-wrap' style={{ width: `${outerWidth}px`, height: `${outerHeight}px` }} >
        {box.map((item, index) => {
          return (
            <img
              key={index}
              src={item.img}
              alt=''
              style={{ left: `${item.left}px`, top: `${item.top}px`, }}
            />
          )
        })}
        <div className='absolute ground text-white'>
          3D Tiktok Carousel
        </div>
      </div>
    </div>
  )
})

export default CircleShow
