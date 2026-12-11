import { memo, useRef, useEffect } from "react"

/**
 * 柱状图
 * 记录问题：
 * 如何给echarts添加动态背景图？
 *  1. 不能直接给echarts添加，echart只能使用静态的。
 *  2. 在应用echarts的容器的父容器上添加背景，背景为动态的即可实现
 * 如何给echart添加每过一段时间就会有个提示框展示这个部分时什么什么数据的
 *  1. 使用toolTip，先自定义好想要的formatter
 *  2. 搜索dispatchAction这个事件交互，echarts文档有示例代码基本一致
 * 如何让柱体随着高亮和非高亮时上升下降
 *  1. 跟着取消高亮时把value减少增加的数量
 *  2. 跟着高亮时value增加一定数量
 *  3. yAxis可以不展示，当时max一定要设置，这个max的值一定要大于(value最大值+增加的数量),
 *     如果不设置max，高亮时柱体上升会影响到其他柱体也跟着动
 *  4. 此时realtimeSort一定要为false，不然值增加，会按从大到小实时排序
 * 多label的实现方式
 *  1. 采用堆叠,设置stack，stack的value相同堆叠再一起
 *  2. 再复制一个series[0],然后修修改改
 *  3. 堆叠的柱体要隐藏，则把itemStyle的 color 设置成透明
 *  4. 怎么让堆叠的柱体的label一直保持在另一个柱体的label上方同一段距离？
 *     堆叠的第二个柱体，固定data的值一样，堆叠的高度是根据data来的，
 *     然后会在第一个柱体的高度上加上打他的高度，这个高度会跟随着令一个data动态移动而保持移动
 *     然后加上offset让他保持在[x,y]反向上的距离一致，（负值表示越靠近上边框的方向）
 * 当itemStyle的 color 设置成水平渐进或者径向渐进时，label 的color无法映射到颜色，变成黑色
 *  1. 如果想保持与柱体，label颜色一致，最好的处理方式是在数据中添加label:{textStyle: {color:'对应的颜色'}}
 *  2. 原因：在label设置中无论是color还是textStyle的color中无法拿到data中的颜色值，所以只能设置静态值
 *  3. 所以做echarts之前的数据要先处理好
 * 当前的echarts是乱序排名，如果是按先后顺序排序直接开启realtimeSort和inverse，并把数据按顺序排名
 * 就不用处理排名的问题。
 * 高亮时柱体的背景颜色怎么改变？
 *  1. 在tooltip中设置axisPointer的type = 'shadow'
 *  2. 然后设置shadowStyle的背景颜色
 *  3. 在tooltip中先设置好showDelay: 0, // 显示延迟，添加显示延迟可以避免频繁切换，单位ms  
 */

interface IVSBar {
  width: number
  echarts: any
}

let chart; // 用来判断echart是否初始化过
const imgBorder = '/asset/image/statistic/bar-wrap.png'

