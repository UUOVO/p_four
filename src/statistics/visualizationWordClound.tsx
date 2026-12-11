import { memo, useRef, useEffect } from "react"
import 'echarts-wordcloud'

/***
 * 云闪图
 * 1. 先安装'echarts-wordcloud'
 * 2. 看版本： wordcloud目前是v2，对应echart的v5（wordcloud v1=>echart v4）
 * 3. 根据wordcloud文档提供的案例先把图案渲染出来
 * 4. 自定义形状： 主要是改变maskImage，自定义配置，图片必须是base64格式
 *    还有图片必须是闭合的，填充区域必须为黑色，图片可以通过https://www.iconfont.cn/去下载图片
 *    在数据量不够的情况下，去填充，会先按照shape的图案去填充，所以不会形成完整的maskImage形状
 * 5. 关于字体范围： 如果sizeRange设置的范围差距过大，数据渲染时，数据量不会全部展示，因为图形的大小限制和drawOutOfBound: false不允许超过边界
 * 6. 字体颜色： 可以全局配置也可给单个字体配置
 *     全局： 直接在全局的textStyle的color中设置随机颜色，当然也可以固定一种颜色
 *     单个： 给数据的每个对象都有单独的颜色配置{ name: "深圳", value: 164910, textStyle: { color: 'red' } },
 *     参考其他使用的应用，会发现存在使用基本是是统一色系颜色的随机颜色，这个如何实现？
 *      1. 创建对应的配色主题，每个主题有若干颜色
 *      2. 配置option的主题颜色
 * 7.排列方式：rotationRange 和 rotationStep
 *     横向：rotationRange: [0, 0],rotationStep: 0,
 *     对角线：rotationRange: [-90, 90],rotationStep: 7,
 *     横竖混排：rotationRange: [0, 90],rotationStep: 90,
 *     横切混排：rotationRange: [0, 90],rotationStep: 45,
*/

interface IVSLine {
  width: number
  echarts: any
}

const imgBorder =  "/asset/image/statistic/bar-wrap.png"
const fish = "/asset/image/statistic/fish.png"
let chart; // 用来判断echarts是否初始化过
const VisualizationWordClound = memo<IVSLine>((props) => {
  const { width, echarts } = props 
  const mychartRef = useRef(null)

  // 处理图片，转化图片为base64
  const imgToBase64 = (url: string) => {
    return new Promise((resolve,reject) => {
      const image = new Image()
      image.src = url
      image.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = image.naturalWidth
        canvas.height = image.naturalHeight
        canvas.style.width = `${canvas.width / window.devicePixelRatio}px`
        canvas.style.height = `${canvas.height / window.devicePixelRatio}px`
        const ctx = canvas.getContext('2d', { willReadFrequently: true }); // 设置为true，将图像数据缓存在GPU内存中
        if(!ctx) return null
        ctx.drawImage(image,0,0, canvas.width, canvas.height)
        const base64 = canvas.toDataURL("image/png")
        return resolve(base64)
      }
      image.onerror = err => reject(err)
    })
  }
 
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
        text: ' {a|    云闪图}', // 注意a一定要{a|}不靠近无效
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
          type: 'wordCloud', // 词云位置
          shape: 'circle', // shape词云形状： 默认circle(圆形)，可选cardioid(心形)，diamond(菱形 正方形), triangle-forward, triangle（三角形）, star(星形), pentagon(五边形)
          keepAspect: true, // 保持maskImage的纵横比1：1
          maskImage: null, // 词云的轮廓图，白色区域将被排除在绘图文本之外
          left: 'center', // 词云的位置
          top: 'center',
          right: null,
          bottom: null,
          width: '70%', // 词云的宽高
          height: '100%',
          sizeRange: [5, 20], // 词云的文字字号范围，默认[12,60] 单位px
          rotationRange: [-90, 90],// 词云中文字的角度
          rotationStep: 45, // 渲染梯度，越小角度种类越多
          gridSize: 8, // 词云中每个词的间距
          drawOutOfBound: false, // 是否允许词云在边界外渲染，默认false， 否则容易造成词重叠
          shrinkToFit: false, 
          layoutAnimation: true,
          autoSize: {
            enable: true,
            minSize: 6,
          },
          textStyle: {
            fontFamily: 'sans-serif',
            // fontWeight: 'bold',
            color: function () {
              return 'rgb(' + [
                Math.round(Math.random() * 160),
                Math.round(Math.random() * 160),
                Math.round(Math.random() * 160)
              ].join(',') + ')';
            }
          }, // 词云中文字的样式
          emphasis: {
            focus: 'self',
            textStyle: {
              textShadowBlur: 10,
              textShadowColor: '#333'
            }
          }, // 鼠标移到文字上的样式
          data: [
            {name: '广州',value: 23},
            {name: '深圳',value: 45},
            {name: '珠海',value: 12},
            {name: '汕头',value: 45},
            {name: '佛山',value: 50},
            {name: '韶关',value: 50},
            {name: '肇庆',value: 30},
            {name: '江门',value: 40},
            {name: '茂名',value: 20},
            {name: '惠州',value: 56},
            {name: '梅州',value: 45},
            {name: '汕尾',value: 79},
            {name: '河源',value: 12},
            {name: '阳江',value: 35},
            {name: '清远',value: 56},
            {name: '东莞',value: 16},
            {name: '中山',value: 30},
            {name: '潮州',value: 40},
            {name: '揭阳',value: 20},
            {name: '云浮',value: 56},
            {name: '湛江',value: 45},
            {name: '增城',value: 79},
            {name: '从化',value: 12},
            {name: '南雄',value: 35},
            {name: '乐昌',value: 56},
            {name: '英德',value: 16},
            {name: '连州',value: 12},
            {name: '台山',value: 36},
            {name: '开平',value: 15},
            {name: '鹤山',value: 18},
            {name: '恩平',value: 19}
          ]
        },
      ],
    }
    
    chart.setOption(option)
    imgToBase64(fish)
      .then((res: string) => {
        if(res) {
          const maskImage = new Image()
          maskImage.src = res
          option.series[0].maskImage = maskImage
          chart.setOption(option)
        }
      })
      .catch((err) => console.log(err))
  })
  
  
  return (
    <div ref={mychartRef} 
      className="border-[12px]" 
      style={{borderImage: `url(${imgBorder}) 100 round`, height: '300px', width: `${width}`}}>
    </div>
  )
})
export default VisualizationWordClound