import { memo, useRef, useEffect } from "react"
import 'echarts-gl'

/**
 * 金字塔
 * 记录问题：
 * symbol使用的是svg的路径，需要找到3d梯形的图案会更像
*/

interface IVSPictorialBar {
  width: number
  echarts: any
}

const imgBorder =  "/asset/image/statistic/bar-wrap.png"
let chart; // 用来判断echart是否初始化过

const VisualizationPictorialBar = memo<IVSPictorialBar>((props) => {
  const { width, echarts } = props
  const mychartRef = useRef(null)
  const data = [
    {name: '数据1', value: [1, 17, 0],},
    {name: '数据2', value: [1, 17, 10],},
    {name: '数据3', value: [1, 17, 17],},
    {name: '数据4', value: [1, 17, 25],},
    {name: '数据5', value: [1, 17, 32],}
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
        text: ' {a|     金字塔}', 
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
      grid3D: { // 调整组件跟容器的顶部、底部距离
        show: false,
        top: 'middle',
        left: 'center',
        light: {
          main: {
            color: 'blue',
            intensity: 2,
            shadow: true,
            shadowQuality: 'medium',
            beta: 45
          },
          ambient: {
            intensity: 0.3
          }
        },
        enable: true,
        axisTick: { // 刻度
          show: false
        },
        axisLabel: { // 坐标轴标签
          show: false,
        },
        splitLine: {  // 网格线
          show: false
        },
        splitArea: {
          show: false
        },
        viewControl:{
          rotateSensitivity: 0, // 设置为0 无法旋转
          projection: 'orthographic',
          orthographicSize: 180, //控制地图大小
          maxOrthographicSize: 180,
          minOrthographicSize: 180,
          autoRotate:false, // 是否开启自动旋转
          alpha:30,
          beta:10,
        },
      },
      xAxis3D: {  // x轴
        show: true, // 横纵坐标都为false，背景的线条消失
        type: 'value', // 类别轴
        data: ['A','B','C','D','E'],
      },// 不展示横坐标文本
      yAxis3D: { // y轴
        show: true,
        type: 'value',
        data: ['1', '2', '3', '4', '5'], 
      },
      zAxis3D: {
        show: true,
        type: 'value',
        max: 40
      },
      series: [
        {
          type: 'scatter3D',
          colordinateSystem: 'cartesian3D',
          grid3DIndex: 0,
          data: [data[0]], // 数据点坐标（x, y, z）
          symbol: 'path://d="M1022.165868 1.17248h2447.020998c65.425217 0 148.84728 30.806829 188.377472 70.769259l751.977403 760.779355c99.886427 101.06526 94.974624 190.106426-19.607917 190.106426H101.458204c-114.621837 0-119.53364-89.041166-19.647212-190.106426L833.82769 71.941739C873.318587 31.979309 956.779945 1.17248 1022.165868 1.17248z"',
          symbolSize:[300,40],
          blendMode: 'source-over',
          silent: true,
          itemStyle: {
            color: 'red', // 散点颜色
          },
          label: {
            show:true,
            distance: 8,
            position: 'left',
            formatter: '{b}',
          }
        },
        {
          type: 'scatter3D',
          colordinateSystem: 'cartesian3D',
          grid3DIndex: 0,
          data: [data[1]], // 数据点坐标（x, y, z）
          symbol: 'path://d="M1022.165868 1.17248h2447.020998c65.425217 0 148.84728 30.806829 188.377472 70.769259l751.977403 760.779355c99.886427 101.06526 94.974624 190.106426-19.607917 190.106426H101.458204c-114.621837 0-119.53364-89.041166-19.647212-190.106426L833.82769 71.941739C873.318587 31.979309 956.779945 1.17248 1022.165868 1.17248z"',
          symbolSize: [180,30],
          itemStyle: {
            color: 'pink', // 散点颜色
          },
          silent: true,
          label: {
            show:true,
            distance: 8,
            position: 'left',
            formatter: '{b}',
          }
        },
        {
          type: 'scatter3D',
          colordinateSystem: 'cartesian3D',
          grid3DIndex: 0,
          data: [data[2]], // 数据点坐标（x, y, z）
          symbol: 'path://d="M1022.165868 1.17248h2447.020998c65.425217 0 148.84728 30.806829 188.377472 70.769259l751.977403 760.779355c99.886427 101.06526 94.974624 190.106426-19.607917 190.106426H101.458204c-114.621837 0-119.53364-89.041166-19.647212-190.106426L833.82769 71.941739C873.318587 31.979309 956.779945 1.17248 1022.165868 1.17248z"',
          symbolSize: [110,30],
          itemStyle: {
            color: 'transparent', // 散点颜色
          },
          silent: true,
          label: {
            show:true,
            distance: 8,
            position: 'left',
            formatter: '{b}',
          }
        },
        {
          type: 'scatter3D',
          colordinateSystem: 'cartesian3D',
          grid3DIndex: 0,
          data: [data[3]], // 数据点坐标（x, y, z）
          symbol: 'path://d="M1022.165868 1.17248h2447.020998c65.425217 0 148.84728 30.806829 188.377472 70.769259l751.977403 760.779355c99.886427 101.06526 94.974624 190.106426-19.607917 190.106426H101.458204c-114.621837 0-119.53364-89.041166-19.647212-190.106426L833.82769 71.941739C873.318587 31.979309 956.779945 1.17248 1022.165868 1.17248z"',
          symbolSize: [70,30],
          itemStyle: {
            color: 'skyblue', // 散点颜色
          },
          silent: true,
          label: {
            show:true,
            distance: 8,
            position: 'left',
            formatter: '{b}',
          }
        },
        {
          type: 'scatter3D',
          colordinateSystem: 'cartesian3D',
          grid3DIndex: 0,
          data: [data[4]], // 数据点坐标（x, y, z）
          symbol: 'triangle',
          symbolSize: [40,20],
          itemStyle: {
            color: 'orange', // 散点颜色
          },
          silent: true,
          label: {
            show:true,
            distance: 8,
            position: 'left',
            formatter: '{b}',
          }
        },
      ],
    }
    
    chart.setOption(option)
  })
  

  return (<div ref={mychartRef} 
    className="border-[12px]" 
    style={{borderImage: `url(${imgBorder}) 100 round`}}>
  </div>)
})
export default VisualizationPictorialBar
