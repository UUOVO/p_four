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
const VisualizationCircleInCircle = memo<IVSAnnular>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)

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
        text: ' {a|     圆环套圆环图}', // 注意a一定要{a|}不靠近无效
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
      series: [
        {
        type: 'pie',
        radius: ['85%', '90%'], // 控制圆的大小和是否变成圆环， 参数一：控制圆环宽度，参数二控制圆大小
        center: ['50%','50%'],
        showEmptyCircle: true,
        emptyCircleStyle: {
          color: {
            type: 'linear',
            x:0,
            y:0,
            x2:0,
            y2:1,
            colorStops: [{
              offset: 0, color: '#FF9D7E' // 0% 处的颜色
            }, {
                offset: 1, color: '#4D6AD0' // 100% 处的颜色
            }],
            global: false
          }
        },
        stack: 'a',
      },{
        type: 'pie',
        radius: ['65%', '70%'], // 控制圆的大小和是否变成圆环， 参数一：控制圆环宽度，参数二控制圆大小
        center: ['50%','50%'],
        startAngle: 275,
        endAngle: 30,
        data: [{value: '64', name: '交易比'}],
        stack: 'a',
        itemStyle: {
          color: '#4D6AD0'
        },
        label: {
          show:true,
          color:'inherit',
          formatter: (res) => {
            return `${res.data.name}\n ${res.data.value}%`
          }
        }
      },{
        type: 'pie',
        radius: ['50%', '55%'], // 控制圆的大小和是否变成圆环， 参数一：控制圆环宽度，参数二控制圆大小
        center: ['50%','50%'],
        startAngle: 90,
        endAngle: -40,
        data: [{value: '36', name: '通道比'}],
        stack: 'a',
        itemStyle: {
          color: '#FF9D7E'
        },
        label: {
          show:true,
          color:'inherit',
          formatter: (res) => {
            return `${res.data.name}\n ${res.data.value}%`
          }
        }
      },{
        type: 'pie',
        radius: ['53%', '53%'], // 控制圆的大小和是否变成圆环， 参数一：控制圆环宽度，参数二控制圆大小
        center: ['50%','50%'],
        startAngle: 360,
        endAngle: 0,
        stack: 'a',
        emptyCircleStyle: {
          borderColor: '#ffffff',
          borderWidth: 1,
          borderType: 'dashed', // 内圈和外圈都有border，会重叠在一起，所以需要设置偏移
          borderDashOffset: 10,
        }
      },{
        type: 'pie',
        radius: ['40%', '40%'], // 控制圆的大小和是否变成圆环， 参数一：控制圆环宽度，参数二控制圆大小
        center: ['50%','50%'],
        startAngle: 360,
        endAngle: 0,
        stack: 'a',
        emptyCircleStyle: {
          borderColor: '#ffffff',
          borderWidth: 1,
          borderType: 'dashed', // 内圈和外圈都有border，会重叠在一起，所以需要设置偏移
          borderDashOffset: 6,
        }
      }],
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
export default VisualizationCircleInCircle