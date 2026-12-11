import { memo, useRef, useEffect } from "react"

/**
 * 记录问题：在不同属性下的formatter指向的数据是哪一个还需观察
 */

interface IBar {
  echarts: any
}

var chart; // 用来判断echart是否初始化过
const EchartBar = memo((props: IBar) => {
  // 获取dom
  // echarts.init 的参数：https://echarts.apache.org/zh/api.html#echarts
  // legend 的data要和series的数据对上，然后当设置为scroll时，只要超出宽度会自动生成标签翻页
  // yAxis 和xAxis 分别作为坐标轴中x和y轴的刻度标签名
  const { echarts } = props
  const mychartRef = useRef(null)
  // 事件戳数组
  // const timestamp = [{value: 1691129840},{value: 1691683562},{value: 1692353789},{value: 1687641602},{value: 1695346368},{value: 1692104622},{value: 1687293037},{value: 1687285439},{value: 1698561256},{value: 1692591927},{value: 1687543586}]
  const weekList = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  useEffect(() => {
    if(chart !== null && chart !== '' && chart !== undefined) {
      chart.dispose() // 有就销毁在重新初始化
    }
    chart = echarts.init(mychartRef.current as unknown as HTMLDivElement, undefined, {
      width: 500,
      height: 400
    })
    const option = {

      title: {
        text: '主标题文本',
        textStyle: {
          color: '#666',
          fontStyle: 'oblique',
          fontWeight: 'lighter',
          fontSize: '16px',
        }
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: { // 十字标指示器
          type: 'cross',
        }

      },
      legend: {
        type: 'scroll',
        orient: 'horizontal',
        right: 10,
        top: 20,
        bottom: 20,
        data: ['销量', 'a', 'b', 'c', 'd', 'f', 'l', 'k', 'm'],
        animation: true
      },
      xAxis: {
        data: weekList
      },
      yAxis: {},
      series: [
        {
          name: '销量',
          type: 'bar',
          data: [5, 20, 36, 10, 10, 30]
        },
        {
          name: 'a',
          type: 'bar',
          data: [5, 45, 36, 10, 10, 20]
        },
        {
          name: 'b',
          type: 'bar',
          data: [5, 20, 36, 10, 62, 20]
        },
        {
          name: 'c',
          type: 'bar',
          data: [5, 20, 36, 10, 43, 20]
        },
        {
          name: 'd',
          type: 'bar',
          data: [5, 20, 36, 10, 10, 20]
        },
        {
          name: 'f',
          type: 'bar',
          data: [5, 20, 36, 10, 10, 20]
        },
        {
          name: 'l',
          type: 'bar',
          data: [5, 20, 36, 10, 10, 20]
        },
        {
          name: 'k',
          type: 'bar',
          data: [5, 20, 36, 30, 10, 20]
        },
        {
          name: 'm',
          type: 'bar',
          data: [10, 20, 36, 10, 10, 20]
        }
      ]
    }
    chart.setOption(option);
  })


  return (
    <div ref={mychartRef}></div>
  )
})
export default EchartBar