import { memo, useRef, useEffect } from "react"

/***
 * 扫描半径图
 * 记录问题
 *  使用极坐标+角度轴+半径轴的时候，series使用type：'pie'，图形错位
 *    解决： 把polarIndex去掉
 *  series使用pie的原因，为什么不使用bar
 *    原因： bar不能让每个扇形图贴在一起
 *  labelLine的位置和label的位置设置？
 *    解决：使用graphic来添加线和标签
 *    调整好自定义线条文本的位置，并赋予颜色
 *  角度轴为虚线，半径轴的网格为实线的问题
 *    设置半径轴之后会发现，它的网格线是到角度轴，与角度轴重叠，
 *    当两者同时存在，且需要角度轴为虚线，要根据背景色，设置角度轴为虚线，颜色与背景色相同即可
 *    当然，也可以考虑使用graphic来实现这个弧度
 *  由于标签线和标签时根据自己手动调整的，若想要应用，变量是数组data，但是该数组长度只能为5
 * 
*/

interface IVSAnnular {
  width: number
  echarts: any
}

const imgBorder =  "/asset/image/statistic/bar-wrap.png"
let chart; // 用来判断echart是否初始化过
const VisualizationSacnRadix = memo<IVSAnnular>((props) => {
  const { width,echarts } = props 
  const mychartRef = useRef(null)
  const data = [
    {value: 60, color: "#FF9933"},
    {value: 20, color: "#DDCC00"},
    {value: 30, color: "#FFFF33"},
    {value: 40, color: "#0099FF"},
    {value: 50, color: "#9933FF"},
  ] 

  // x1：线1(x1,x2),线2(x1)，x2: 线2(x2)圆(cx)，x3：文本的x， y1: 线1(y1)，y2: 线1(y2)线2(y1,y2)圆(cy)，y3: 文本的y
  const graphicList = [
   {x1: 127,x2:90,x3:75,y1: 150, y2:210,y3:220},
   {x1: 151,x2:135,x3:120,y1: 150, y2:235,y3:245},
   {x1: 175,x2:170,x3:160,y1: 150, y2:250,y3:260},
   {x1: 199,x2:215,x3:215,y1: 150, y2:235,y3:245},
   {x1: 223,x2:260,x3:260,y1: 150, y2:210,y3:220},
  ]

  const sum = data.reduce((acc,cur)=> acc + cur.value,0)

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
        text: ' {a|     扫描半径图}', // 注意a一定要{a|}不靠近无效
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
        startAngle: 0, // 起始角度
        endAngle: 180,  // 结束角度
        clockwise: false, // 逆时针
        type: 'category',
        axisLine: { // 是否显示坐标轴轴线
          show: true,
          lineStyle: {
            color: 'black', // 因为splitLine开启后会和坐标轴重叠，然后让坐标轴颜色与背景颜色一致，反向获取虚线
            width: 3,
            type: "dashed",
            dashOffset: 5
          }
        },
        axisLabel: {
          show: false,
        }
      },
      radiusAxis: { // 配置半径轴
        type: 'category',
        data: data,
        splitLine: {
          show: true,
          lineStyle: {
            color: 'skyblue', // 因为splitLine开启后会和坐标轴重叠，然后让坐标轴颜色与背景颜色一致，反向获取虚线
            width: 1,
            type: "solid",
            dashOffset: 5
          }
        },
        axisLine: { // 是否显示坐标轴轴线
          show: false,
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          show: false,
        }
      },
      polar: {},
      series: [{
        type: 'pie',
        startAngle: 180,
        endAngle: 360,
        roseType: 'radius', // 南丁格尔玫瑰样式
        center: ['50%', '50%'],
        data: data,
        itemStyle: {
          color: (res) => res.data.color,    
          opacity: 0.8       
        },
        label: {
          show: false
        }
      }],
      graphic: [],
    }

    // 处理graphic的数据
    graphicList.forEach((item,index) => {
      const _graphic = {
        type: 'group',
        ignore: false,
        z: 60,
        children: [{
          type: 'line',
          shape: {
            x1:  item.x1,  // 起点横坐标
            y1:  item.y1,  // 起点纵坐标
            x2:  item.x1,  // 起点横坐标, 垂直线，所以 x2 与 x1 相同
            y2:  item.y2,  // 终点纵坐标, 需要计算，通常比 y1 小一个固定值以表示垂直向上的长度
          },
          style: {
            stroke: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [{
                  offset: 0, color: 'blue' // 0% 处的颜色
              }, {
                  offset: 1, color: data[index].color // 100% 处的颜色
              }],
              global: false // 缺省为 false
            }, // 线条颜色
            lineWidth: 2, // 线条宽度
          }
        },{
          type: 'line',
          shape: {
            x1:  item.x1,  // 起点横坐标
            y1:  item.y2,  // 起点纵坐标
            x2:  item.x2,  // 起点横坐标, 垂直线，所以 x2 与 x1 相同
            y2:  item.y2,  // 终点纵坐标, 需要计算，通常比 y1 小一个固定值以表示垂直向上的长度
          },
          style: {
            stroke: data[index].color, // 线条颜色
            lineWidth: 2, // 线条宽度
          }
        },{
          type: 'circle',
          shape: {
            cx: item.x2,
            cy: item.y2,
            r:3,
          },
          style: {
            fill: data[index].color
          }
        },{
          type: 'text', 
          style: {
            x: item.x3,
            y: item.y3,
            fill: data[index].color,
            text: Math.round((data[index].value / sum )*100) + '%',
            font: 'bold 12px sans-serif'
          }
        }]
      }
      option.graphic.push(_graphic)
    })
    chart.setOption(option)
  })
  

  return (
    <div ref={mychartRef} 
      className="border-[12px]" 
      style={{borderImage: `url(${imgBorder}) 100 round`}}>
    </div>
  )
})
export default VisualizationSacnRadix