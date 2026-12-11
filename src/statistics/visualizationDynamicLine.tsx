import { memo, useRef, useEffect } from "react"


/***
 * 动态折线图
 *  bug：一开始数据是空的,考虑到如果提前渲染一部分数据，存储太大，先不管了
*/

interface IVSLine {
  width: number
  echarts: any
}
const imgBorder =  "/asset/image/statistic/bar-wrap.png"
let chart; // 用来判断echart是否初始化过

const VisualizationDynamicLine = memo<IVSLine>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)
  const time = new Date('2025-5-2')

  const monthList: string[] = ['2025-01-01','2025-02-01','2025-03-01','2025-04-01','2025-05-01']
  const data: number[] = [1000,200,500,600,1100]

  
  // 效果，每天更新一点点，并且向monthList添加每天的数据
  const updateCurrentTip = () => {
    data.push(Math.floor(Math.random()*100))
    time.setDate(time.getDate() + 1)
    const timeStr = time.toISOString().split('T')[0]
    const date = new Date(timeStr).getDate()
    if(date === 1) {
      monthList.push(timeStr)
    }
  }
  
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
        text: ' {a|     动态折线图}', // 注意a一定要{a|}不靠近无效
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
      tooltip: {
        trigger: 'axis',
        showDelay: 0, // 显示延迟，添加显示延迟可以避免频繁切换，单位ms
        axisPointer: {
          type: 'cross',
          shadowStyle: {
            color: 'rgba(74, 211, 164, 0.15)',
            width: '1'
          }
        }
      },
      xAxis: {  // x轴
        show: true, // 横纵坐标都为false，背景的线条消失
        type: 'category',
        name: '年-月-日',
        data: monthList,
        axisTick: {
          show: false // 是否显示刻度， type：'value'时默认不显示
        },
        axisLabel: {  // 刻度的间隔
          interval:(index:number,value: string) => {// 这里每当月日为1-1和7-1时才展示
            // const month = new Date(value).getMonth()+1 // 先不做月
            if(monthList.length > 6) monthList.shift()
              return true
          },  
        },
        boundaryGap: false,
      },
      yAxis: { // y轴
        show: true,
        type: 'value',
        name: '比特币（美元）',
        splitLine: {
					show: false,
				},
				axisLine: {
					show: true,
				},
      },
      grid: {
				top: '20%',
				bottom: '10%',
				right: '16%',
			},
      series: [
        {
          data,
          type: 'line',
          showSymbol: false, // 这个为false + 高亮时展示提示框，当高亮这一个这一个就展示标志
          symbol: 'emptyCircle'
        },
      ],
    }
    
    chart.setOption(option)
    const timer = setInterval(function() {
      updateCurrentTip()
      chart.setOption(option)
    }, 200);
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
export default VisualizationDynamicLine