import { memo, useRef, useEffect } from "react"

/***
 * 环形气泡图
 * 记录问题
 *  隐藏一组graphic
 *    使用ignore，适用于动态控制
 *  series的label和lableLine会绘制后会指向圆点，无法实现指引线垂直边框
 *    使用graphic绘制一组一组的指引线+label
 *  让legend的图例颜色与item的颜色一样，在数据中设置itemStyle的颜色，只能修改数据，因为option中只能传静态的string
 *  数据的展示
 *    series的子数组代表一个name=一个图例，所以series遍历生成会减少很多代码量
 *  关于背景颜色backgroundStyle，由于showBackground开启后满屏都会渲染应用背景颜色，配置angleAxis的角度也发阻止它满容器渲染
 *    解决： 基于当前角度180度，可以给背景颜色添加线性渐变，设置一个透明来让颜色只呈现在180度范围内
 */

interface IVSAnnular {
  width: number
  echarts: any
}

let chart; // 用来判断echart是否初始化过
const imgBorder = '/asset/image/statistic/bar-wrap.png'
const VisualizationAnnular = memo<IVSAnnular>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)

  const data = [
    {value: 60, color: "#FF9933",name: '2017年', itemStyle:{color: '#FF9933'}},
    {value: 20, color: "#DDCC00",name: '2018年', itemStyle:{color: "#DDCC00"}},
    {value: 30, color: "#FFFF33",name: '2019年', itemStyle:{color: "#FFFF33"}},
    {value: 40, color: "#0099FF",name: '2020年', itemStyle:{color: "#0099FF"}},
    {value: 50, color: "#9933FF",name: '2021年', itemStyle:{color: "#9933FF"}},
    {value: 60, color: "#FF0099",name: '2022年', itemStyle:{color: "#FF0099"}},
    {value: 70, color: "#FF3399",name: '2023年', itemStyle:{color: "#FF3399"}},
    {value: 150, color: "#3300FF",name: '2024年', itemStyle:{color: "#3300FF"}}
  ] 

  const seriesList = []

  data.forEach(item => {
      seriesList.push({
      type: 'bar',
      polarIndex:0,
      coordinateSystem: 'polar',
      name: item.name,
      data: [item],
      showBackground: true,
      backgroundStyle: {
        color: {
          type: 'linear',
          x:0,
          y:0,
          x2:0,
          y2:1,
          colorStops: [{
            offset: 0, color: 'transparent'
          },{
            offset: 1, color: item.color,
          }],
          global: false,
        },
        opacity: 0.1
      },
      itemStyle: {
        color: (res) => res.data.color,           
      },
      barWidth: 10,
      z: 10,
      barMinAngle: 30,
    })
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
        text: ' {a|     环形气泡图}', // 注意a一定要{a|}不靠近无效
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
        startAngle: -180, // 起始角度
        endAngle: 0,  // 结束角度
        clockwise: false, // 逆时针
        max: 180,
        margin: 100,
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
          interval: 1,
        },
        axisLabel: {
          show: false
        },
        splitLine: {
          show: false
        },
        axisLine: { // 是否显示坐标轴轴线
          show: true,
        },
      },
      polar: {
        center: ['40%', '60%'],
      },
      series: [],
      graphic: [
        { // 辅助制定一根线
        type: 'group',
        rotation: Math.PI/2,
        bounding: 'raw',
        right: 110,
        bottom: 110,
        z: 50,
        children: [
          {
            type: 'rect',
            x: 8,
            y: -220,
            z: 50,
            shape: {
              width: 5,
              height: 240
            },
            style: {
              fill: 'skyblue',
              stroke: '',
              text:''
            }
          }
        ]
      },{
        type: 'group',
        ignore: false,
        children: [{
          type: 'line',
          z: 60,
          shape: {
            x1:  140,  // 起点横坐标
            y1:  195,  // 起点纵坐标
            x2:  140,  // 起点横坐标, 垂直线，所以 x2 与 x1 相同
            y2:  165,  // 终点纵坐标, 需要计算，通常比 y1 小一个固定值以表示垂直向上的长度
          },
          style: {
            stroke: '#fff', // 线条颜色
            lineWidth: 2, // 线条宽度
            lineDash: 'dotted'
          }
        }, {
          type: 'circle', 
          shape: {
            cx:  140,  // 起点横坐标
            cy:  150,  // 起点纵坐标
            r: 15
          },
          style: {
            fill: '#fff',
            opacity: 0.5
          }
        },{
          type: 'text', 
          z:70,
          style: {
            x: 133,
            y: 145,
            fill: '#fff',
            text: '46',
            font: 'bold 12px sans-serif'
          }
        }]
      },{
        type: 'group',
        ignore: false,
        children: [{
          type: 'line',
          z: 60,
          shape: {
            x1:  115,  // 起点横坐标
            y1:  190,  // 起点纵坐标
            x2:  115,  // 起点横坐标, 垂直线，所以 x2 与 x1 相同
            y2:  130,  // 终点纵坐标, 需要计算，通常比 y1 小一个固定值以表示垂直向上的长度
          },
          style: {
            stroke: '#fff', // 线条颜色
            lineWidth: 2, // 线条宽度
            lineDash: 'dotted'
          }
        }, {
          type: 'circle', 
          shape: {
            cx:  115,  // 起点横坐标
            cy:  120,  // 起点纵坐标
            r: 15
          },
          style: {
            fill: '#fff',
            opacity: 0.5
          }
        },{
          type: 'text', 
          z:70,
          style: {
            x: 108,
            y: 115,
            fill: '#fff',
            text: '46',
            font: 'bold 12px sans-serif'
          }
        }]
      },{
        type: 'group',
        ignore: false,
        children: [{
          type: 'line',
          z: 60,
          shape: {
            x1:  160,  // 起点横坐标
            y1:  215,  // 起点纵坐标
            x2:  160,  // 起点横坐标, 垂直线，所以 x2 与 x1 相同
            y2:  115,  // 终点纵坐标, 需要计算，通常比 y1 小一个固定值以表示垂直向上的长度
          },
          style: {
            stroke: '#fff', // 线条颜色
            lineWidth: 2, // 线条宽度
            lineDash: 'dotted'
          }
        }, {
          type: 'circle', 
          shape: {
            cx:  160,  // 起点横坐标
            cy:  100,  // 起点纵坐标
            r: 15
          },
          style: {
            fill: '#fff',
            opacity: 0.5
          }
        },{
          type: 'text', 
          z:70,
          style: {
            x: 160,
            y: 100,
            fill: '#fff',
            text: '46',
            font: 'bold 12px sans-serif',
             textAlign: 'center',
            textVerticalAlign: 'center'
          }
        }]
      },{
        type: 'group',
        ignore: false,
        children: [{
          type: 'line',
          z: 60,
          shape: {
            x1:  180,  // 起点横坐标
            y1:  220,  // 起点纵坐标
            x2:  180,  // 起点横坐标, 垂直线，所以 x2 与 x1 相同
            y2:  145,  // 终点纵坐标, 需要计算，通常比 y1 小一个固定值以表示垂直向上的长度
          },
          style: {
            stroke: '#fff', // 线条颜色
            lineWidth: 2, // 线条宽度
            lineDash: 'dotted'
          }
        }, {
          type: 'circle', 
          shape: {
            cx:  180,  // 起点横坐标
            cy:  130,  // 起点纵坐标
            r: 15
          },
          style: {
            fill: '#fff',
            opacity: 0.5
          }
        },{
          type: 'text', 
          z:70,
          style: {
            x: 180,
            y: 130,
            fill: '#fff',
            text: '46',
            font: 'bold 12px sans-serif',
             textAlign: 'center',
            textVerticalAlign: 'center'
          }
        }]
      },{
        type: 'group',
        ignore: false,
        children: [{
          type: 'line',
          z: 60,
          shape: {
            x1:  95,  // 起点横坐标
            y1:  225,  // 起点纵坐标
            x2:  95,  // 起点横坐标, 垂直线，所以 x2 与 x1 相同
            y2:  95,  // 终点纵坐标, 需要计算，通常比 y1 小一个固定值以表示垂直向上的长度
          },
          style: {
            stroke: '#fff', // 线条颜色
            lineWidth: 2, // 线条宽度
            lineDash: 'dotted'
          }
        }, {
          type: 'circle', 
          shape: {
            cx:  95,  // 起点横坐标
            cy:  80,  // 起点纵坐标
            r: 15
          },
          style: {
            fill: '#fff',
            opacity: 0.5
          }
        },{
          type: 'text', 
          z:70,
          style: {
            x: 95,
            y: 80,
            fill: '#fff',
            text: '46',
            font: 'bold 12px sans-serif',
             textAlign: 'center',
            textVerticalAlign: 'center'
          }
        }]
      },{
        type: 'group',
        ignore: false,
        children: [{
          type: 'line',
          z: 60,
          shape: {
            x1:  75,  // 起点横坐标
            y1:  230,  // 起点纵坐标
            x2:  75,  // 起点横坐标, 垂直线，所以 x2 与 x1 相同
            y2:  155,  // 终点纵坐标, 需要计算，通常比 y1 小一个固定值以表示垂直向上的长度
          },
          style: {
            stroke: '#fff', // 线条颜色
            lineWidth: 2, // 线条宽度
            lineDash: 'dotted'
          }
        }, {
          type: 'circle', 
          shape: {
            cx:  75,  // 起点横坐标
            cy:  140,  // 起点纵坐标
            r: 15
          },
          style: {
            fill: '#fff',
            opacity: 0.5
          }
        },{
          type: 'text', 
          z:70,
          style: {
            x: 75,
            y: 140,
            fill: '#fff',
            text: '46',
            font: 'bold 12px sans-serif',
             textAlign: 'center',
            textVerticalAlign: 'center'
          }
        }]
      },{
        type: 'group',
        ignore: false,
        children: [{
          type: 'line',
          z: 60,
          shape: {
            x1:  205,  // 起点横坐标
            y1:  250,  // 起点纵坐标
            x2:  205,  // 起点横坐标, 垂直线，所以 x2 与 x1 相同
            y2:  110,  // 终点纵坐标, 需要计算，通常比 y1 小一个固定值以表示垂直向上的长度
          },
          style: {
            stroke: '#fff', // 线条颜色
            lineWidth: 2, // 线条宽度
            lineDash: 'dotted'
          }
        }, {
          type: 'circle', 
          shape: {
            cx:  205,  // 起点横坐标
            cy:  90,  // 起点纵坐标
            r: 15
          },
          textContent: "222",
          style: {
            fill: '#fff',
            opacity: 0.5
          }
        },{
          type: 'text', 
          z:70,
          style: {
            x: 205,
            y: 90,
            fill: '#fff',
            text: '46',
            font: 'bold 12px sans-serif',
             textAlign: 'center',
            textVerticalAlign: 'center'
          }
        }]
      },{
        type: 'group',
        ignore: false,
        bounding: 'raw',
        children: [{
          type: 'line',
          z: 60,
          shape: {
            x1:  225,  // 起点横坐标
            y1:  245,  // 起点纵坐标
            x2:  225,  // 起点横坐标, 垂直线，所以 x2 与 x1 相同
            y2:  135,  // 终点纵坐标, 需要计算，通常比 y1 小一个固定值以表示垂直向上的长度
          },
          style: {
            stroke: '#fff', // 线条颜色
            lineWidth: 2, // 线条宽度
            lineDash: 'dotted'
          }
        }, {
          type: 'circle', 
          z:70,
          shape: {
            cx:  225,  // 起点横坐标
            cy:  120,  // 起点纵坐标
            r: 15
          },
          style: {
            fill: '',
            stroke: '',
            opacity: 0.5
          }
        },{
          type: 'text', 
          z:70,
          style: {
            x: 225,
            y: 120,
            fill: '#fff',
            text: '46',
            font: 'bold 12px sans-serif',
            textAlign: 'center',
            textVerticalAlign: 'center'
          }
        }]
      }],
      legend: {
        show: true,
        selectedMode: true,
        inactiveColor: '#ccc',
        type: 'plain',
        right: 0,
        bottom: 50,
        orient: 'vertical',
        data,
      }
    }

    option.series= seriesList 
    // 处理graphic的数据
    data.forEach((item,index) => {
      option.graphic[index+1].children[0].style.stroke = item.color
      option.graphic[index+1].children[1].style.fill = item.color
      option.graphic[index+1].children[1].style.stroke = item.color
      option.graphic[index+1].children[2].style.text = item.value + ''
    })
    chart.setOption(option)

    // 取消展示图例时，把对应的graphic也隐藏
    chart.on('legendselectchanged', (params: any) => {
      const currentIndex = data.findIndex(item => item.name === params.name) // 获取索引
      const isChange = params.selected[params.name] // 获取当前是选择true还是取消图例
      option.graphic[currentIndex+1].ignore= !isChange
      chart.setOption(option)
    })
  })
  

  return (
    <div ref={mychartRef} 
      className="border-[12px]" 
      style={{borderImage: `url(${imgBorder}) 100 round`}}>
    </div>
  )
})
export default VisualizationAnnular