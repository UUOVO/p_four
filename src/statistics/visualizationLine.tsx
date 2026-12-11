import { memo, useRef, useEffect } from "react"

/***
 * 滚动平滑折线图
 * 关于线上的点
 *    showSymbol: false, // 这个为false，只有高亮时才会展示
 *    symbol: 'emptyCircle' 点的展示形状
 * tooltip也要开启，然后使用dispatchAction让它循环高亮
*/

interface IVSLine {
  width: number
  echarts: any
}

const imgBorder =  "/asset/image/statistic/bar-wrap.png"
let chart; // 用来判断echart是否初始化过

const VisualizationLine = memo<IVSLine>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)
  const currentIndex = useRef<number>(-1)

  const monthList = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August','September','October','November','December']
  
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
        text: ' {a|     平滑折线图}', // 注意a一定要{a|}不靠近无效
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
          type: 'shadow',
          shadowStyle: {
            color: 'rgba(74, 211, 164, 0.15)',
            width: '1'
          }
        }
      },
      xAxis: {  // x轴
        show: true, // 横纵坐标都为false，背景的线条消失
        type: 'category',
        data: monthList,
        axisTick: {
          show: false // 是否显示刻度， type：'value'时默认不显示
        },
        axisLabel: {  // 刻度的间隔
          interval:0,  
          rotate:40  
        },
      },// 不展示横坐标文本
      yAxis: { // y轴
        show: true,
        type: 'value',
        // max: 100, // 直接给data一个number[],会自动给，非number[],手动添加max
      },
      grid: { // 调整组件跟容器的顶部、底部距离
        show: true,
        top: 80,
        bottom: 20,
        left:5,
        right:5,
        borderWidth:0,
      },
      series: [
        {
          data: [80, 50, 89, 12, 45, 70, 95,30,45,56,85,76],
          type: 'line',
          smooth: true,
          showSymbol: false, // 这个为false + 高亮时展示提示框，当高亮这一个这一个就展示标志
          symbol: 'emptyCircle'
        },
      ],
    }
    
    chart.setOption(option)

    // 动态展示提示框
    const updateCurrentTip = () => {
      const len = option.series[0].data.length

      chart.dispatchAction({ // 取消之前的高亮
        type: 'downplay',
        seriesIndex: 0,
        dataIndex: currentIndex.current
      })
      
      currentIndex.current = (currentIndex.current +1) % len
      chart.dispatchAction({ // 高亮当前
        type: 'hightlight',
        seriesIndex:0,
        dataIndex: currentIndex.current
      })

      // 高亮时展示提示框
      chart.dispatchAction({
        type: 'showTip',
        seriesIndex:0,
        dataIndex: currentIndex.current
      })
    }


    const timer = setInterval(function() {
      updateCurrentTip()
    }, 3000);
    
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
export default VisualizationLine