const VisualizationBar = memo<IVSBar>((props) => {

  const mychartRef = useRef(null)
  const currentIndex = useRef<number>(-1)
  const { width,echarts } = props

  const weekList = ['JS', 'TS', 'REACT', 'VUE', 'NODE', 'CSS', 'HTML']
  const data = [{
    value: 10,
    color: '#93B7D5',
    test1: 208,
    test2: 300,
    label:{color:'#93B7D5'}
  },{
    value: 5,
    color: '#A6BE47',
    test1: 400,
    test2: 120,
    label:{color:'#A6BE47'}
  },{
    value: 18,
    color: '#9933FF',
    test1: 600,
    test2: 812,
    label:{color:'#9933FF'}
  },{
    value: 12,
    color: '#BCA483',
    test1: 23,
    test2: 200,
    label:{color:'#BCA483'}
  },{
    value: 15,
    color: '#F6745F',
    test1: 78,
    test2: 100,
    label:{color:'#F6745F'}
  },{
    value: 10,
    color: '#0099FF',
    test1: 111,
    test2: 532,
    label:{color:'#0099FF'}
  },{
    value: 10,
    color: '#FF9933',
    test1: 151,
    test2: 530,
    label:{color:'#FF9933'}
  },
  ]
  const data2 = [{ // 用new Array和fill结合数据渲染不进去
    value:10, sortIndex: 0 ,label:{color:'#93B7D5'}
  },{
    value:10, sortIndex: 0 ,label:{color:'#A6BE47'}
  },{
    value:10, sortIndex: 0 ,label:{color:'#9933FF'}
  },{
    value:10, sortIndex: 0 ,label:{color:'#BCA483'}
  },{
    value:10, sortIndex: 0 ,label:{color:'#F6745F'}
  },{
    value:10, sortIndex: 0 ,label:{color:'#0099FF'}
  },{
    value:10, sortIndex: 0 ,label:{color:'#FF9933'}
  },]

  // 获取排名的顺序
  const getSort = () => {
    const _data = [...data] // toSorted 不支持只能使用
    _data.sort((a,b) => 
      (b.value + b.test1 + b.test2) - (a.value + a.test1 + a.test2))
    
    data.forEach((item,index) => {
      const sortIndex = _data.findIndex(ele => ele.color === item.color)
      data2[index].sortIndex = sortIndex
    })
  }
  getSort()
  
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
        text: ' {a|     司南排行图}', // 注意a一定要{a|}不靠近无效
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
      tooltip: {
        show: true,
        trigger:'axis',
        showDelay: 0, // 显示延迟，添加显示延迟可以避免频繁切换，单位ms
        axisPointer: { // 提示框附带的指示器虚线隐藏
          show: true,
          type: 'shadow',
          shadowStyle: {
            color: 'rgba(74, 211, 164, 0.15)',
          },
          lineStyle: {
            color: 'transparent',
            width:0,
          },
          z: 20,
        },
        position:(point) => { // 提示框展示位置
          return  [point[0]-35,point[1]-150]
        },
        formatter: (params) => { // 提示框内容
          return `
            <div classname="flex flex-col rounded-md">
              <p>测试1：${params[0].data.test1}</p>
              <p>测试2：${params[0].data.test2}</p>
              <p>测试3：${params[0].data.value}</p>
            </div>`
        },
        backgroundColor: 'rgba(255,255,255,0.2)', // 提示框背景
        borderWidth: 0, // 提示框边距
        borderRadius: 10,
        padding: [3,5], // 提示框内边距
      },
      xAxis: {  // x轴
        show: false, // 横纵坐标都为false，背景的线条消失
        data: weekList,
        inverse:false, // 表示 X 轴从左到右是从小到大的排列 (不使用则realtimeSort也必须为false)
        animationDuration: 300,
        animationDurationUpdate: 300,
      },// 不展示横坐标文本
      yAxis: { // y轴
        show: false,
        max: 30, // 给y轴添加最大刻度
      },
      grid: { // 调整组件跟容器的顶部、底部距离
        show: true,
        top: 120,
        bottom: 20,
        left: 10,
        right: 10,
        borderWidth:0,
      },
      series: [
        {
          // realtimeSort: true, // 表示开启该系列的动态排序效果
          data: data,
          type: 'bar',
          top: 35,
          stack: 'samestack', // 数据堆叠
          stackStrategy: 'samesign',
          label: {
            show: true,
            position: 'top',
            distance: 25, // 标签距离柱体顶部的位置
            fontFamily: 'Courier New',
            fontWeight: 'bold',
            fontSize: 12,
            align: 'center',
            verticalAlign: 'middle',
            color: 'inherit',
            borderColor: 'inherit', // 文本框样式
            borderWidth: 1,
            borderType: "dashed",
            borderRadius: 100,
            width: 40,  // 文本框的宽高，内边距
            height: 40,
            padding: 5,
            backgroundColor: 'inherit', // 文本的背景颜色
            formatter: '{b}', // 格式化展示label标签上的文本
            valueAnimation: true, // 实时改变标签
            animationFrom: {// 进场动画
              x:0,
              y: 'bottom',
              opacity:0
            },
            animationTo:{// 退出动画
              x:"center",
              y: 'top',
              opacity:0
            },   
          },
          itemStyle: {
            borderRadius: 4,
            borderWidth:1,
            shadowBlur:0,
            color: (res) => { // 组件每个柱体和label的颜色，因为不是常规的颜色，导致label里的字体颜色不能映射
              const _color = {
                type: 'radial',
                x: 0.5,
                y: 0.5,
                r: 0.5,
                colorStops: [{
                    offset: 0,
                    color: 'rgba(255,255,255,0.1)' // 0% 处的颜色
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
          barWidth: 1, //柱条宽度
          borderWidth: 1,
          borderType: "dashed",
          // animation: true,
          // animationThreshold: 200,
          // animationDuration: 1000,
          // animationEasing: 'linear',
          // animationEasingUpdate: 'linear',
          // animationDurationUpdate: 3000,
          // animationDelayUpdate: (idx: number) => {
          //   return idx * 1000
          // }
        },
        {
          data: data2,
          type: 'bar',
          stack: 'samestack', // 这个值要跟堆叠的值一样
          label: {
            show: true,
            offset: [0,-35],
            fontFamily: 'Courier New',
            fontWeight: 'bold',
            fontSize: 12,
            align: 'center',
            verticalAlign: 'middle',
            formatter: (params) => {
              return `NO.${params.data.sortIndex+1}`
            },
            backgroundColor: 'transparent', // 文本的背景颜色
            borderColor: 'transparent',
          },
          itemStyle: {
            color:'transparent'
          },
        }
      ],
    }
    
    chart.setOption(option)
    // 实时更新数据, 从高到低排序
    // function update() { 
    //   let data = option.series[0].data;
    //   for (var i = 0; i < data.length; ++i) {
    //     if (Math.random() > 0.9) {
    //       data[i].value += Math.round(Math.random() * 2000);
    //     } else {
    //       data[i].value += Math.round(Math.random() * 200);
    //     }
    //   }
    //   chart.setOption(option);
    // }

    // 动态展示提示框
    const updateCurrentTip = () => {
      const len = option.series[0].data.length
      const data = option.series[0].data
      chart.dispatchAction({ // 取消之前的高亮
        type: 'downplay',
        seriesIndex: 0,
        dataIndex: currentIndex.current
      })

      // 取消高亮时还原柱体高度
      if(currentIndex.current !== -1) {
        data[currentIndex.current].value -= 5
        chart.setOption(option)
      }

      currentIndex.current = (currentIndex.current +1) % len

      chart.dispatchAction({ // 高亮当前
        type: 'hightlight',
        seriesIndex:0,
        dataIndex: currentIndex.current
      })

      // 高亮柱体升高
      data[currentIndex.current].value += 5
      chart.setOption(option)

      // 高亮时展示提示框
      chart.dispatchAction({
        type: 'showTip',
        seriesIndex:0,
        dataIndex: currentIndex.current
      })
    }


    const timer = setInterval(function() {
      // update();    
      updateCurrentTip()
    }, 3000);
    
    return () => {
      clearInterval(timer)
    }

  })
  

  return (
    <div ref={mychartRef} 
      className="border-[12px]" 
      style={{borderImage: `url(${imgBorder}) 100 round`}}>
    </div>
  )
})
export default VisualizationBar