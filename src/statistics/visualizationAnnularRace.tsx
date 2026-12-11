import { memo, useRef, useEffect } from "react"

/***
 * 环形跑道图
 */

interface IVSAnnular {
  width: number
  echarts: any
}

let chart; // 用来判断echart是否初始化过
const imgBorder = '/asset/image/statistic/bar-wrap.png'

const VisualizationAnnularRace = memo<IVSAnnular>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)
  const legendList = [
    {name:'',textStyle: {color: ''}, itemStyle: {color: ''}},
    {name:'',textStyle: {color: ''}, itemStyle: {color: ''}},
    {name:'',textStyle: {color: ''}, itemStyle: {color: ''}},
 ]
  const data = [
    {value: 725, title: '联盟链', color: "#9933FF"},
    {value: 460, title: '私有链', color: "#0099FF"},
    {value: 382, title: '公有链', color: "#FF9933"}
  ]
  const seriesList = []
  data.forEach((item,index) => {
    legendList[index].name = `${item.title}: ${item.value} (${(item.value/1000)*100}%)`
    legendList[index].textStyle.color = item.color
    legendList[index].itemStyle.color = item.color
    seriesList.push({
      type: 'bar',
      polarIndex:0,
      data: [item],
      name: legendList[index].name,
      coordinateSystem: 'polar',
      showBackground: true,
      backgroundStyle: "transparent",
      itemStyle: {
        borderWidth: [5,5,0,0],
        color: (res) => res.data.color,           
      },
      barGap: '110%', // bar相隔的距离
      barWidth: 10,
    })
  })
  legendList.reverse()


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
        text: ' {a|     环形跑道图}', // 注意a一定要{a|}不靠近无效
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
      grid: { // 调整组件跟容器的顶部、底部距离
        show: true,
        top: 80,
        bottom: 20,
        left:5,
        right:5,
        borderWidth:0,
      },
      angleAxis: {
        startAngle: 90, // 起始角度
        endAngle: 450,  // 结束角度
        max: 1000,
        type: 'value',
        axisLine: { // 是否显示坐标轴轴线
          show: false,
        },
        splitLine: { 
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          show: false
        },
      },
      radiusAxis: {
        type: 'category',
        interval:5,
        axisTick: {
          show: false
        },
        axisLabel: {
          show: false
        },
        splitLine: {
          show: false
        },
        axisLine: { // 是否显示坐标轴轴线
          show: false
        },
      },
      polar: {
        center: ['45%', '50%'],
        radius:['30%','80%'],
      },
      series: [],
      legend: {
        show: true,
        selectedMode: true,
        type: 'plain',
        right: 40,
        top: 30,
        orient: 'vertical',
        data: legendList,
        icon: 'pin',
        itemGap: 1,
        itemStyle: {
          itemWidth: 10,
          itemHeight: 10,
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 6,
        },
        textStyle: {
          fontSize: 14
        },
      }
    }
    option.series = seriesList
    chart.setOption(option)
  })
  

  return (
    <div ref={mychartRef} 
      className="border-[12px]" 
      style={{borderImage: `url(${imgBorder}) 100 round`}}>
    </div>
  )
})
export default VisualizationAnnularRace