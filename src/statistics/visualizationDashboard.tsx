import { memo, useRef, useEffect } from "react"

/***
 * 仪表盘
 * 指针： progress
 * 表盘最外面的弧线： axisLine
 * 刻度文字：axisLabel
 * 小刻度线：axisTick
 * 大刻度线： splitLine
 * 展示的文本： detail
 */

interface IVSAnnular {
  width: number
  echarts: any
}

let chart; // 用来判断echart是否初始化过
const imgBorder = '/asset/image/statistic/bar-wrap.png'

const VisualizationDashboard = memo<IVSAnnular>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)

  useEffect(() => { 
    if(chart !== null && chart !== '' && chart !== undefined) {
      window.addEventListener("resize", function () {
        chart.resize();
      });
      chart.dispose() // 有就销毁在重新初始化
    } 
    chart = echarts.init(mychartRef.current as unknown as HTMLDivElement, undefined, {
      width: width,
      height: 300
    })
    const option = {
      title: { // echarts标题
        text: ' {a|     仪表盘}', // 注意a一定要{a|}不靠近无效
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
        type:'gauge',
        startAngle: 230,
        endAngle: -50,
        center: ['50%', '55%'],
        radius: '90%',
        min: 0,
        max: 220,
        splitNumber: 11, // 刻度间隔
        axisLine: {
          lineStyle: {
            width: 6,
            color: [ // 只能用小数点来控制颜色的百分比
              [0.10, '#7CFFB2'],
              [0.80, '#58D9F9'],
              [1, '#FF6E76']
            ],
            shadowBlur: 10,
            shadowColor: 'rgba(255,255,255,0.5)'
          }
        },
        axisLabel: {
          color: 'white',
          distance: 15,
          fontSize: 12,
          fontWeight: 'bold'
        },
        axisTick: { // 小刻度
          length: 12,
          lineStyle: {
            color: 'auto',
            width: 1,
            shadowBlur: 10,
            shadowColor: 'rgba(255,255,255,0.5)'
          }
        },
        splitLine: { // 大刻度
          length: 20,
          lineStyle: {
            color: 'rgba(255,255,255,1)',
            width: 2,
            shadowBlur: 10,
            shadowColor: 'rgba(255,255,255,0.5)'
          },
        },
        detail: { // 展示
          fontSize: 20,
          offsetCenter: [0, '40%'],
          valueAnimation: true,
          formatter: function (value) {
            return `km/h\n${value.toFixed(2)}` // 数值保留两位小数
          },
          color: 'rgba(255,255,255)'
        },
        data: [
          {
            name: '',
            value: 0,
          }
        ]
      }],
    }
    
    chart.setOption(option)
    const timer = setInterval(function () {
      chart.setOption({
        series: [
          {
            data: [
              {
                value: Math.random()*100 // 获取数据值
              }
            ]
          }
        ]
      });
    }, 2000);
    return () => {
      clearInterval(timer)
    }
  })
  

  return (
    <div ref={mychartRef} 
      className="border-[12px]" 
      style={{borderImage: `url(${imgBorder}) 100 round`}}>
    </div>
  )
})
export default VisualizationDashboard