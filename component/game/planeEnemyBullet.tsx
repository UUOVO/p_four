import { memo, useState, useEffect, useRef } from 'react'

// 暂停
const PlaneEnemyBullet = memo(() => {
  const containRef = useRef(null)
  const planeRef = useRef(null)
  const enemyRef = useRef(null)
  const bulletRef = useRef(null)
  const [isHidden, setIsHidden] = useState(false)
  const [score, setScore] = useState(0)
  const [isEnd, setIsEnd] = useState(false)
  // 控制飞机的移动
  const [isLeft, setIsLeft] = useState(false)
  const [isTop, setIsTop] = useState(false)
  const [isRight, setIsRight] = useState(false)
  const [isBottom, setIsBottom] = useState(false)
  const [enemyList, setEnemyList] = useState([])
  const [bulletList, setBulletList] = useState([])
  // 开始游戏
  const handleStart = () => {
    setIsHidden(true)
  }

  // 创建随机数(用在产生敌机坐标的位置上)
  const randomNum = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1) + min)
  }

  // 碰撞检测
  const isCrash = (a, b) => {
    if (!b) return
    const a_left = a.offsetLeft
    const a_top = a.offsetTop
    const a_right = a_left + a.offsetWidth
    const a_bottom = a_top + a.offsetHeight

    const b_left = b.offsetLeft
    const b_top = b.offsetTop
    const b_right = b_left + b.offsetWidth
    const b_bottom = b_top + b.offsetHeight

    if (b_right < a_left || b_bottom < a_top || a_right < b_left || a_bottom < b_top) {
      // 不碰撞
      return false
    } else {
      // 碰撞
      return true
    }
  }

  // 再来一次
  const handleMoreTime = () => {
    setIsHidden(false)
    setIsEnd(false)
  }

  // 处理键盘按下的事件
  const KeyDown = (e) => {
    switch (e.keyCode) {
      case 37:
        setIsLeft(true)
        break
      case 38:
        setIsTop(true)
        break
      case 39:
        setIsRight(true)
        break
      case 40:
        setIsBottom(true)
        break
      default:
        break
    }
  }

  // 处理键盘松开的事件
  const KeyUp = (e) => {
    switch (e.keyCode) {
      case 37:
        setIsLeft(false)
        break
      case 38:
        setIsTop(false)
        break
      case 39:
        setIsRight(false)
        break
      case 40:
        setIsBottom(false)
        break
      default:
        break
    }
  }
  useEffect(() => {
    const enemy = enemyRef.current
    const plane = planeRef.current
    const bullet = bulletRef.current
    const sw = document.documentElement.clientWidth
    const sh = document.documentElement.clientHeight
    containRef.current.style.width = sw + 'px'
    containRef.current.style.height = sh + 'px'

    document.addEventListener('keydown', KeyDown, false)
    document.addEventListener('keyup', KeyUp, false)

    // 飞机移动
    const planeMove = () => {
      let left = plane.offsetLeft
      let top = plane.offsetTop
      if (isLeft) {
        left -= 8
        left = left < -33 ? -33 : left
      }
      if (isTop) {
        top -= 8
        top = top < 0 ? 0 : top
      }
      if (isRight) {
        left += 8
        left = left > sw - 33 ? sw - 33 : left
      }
      if (isBottom) {
        top += 8
        top = top > sh - 82 ? sh - 82 : top
      }
      plane.style.left = left + 'px'
      plane.style.top = top + 'px'
    }

    const diff = 200 // 难度系数
    // 敌机移动函数，创建敌机
    const enemyMove = () => {
      if (randomNum(0, diff) <= 10) { // 创建敌机
        const _temp = [{ left: randomNum(0, sw - 38), speed: randomNum(3, 8), top: 0 }]
        setEnemyList([..._temp, ...enemyList])
      }
      for (let i = 0; i < enemyList.length; i++) {
        const e = enemyList[i]
        if (e.top > sh) {
          enemyList.splice(i, 1) // 超出边界销毁对应的敌机
          i--;
          continue
        }
        e.top = e.top + e.speed
      }
    }

    const space = 7 // 使用间隔
    let count = 0 // 计数
    // 子弹的移动函数，创建子弹
    const bulletMove = () => {
      // 30是飞机宽度的一半-子弹宽度的一半
      count++
      if (count === space) { // 控制子弹的生成
        const _bullet = [{ left: plane.offsetLeft + 30, top: plane.offsetTop }]
        setBulletList([..._bullet, ...bulletList])
        count = 0
      }
      for (let i = 0; i < bulletList.length; i++) {
        const top = bulletList[i].top
        if (top <= -14) {
          bulletList.splice(i, 1) // 子弹超出边界销毁
          i--
          continue
        }
        bulletList[i].top = top - 9
      }
    }

    // 碰撞检测
    const check = () => {
      for (let i = 0; i < enemyList.length; i++) {
        // 检验敌机与飞机的碰撞
        const e = enemy.children[i]
        if (isCrash(plane, e)) {
          clearInterval(timer)
          setIsEnd(true)
        }
        // 子弹与敌机
        for (let j = 0; j < bulletList.length; j++) {
          const b = bullet.children[i]
          if (isCrash(e, b)) {
            bulletList.splice(i, 1)
            enemyList.splice(i, 1)
            setScore(score + 1)
            i--
            continue
          }
        }
      }
    }

    const timer = setInterval(() => {
      if (isHidden) {
        planeMove()
        enemyMove()
        bulletMove()
        check()
      }
    }, 30)
    return () => clearInterval(timer)
  })

  return <div className=" text-primary h-full w-full flex flex-col  justify-center overflow-clip " ref={containRef}>
    {!isHidden ? (<div className='w-full flex flex-col items-center'>
      <div className="text-3xl">太空射手</div>
      <div className="flex mt-4 items-center">使用
        <div className="border-[1px] border-9 rounded-md py-[2px] px-[6px] mx-2">&#8592;</div>和
        <div className="border-[1px] border-9 rounded-md py-[2px] px-[6px] mx-2">&#8594;</div>控制键盘移动
      </div>
      <div className="flex mt-4 items-center">
        使用
        <div className="border-[1px] border-9 rounded-md py-[2px] px-[6px] mx-2">空格键</div>
        发射激光
      </div>
      <div className="mt-4 bg-primary rounded-md py-[2px] px-[6px] text-black" onClick={() => handleStart()}>开始</div>
    </div>) : (
      <div>
        <div className="absolute top-0">分数：{score}</div>
        <div ref={planeRef} className=" w-[66px] h-40 bg-12 absolute bottom-10 left-1/2" >飞</div>
        <div ref={enemyRef}>
          {enemyList.map((item, index) => <div key={index} className="absolute w-50 h-50 bg-4" style={{ left: `${item.left}px`, top: `${item.top}px` }} />)}
        </div>
        <div ref={bulletRef}>
          {bulletList.map((item, index) => <div key={index} className="w-6 h-10 absolute bg-8 rounded-3xl" style={{ left: `${item.left}px`, top: `${item.top}px` }} />)}
        </div>
      </div>)
    }
    {isEnd ? <div className="absolute left-1/2 z-50 w-100 h-100 rounded-3xl bg-opacity-50 bg-gray-400 flex flex-col justify-center items-center"  >
      <div>分数：{score}</div>
      <div onClick={() => handleMoreTime()}>再来一次</div>
    </div> : null}
  </div>
})

export default PlaneEnemyBullet