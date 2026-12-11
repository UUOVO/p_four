import { memo, useRef, useEffect } from "react"

/***
 * 人员占比
 * 节点使用graph类型的symbolSize定义节点的大小
 * 线段使用graph下的links生成
 * 图片先这样
*/

interface IVSAnnular {
  width: number
  echarts: any
}

const imgBorder = '/asset/image/statistic/bar-wrap.png'
const people = "/asset/image/statistic/people.png"
let chart; // 用来判断echart是否初始化过

const VisualizationPeoplePerson = memo<IVSAnnular>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)
  const data = [
    {name: '前端工程师', x: -400, y: 1200},
    {name: '后端工程师', x: -700, y: 600},
    {name: '网页设计师', x: -500, y: 200},
    {name: '测试工程师', x: 0, y: 10},
    {name: '产品经理', x: 500, y: 200},
    {name: '安卓工程师', x: 700, y: 600},
    {name: 'IOS工程师', x: 400, y: 1200},
    {name: '', x: 0, y: 400,symbolSize: 1},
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
        text: ' {a|     人员占比}', // 注意a一定要{a|}不靠近无效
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
        links: [ // 处理线段
          {
            source: 7, // 源节点data的索引
            target: 0,  // 目标节点
            lineStyle: {
              curveness: -0.5 // 改变曲度（0-1）负数曲度方向相反
            }
          },
          {
            source: 7,
            target: 1,
            lineStyle: {
              curveness: -0.4
            }
          },
          {
            source: 7,
            target: 2,
            lineStyle: {
              curveness: -0.2
            }
          },
          {
            source: 7,
            target: 3,
            lineStyle: {
              curveness: 0.3
            }
          },
          {
            source: 7,
            target: 4,
            lineStyle: {
              curveness: 0.2
            }
          },
          {
            source: 7,
            target: 5,
            lineStyle: {
              curveness: 0.4
            }
          },
          {
            source: 7,
            target: 6,
            lineStyle: {
              curveness: 0.5
            }
          }
        ],

      }],
      graphic: [{
        ignore: false,
        type: "image",
        right: 'center',
        top: '30%',
        z: 0,
        bounding: 'all',
        style: {
          image: people,
          width:160,
          height:160
        }
      }]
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
export default VisualizationPeoplePerson