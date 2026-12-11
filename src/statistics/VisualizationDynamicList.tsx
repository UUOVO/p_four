import { memo, useRef, useEffect } from "react"
import "./index.scss"
/**
 * 动态列表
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
const VisualizationDynamicList = memo<IVSSeamlessScroll>((props) => {
  const { width } = props

  const data = [{
    value: 12356,
    title: '区块链',
    icon: 'asset/image/statistic/qukuailian.png',
    percent: 6, // 对比全部数据所占系数比
    lineWidth: 100
  },{
    value: 65321,
    title: '大数据',
    icon: 'asset/image/statistic/dashuju.png',
    percent: 3,
    lineWidth: 130
  },{
    value: 8686,
    title: '云计算',
    icon: 'asset/image/statistic/yunjishu.png',
    percent: 5,
    lineWidth: 130
  },{
    value: 250,
    title: '人工智能',
    icon: 'asset/image/statistic/rengongzhineng.png',
    percent: 7,
    lineWidth: 100
  }]

  return (
    <div className="h-[325px] border-[12px] flex flex-col"
      style={{borderImage: `url(${imgBorder}) 100 round`, width:width}}>
      {/* title */}
      <div className="flex-none flex mt-16 items-center">
        <img className="w-18 h-18 ml-10 mr-5" src="asset/image/statistic/fenxiang.png" />
        <p className="text-sm" style={{color: 'green'}}>动态列表</p>
      </div>
      {/* 内容渲染 */}
      <div className="relative flex items-center mt-20">
        <img className="flex-none w-[220px] h-[220px] z-30 animationM ml-12" src="asset/image/statistic/circle4.png" />
        <div className="absolute right-10 flex-auto flex flex-col z-20">
          {data.map((item, index) => (
            <div className="flex items-center my-5" key={index}>
              <div className="h-1" style={{width: `${item.lineWidth}px`, background: '#ADD8E6'}} />
              <div  className="relative flex items-center justify-center">
                <div className="w-50 h-50 round" style={{background: `conic-gradient(rgba(126, 148, 196,0.4) ${item.percent}0%, rgb(0, 119, 255) ${item.percent}0%)`}} />
                <img src={item.icon} className="z-10 absolute w-32 h-32" />
              </div>
              <div className="flex flex-col">
                <div className="text-sm font-sans" style={{color: 'rgba(100,149,237)'}}>{item.title}</div>
                <div className="text-base font-semibold"  style={{color: 'rgba(30,144,255)'}}>{item.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
})
export default VisualizationDynamicList