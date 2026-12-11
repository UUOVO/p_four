import { memo, useRef, useEffect } from "react"

/***
 * 多彩雷图
 * 主要使用雷达图
 * 如果数据存在min，和max则alignTicks要为false
*/

interface IVSAnnular {
  width: number
  echarts: any
}

const imgBorder = '/asset/image/statistic/bar-wrap.png'
let chart; // 用来判断echart是否初始化过
const VisualizationRadar = memo<IVSAnnular>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)
  const data = [
    {value: [ 1000,13623,15000,25863,36956,12543],areaStyle: {
      color: 'rgba(255, 228, 52, 0.6)'
    }},
    {value: [5000,11000,100,20000,40956,20000], },
  ] 

  useEffect(() => { 
    if(chart !== null && chart !== '' && chart !== undefined) {
      chart.dispose() // 有就销毁在重新初始化
    }
    chart = echarts.init(mychartRef.current as unknown as HTMLDivElement, undefined, {
      width: width,
      height: 300
    })
    const option = {
      title: { // echarts标题
        text: ' {a|     多彩雷图}', // 注意a一定要{a|}不靠近无效
        top: 10,
        padding:5,
        show: true,
        textStyle: {
          rich: {
            a: {
              color: 'green',
              fontSize: 14,
              width: 18,
              height: 18,
              backgroundColor: {
                image: '/asset/image/statistic/fenxiang.png'
              }
            }
          }
        }
      },
      radar: {
        indicator: [
          { name: '外观' },
          { name: '折叠' },
          { name: '屏幕' },
          { name: '性能' },
          { name: '系统' },
          { name: '拍照'}
        ],
        alignTicks: true, // 自动对齐
        splitLine: {
          show: false
        },
        splitArea:{ // 雷达图底部的背景色设置透明
          show: true,
          areaStyle: {
            color: 'transparent'
          }
        },
        axisLine: {
          show: true,
          symbol:['none','arrow'],
          lineStyle: {
            type: 'dashed'
          }
        }
      },
      series: [{
        type: 'radar',
        data: data,
        areaStyle: {
          color: new echarts.graphic.RadialGradient(0.1, 0.6, 1, [
            {
              color: 'rgba(255, 145, 124, 0.1)',
              offset: 0
            },
            {
              color: 'rgba(255, 145, 124, 0.9)',
              offset: 1
            }
          ])
        }
      }],
    }

    chart.setOption(option)
  })
  

  return (
    <div ref={mychartRef} 
      className="border-[12px]" 
      style={{borderImage: `url(${imgBorder}) 100 round`}}>
    </div>
  )
})
export default VisualizationRadar