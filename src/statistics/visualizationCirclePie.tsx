import { memo, useRef, useEffect } from "react"

/***
 * 环形饼图
*/

interface IVSAnnular {
  width: number
  echarts: any
}

let chart; // 用来判断echart是否初始化过
const imgBorder = '/asset/image/statistic/bar-wrap.png'

const VisualizationCirclePie = memo<IVSAnnular>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)
  const data = [
    {value: 40, color: "green"},
    {value: 90, color: "pink"},
    {value: 50, color: "orange"},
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
        text: ' {a|     环形饼图}', // 注意a一定要{a|}不靠近无效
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
        type: 'pie',
        center: ['50%', '51%'],
        radius:[80,90],
        data: data,
        itemStyle: {
          color: (res) => {
            return {
            type: 'linear',
            x:0,
            y:0,
            x2:0,
            y2:1,
            colorStops: [{
              offset: 0, color: res.data.color // 0% 处的颜色
            }, {
                offset: 1, color: 'skyblue' // 100% 处的颜色
            }],
            global: false
          }},    
        },
        label: {
          show: false
        },
      }],
      backgroundColor:'transparent',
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
export default VisualizationCirclePie