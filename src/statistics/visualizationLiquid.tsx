import { memo, useRef, useEffect } from "react"
import 'echarts-liquidfill'
/***
 * 水球图
 * github文档链接：https://github.com/ecomfe/echarts-liquidfill
 */

interface IVSAnnular {
  width: number
  echarts: any
}

let chart; // 用来判断echart是否初始化过
const imgBorder = '/asset/image/statistic/bar-wrap.png'
const VisualizationLiquid = memo<IVSAnnular>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)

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
        text: ' {a|     水球图}', // 注意a一定要{a|}不靠近无效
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
      series: [{
        type: 'liquidFill',
        data: [0.6],
        color: ['#294D99', '#156ACF', '#1598ED', '#45BDFF'],
        center: ['50%', '50%'],
        radius: '50%',
        amplitude: '8%',
        waveLength: '80%',
        phase: 'auto',
        period: 'auto',
        direction: 'right',
        shape: 'circle',
        waveAnimation: true,
        animationEasing: 'linear',
        animationEasingUpdate: 'linear',
        animationDuration: 2000,
        animationDurationUpdate: 1000,
        backgroundStyle: { // 内圈的背景颜色
          color: 'transparent'
        },
        outline: { // 外圈轮廓的样式
          show: true,
          borderDistance: 0, // 控制内圈与外圈间距
          itemStyle: {
            color: 'none',
            borderWidth: 2,
            borderColor: 'skyblue'
          }
        },
        itemStyle: {
          color: 'skyblue', // 水的颜色
          opacity: 0.95,
          shadowBlur: 50,
          shadowColor: 'rgba(0, 0, 0, 0.4)' // 水上方空气的颜色
        },
    
        label: {
            show: true,
            color: 'skyblue', // 文本没被水碰到的原色
            insideColor: '#fff', // 文本碰水后的颜色
            fontSize: 50,
            fontWeight: 'bold',
            align: 'center',
            baseline: 'middle',
            position: 'inside'
        },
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
export default VisualizationLiquid