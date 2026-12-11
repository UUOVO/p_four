import { memo, useRef, useEffect } from "react"

/***
 * 彩虹轨道
 * 记录问题
 *   用legend做label，会按顺序排列，所以按照图，给数组倒序后在传进去
 */

interface IVSAnnular {
  width: number
  echarts: any
}

let chart; // 用来判断echart是否初始化过
const imgBorder = '/asset/image/statistic/bar-wrap.png'
const VisualizationAnnularRainbow = memo<IVSAnnular>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)
  const monthList = [
    {name: '食品类', textStyle:{color: "#FF0099"}},
    {name: '工业类', textStyle:{color: "#9933FF"}},
    {name: '医疗类', textStyle:{color: "#0099FF"}},
    {name: '政务类', textStyle:{color: "#FFFF33"}}, 
    {name: '金融类', textStyle:{color: '#FF9933'}},
  ]
  const data = [
    {value: 60, color: "#FF9933",name: '金融类', textStyle:{color: '#FF9933'}},
    {value: 50, color: "#FFFF33",name: '政务类', textStyle:{color: "#FFFF33"}},
    {value: 60, color: "#0099FF",name: '医疗类', textStyle:{color: "#0099FF"}},
    {value: 70, color: "#9933FF",name: '工业类', textStyle:{color: "#9933FF"}},
    {value: 150, color: "#FF0099",name: '食品类', textStyle:{color: "#FF0099"}}
  ] 

  const seriesList = []

  data.forEach((item,index) => {
      seriesList.push({
      type: 'bar',
      polarIndex:0,
      coordinateSystem: 'polar',
      name: `${(item.value/200)*100}% ${item.name}`,
      data: [item],
      showBackground: false,
      itemStyle: {
        color: (res) => res.data.color,           
      },
      barWidth: 10,
      barGap: '80%', // bar相隔的距离
      z: 10,
      barMinAngle: 30,
    })
    monthList[index].name = `${(item.value/200)*100}% ${item.name}`
  })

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
        text: ' {a|     彩虹轨道}', // 注意a一定要{a|}不靠近无效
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
      angleAxis: { // 配置角度轴
        startAngle: -270, // 起始角度
        endAngle: 0,  // 结束角度
        clockwise: false, // 逆时针
        type: 'value',
        label: {
          show: false,
        },
        axisLine: { // 是否显示坐标轴轴线
          show: false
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
      radiusAxis: { // 配置半径轴
        type: 'category',
        axisTick: {
          show: false,
        },
        axisLabel: {
          show: false
        },
        splitLine: {
          show: false
        },
        axisLine: { // 是否显示坐标轴轴线
          show: false,
        },
      },
      polar: {
        center: ['50%', '50%'],
      },
      series: [{
        type: 'graph',
        layout: 'none', // 不采取任何布局
        symbolSize: 50, // 节点标记的大小，就是那个圆的大小
        roam: false, // 关闭鼠标缩放和平移漫游， 可以移动
        label: {
          show: true,
          align: 'center',
          verticalAlign: 'middle',
          width: 40,
          height:50,
          overflow: 'breakAll'
        },
        itemStyle: {
          color: 'rgba(50,60,90,0.8)',
          borderWidth: 1,
          borderColor: 'rgba(30,60,255,0.8)'
        },
        edgeSymbol: ['circle', 'arrow'], // 线段的两端样式
        edgeSymbolSize: [4, 10],
        edgeLabel: {
          fontSize: 16
        },
        data,
        }],
      legend: {
        show: true,
        selectedMode: false,
        type: 'plain',
        right: 100,
        top: 40,
        orient: 'vertical',
        data: monthList,
        itemGap: 5,
        itemStyle: {
          color: 'transparent'
        },
        textStyle: {
          fontSize: 10
        },
      },
    }

    option.series= [...seriesList, ...option.series] 
    chart.setOption(option)
  })
  

  return (
    <div ref={mychartRef} 
      className="border-[12px]" 
      style={{borderImage: `url(${imgBorder}) 100 round`}}>
    </div>
  )
})
export default VisualizationAnnularRainbow