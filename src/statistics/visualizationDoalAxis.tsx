import { memo, useRef, useEffect } from "react"

/**
 * 正负双轴柱状图
 * 记录问题：
 *  x和y只有一条线， 注意这个不是网格线，这个轴线
 *  xAxis和yAxis的axisLine设为true就行。
 *  splitLine： 网格线
 *  axisTick： 刻度线
 * 正负两个方向使用堆叠，还是bar类型
 * x轴文本展示不全
 *  设置axisLabel让interval:0, 如果不够就rotate一下
*/

interface IVSBoalAxis {
  width: number
  echarts: any
}

const imgBorder =  "/asset/image/statistic/bar-wrap.png"
let chart; // 用来判断echart是否初始化过

const VisualizationDoalAxis = memo<IVSBoalAxis>((props) => {
  const mychartRef = useRef(null)
  const { width,echarts } = props

  const monthList = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August','September','October','November','December']

  const data = [{
    value: 10,
    color: '#93B7D5',
    label:{backgroundColor:'#93B7D5'}
  },{
    value: 5,
    color: '#A6BE47',
    label:{backgroundColor:'#A6BE47'}
  },{
    value: 18,
    color: '#6D5698',
    label:{backgroundColor:'#6D5698'}
  },{
    value: 12,
    color: '#BCA483',
    label:{backgroundColor:'#BCA483'}
  },{
    value: 15,
    color: '#F6745F',
    label:{backgroundColor:'#F6745F'}
  },{
    value: 10,
    color: '#495E35',
    label:{backgroundColor:'#495E35'}
  },{
    value: 10,
    color: '#495E05',
    label:{backgroundColor:'#495E05'}
  },{
    value: 10,
    color: '#93B7D5',
    label:{backgroundColor:'#93B7D5'}
  },{
    value: 5,
    color: '#A6BE47',
    label:{backgroundColor:'#A6BE47'}
  },{
    value: 18,
    color: '#6D5698',
    label:{backgroundColor:'#6D5698'}
  },{
    value: 12,
    color: '#BCA483',
    label:{backgroundColor:'#BCA483'}
  },{
    value: 15,
    color: '#F6745F',
    label:{backgroundColor:'#F6745F'}
  }]
  const data2 = [{
    value: -10,
    color: '#93B7D5',
    label:{backgroundColor: '#93B7D5'}
  },{
    value: -5,
    color: '#A6BE47',
    label:{backgroundColor: '#A6BE47'}
  },{
    value: -18,
    color: '#6D5698',
    label:{backgroundColor: '#6D5698'}
  },{
    value: -12,
    color: '#BCA483',
    label:{backgroundColor: '#BCA483'}
  },{
    value: -15,
    color: '#F6745F',
    label:{backgroundColor: '#F6745F'}
  },{
    value: -10,
    color: '#495E35',
    label:{backgroundColor: '#495E35'}
  },{
    value: -10,
    color: '#495E05',
    label:{backgroundColor: '#495E05'}
  },{
    value: -10,
    color: '#93B7D5',
    label:{backgroundColor: '#93B7D5'}
  },{
    value: -5,
    color: '#A6BE47',
    label:{backgroundColor: '#A6BE47'}
  },{
    value: -18,
    color: '#6D5698',
    label:{backgroundColor: '#6D5698'}
  },{
    value: -12,
    color: '#BCA483',
    label:{backgroundColor: '#BCA483'}
  },{
    value: -15,
    color: '#F6745F',
    label:{backgroundColor: '#F6745F'}
  }]
  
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
        text: ' {a|     正负双轴柱状图}', // 注意a一定要{a|}不靠近无效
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
      xAxis: {  // x轴
        show: true, // 横纵坐标都为false，背景的线条消失
        data: monthList,
        type: 'category',
        axisLine: {
          show: true // 是否展示轴轴线-竖线， type：'value'时默认不显示
        },
        axisTick: {
          show: false, // 是否显示刻度， type：'value'时默认不显示
        },
        axisLabel: {  // 刻度的间隔
          interval:0,  
          rotate:40  
        }  
      },
      yAxis: { // y轴
        show: true,
        type: 'value',
        axisLine: {
          show: true // 是否展示轴轴线-竖线， type：'value'时默认不显示
        },
        axisTick: {
          show: false // 是否显示刻度， type：'value'时默认不显示
        },
        splitLine: {
          show: false, // grid区域的分隔线
        }
      },
      grid: { // 调整组件跟容器的顶部、底部距离
        show: true,
        top: 40,
        bottom: 60,
        left:5,
        right:5,
        borderWidth:0,
      },
      series: [
        {
          data: data,
          type: 'bar',
          stack: 'samestack', // 数据堆叠
          stackStrategy: 'samesign',
          label: {
            show: true,
            position: 'top',
            distance: -3, // 标签距离柱体顶部的位置
            borderRadius: 100,
            width: 10,  // 文本框的宽高，内边距
            height: 10,
            backgroundColor: 'inherit', // 文本的背景颜色
            color: 'transparent',
            formatter: ''
          },
          itemStyle: {
            color: (res) => { // 组件每个柱体和label的颜色，因为不是常规的颜色，导致label里的字体颜色不能映射
              const _color = {
                type: 'linear',
                x: 0,
                y: 1,
                x2: 0,
                y2:0,
                colorStops: [{
                    offset: 0,
                    color: 'transparent' // 0% 处的颜色
                  },{
                    offset: 1,
                    color: `${res.data.color}` // 100% 处的颜色
                  }
                ],
                global: false,
              }
              return _color
            },
          },
          barWidth: 5, //柱条宽度
        },
        {
          data: data2,
          type: 'bar',
          stack: 'samestack', // 这个值要跟堆叠的值一样
          label: {
            show: true,
            position: 'bottom',
            distance: -3, // 标签距离柱体顶部的位置
            borderRadius: 100,
            width: 10,  // 文本框的宽高，内边距
            height: 10,
            backgroundColor: 'inherit', // 文本的背景颜色
            formatter: ''
          },
          itemStyle: {
            color: (res) => { // 组件每个柱体和label的颜色，因为不是常规的颜色，导致label里的字体颜色不能映射
              const _color = {
                type: 'linear',
                x: 0,
                y: 1,
                x2: 0,
                y2: 0,
                colorStops: [{
                    offset: 1,
                    color: 'transparent' // 0% 处的颜色
                  },{
                    offset: 0,
                    color: `${res.data.color}` // 100% 处的颜色
                  }
                ],
                global: false,
              }
              return _color
            },
          },
        }
      ],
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
export default VisualizationDoalAxis