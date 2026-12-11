import { memo, useRef, useEffect } from "react"

/***
 * 旋转多彩图
 * 记录问题
 *  图片不好找，将就一下
 *  大致就是， 先给这个echarts的外部容器添加动态背景
 *  然后使用graphic添加静态背景图，使用graphic 的好处是可以调整位置和旋转
 *  使用itemStyle为渐变色后，graphic的背景会失效，所以要把backgroundColor设置透明就好
*/

interface IVSAnnular {
  width: number
  echarts: any
}

const imgBorder =  "/asset/image/statistic/bar-wrap.png"
const gear = "/asset/image/statistic/gear.png"
let chart; // 用来判断echart是否初始化过

const VisualizationPie = memo<IVSAnnular>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)
  const data = [
    {value: 40, color: "#0099FF", name: '内存'},
    {value: 50, color: "#9933FF", name: '存储'},
  ] 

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
        text: ' {a|     旋转多彩图}', // 注意a一定要{a|}不靠近无效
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
        type: 'pie',
        startAngle: 100,
        endAngle: 0,
        roseType: 'radius', // 南丁格尔玫瑰样式
        center: ['50%', '50%'],
        radius:[30,100],
        name: 'X盘',
        data: data,
        itemStyle: {
          color: (res) => {
            return {
            type: 'linear',
            x:0,
            y:0,
            x2:0,
            y2:1,
            colorStops: [{
              offset: 0, color: 'blue' // 0% 处的颜色
            }, {
                offset: 1, color: res.data.color // 100% 处的颜色
            }],
            global: false
          }},    
        },
        label: {
          show: false
        },
      }],
      legend: {
        type: 'plain',
        show: true,
        top: 'middle',
        left: 'center',
        orient: 'vertical',
        padding: 5,
        itemWidth: 20,
        itemHeight:10,
        textStyle: {
          color: 'white',
          fontSize: 10
        }
      },
      backgroundColor:'transparent',
      graphic: [{
        ignore: false,
        type: "image",
        right: '28%',
        bottom: '28%',
        rotation: 14,
        z: 0,
        bounding: 'all',
        style: {
          image: gear,
          width: 120,
          height: 120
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
export default VisualizationPie