import dayjs from "dayjs"
import { memo, useRef, useEffect, useState } from "react"

/**
 * 无缝滚动
 * 记录问题：
 *  scrollTop: 滚动的高度
 *  clientHeight： 滚动容器的高度
 *  scrollHeight： 滚动容器中所有内容的高度
 *  这里处理循环的，是根据滚动容器的高度，和单条数据的高度计算出要预先添加的数据
 *  因为要滚动到原数据的最后一条消失在屏幕上，scrollTop需要调试后调整滚动到的结束数值，之后再让scrollTop为0
*/

interface IVSSeamlessScroll {
  width: number
}

const imgBorder =  "/asset/image/statistic/bar-wrap.png"
const VisualizationSeamlessScroll = memo<IVSSeamlessScroll>((props) => {
  const { width } = props
  const scrollRef = useRef(null) // 滚动区域的ref
  const fillScrollRef = useRef(null) // 单条数据的ref
  const [autoScroolFlag, setAutoScrollFlag] = useState(true) // 判断要不要滚动
  const [isAutoScroll, setIsAutoScroll] = useState(true) // 判断鼠标移入要不要停止

  const [data, setData] = useState([{
    time: 1735194989,
    hot: 200,
    title: '一本书上每多一个公式，就会减少一半读者。'
  },{
    time: 1735195282,
    hot: 1500,
    title: '希望你今后的每一次笑，都是真心的。'
  },{
    time: 1735195291,
    hot: 10,
    title: '伤心桥下春波绿，曾是惊鸿照影来。'
  },{
    time: 1735194989,
    hot: 2500,
    title: 'Stay hungry, Stay foolish.'
  },{
    time: 1735195304,
    hot: 2000,
    title: '生活，就是生出来活下去，其它都是浮云，活的潇洒一点。'
  },{
    time: 1735195312,
    hot: 2000,
    title: '人生总是那么痛苦吗?还是只有小时候是这样?'
  },{
    time: 1735195318,
    hot: 2000,
    title: '单程孤舟，出云入霞，如歌如吟。'
  },{
    time: 1735195328,
    hot: 2000,
    title: '脚步声的急促是我想见你的预示。'
  },{
    time: 1735195334,
    hot: 2000,
    title: '在现实生活中我改变我的生命，在这里我们可以用心创造美好！'
  },{
    time: 1735195344,
    hot: 2000,
    title: '这里的一切都有始有终，却能容纳所有的不期而遇和久别重逢。'
  },{
    time: 1735195353,
    hot: 2000,
    title: '因为不可能，所以才值得相信。'
  }])

  useEffect(() => {
    const singleHeight = fillScrollRef.current.clientHeight // 获取单条数据的高度
    const wrapHeight = scrollRef.current.clientHeight // 获取滚动容器的高度
    const cnt = Math.ceil(wrapHeight/singleHeight) // 获取要多添加的数据
    const _data = data.slice(0,cnt) // 截取要添加的数据
    setData([...data,..._data])
  }, [])

  useEffect(() => {
    const singleHeight = fillScrollRef.current.clientHeight // 获取单条数据的高度
    setAutoScrollFlag(scrollRef.current.scrollHeight > scrollRef.current.clientHeight) // 说明数据超过滚动容器可以滚动，否则不滚动
    if(!autoScroolFlag) return

    const timer = setInterval(() => {
      if(scrollRef.current.scrollTop <= scrollRef.current.clientHeight *2 +singleHeight+6) { //当scrollTop > 容器的高度,并让列表的最后一条滚到顶部的高度，让scrollTop=0，可实现循环, 要丝滑还是要手动调整一下
        scrollRef.current.scrollTop += isAutoScroll ? 1 : 0
      }else {
        scrollRef.current.scrollTop = 0
      }
    },20)

    return () => {
      clearInterval(timer)
    }
  },[isAutoScroll, data])

  // 鼠标移入停止滚动
  const stopMouseEnter = () => {
    setIsAutoScroll(false)
  }

  // 鼠标移出继续滚动
  const scrollMouseLeave = () => {
    setIsAutoScroll(true)
  }
  
  return (
    <div className="h-[325px] border-[12px] flex flex-col"
      style={{borderImage: `url(${imgBorder}) 100 round`, width:width}}>
      {/* title */}
      <div className="flex-none flex mt-16 items-center">
        <img className="w-18 h-18 ml-10 mr-5" src="asset/image/statistic/fenxiang.png" />
        <p className="text-sm" style={{color: 'green'}}>新闻无缝滚动</p>
      </div>
      {/* tab */}
      <div className="flex-none flex text-white my-10">
        <div className="w-2/4 text-center">标题</div>
        <div className="w-1/4 text-center">日期</div>
        <div className="w-1/4 text-center">热度</div>
      </div>
      {/* 内容渲染 */}
      <div className="flex-auto overflow-y-hidden" ref={scrollRef}>
      {data.map((item,key)  => (
        <div className="flex text-white text-sm h-45 items-center"  ref={fillScrollRef} key={key} onMouseEnter={() => stopMouseEnter()} onMouseLeave={() => scrollMouseLeave()}>
          <div className="w-2/4 overflow-hidden text-ellipsis whitespace-nowrap">{item.title}</div>
          <div className="w-1/4 text-center">{dayjs.unix(item.time).format('YYYY-MM-DD')}</div>
          <div className={`w-1/4 text-center ${item.hot <= 50 && 'text-2'} ${item.hot >= 2500 && 'text-8'}`}>{item.hot}</div>
        </div>
      ))}
      </div>
    </div>
  )
})
export default VisualizationSeamlessScroll