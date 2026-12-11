import { memo, useRef, useEffect } from 'react'
import { getGraphic, progressToggle } from './echartCallBack'

/***
 * 多彩轮播面积
 * 记录问题
 *  数据联动，多个表图，怎么控制放置的位置和大小？
 *    柱状图和折线图的大小通过调整grid的值
 *    饼状图，直接在series里面，通过改变radius和center的值
 *    雷达图，在radar的radius的位置
 *  下面的轮播条
 * 		自定义样式已经使用getGraphic方法封装起来
 * 		定时器已经使用progressToggle方法封装起来
 * 		优化轮播条： 添加左右键，正在进行中
 *	线怎么变成面 ？
 *	在type:'line',的对象中添加areaStyle:{}
 */

interface IVSAnnular {
	width: number
	echarts: any
}

const imgBorder = '/asset/image/statistic/bar-wrap.png'
let timer: number | null = null
let chart; // 用来判断echart是否初始化过

const VisualizationScrollArea = memo<IVSAnnular>((props) => {
	let index = 0
	const { width,echarts } = props
	const mychartRef = useRef(null)
	const data = [
		{type: '5.1',arr:[118, 128, 220, 54, 195, 131, 150, 39, 11, 40, 23, 51, 45, 88]},
		{type: '5.2',arr:[136, 159, 205, 41, 306, 7, 77, 101, 24, 34, 8, 15, 14, 9]},
		{type: '5.3',arr:[124, 145, 261, 54, 195, 131, 150, 39, 11, 40, 23, 51, 45, 88]},
	]
	
	useEffect(() => {
		if(chart !== null && chart !== '' && chart !== undefined) {
      chart.dispose() // 有就销毁在重新初始化
			window.addEventListener("resize", function () {
        chart.resize();
      });
    }

		chart = echarts.init(
			mychartRef.current as unknown as HTMLDivElement,
			undefined,
			{
				width: width,
				height: 300,
			}
		)
		const initL = 26
		const lineLen = 180
		const graphic: any[] = getGraphic(data, initL, lineLen,)

		let option: any = {
			title: {
				// echarts标题
				text: ' {a|     多彩轮播面积}', // 注意a一定要{a|}不靠近无效
				top: 10,
				padding: 5,
				show: true,
				textStyle: {
					rich: {
						a: {
							color: 'green',
							fontSize: 14,
							width: 18,
							height: 18,
							backgroundColor: {
								image: '/asset/image/statistic/fenxiang.png',
							},
						},
					},
				},
			},
			xAxis: {
				show: true,
				type: 'category',
				axisTick: {
					show: false,
				},
				axisLabel: {
					show: true,
					rotate: 30,
				},
				boundaryGap: false,
				data: [
					'长沙',
					'湘潭',
					'株洲',
					'岳阳',
					'邵阳',
					'衡阳',
					'益阳',
					'娄底',
					'怀化',
					'湘西',
					'张家界',
					'郴州',
					'常德',
					'永州',
				],
			},
			yAxis: {
				show: true,
				type: 'value',
				splitLine: {
					show: false,
				},
				axisLine: {
					show: true,
				},
			},
			series: [
				{
					type: 'line',
					data: data[index].arr,
					areaStyle: {},
					barWidth: 15,
					label: {
						show: true,
						position: 'top',
						backgroundColor: 'transparent',
						color: 'white',
						align: 'center',
						verticalAlign: 'middle',
						width: 25,
						height: 25,
						padding: 5,
						distance: 20,
						borderColor: 'inherit',
					},
				},
			],
			graphic,
		}
		chart.setOption(option)
		// 更新轮播条的定时事件
		const updateAnimation = () => {
			if (timer) clearInterval(timer)
			timer = setInterval(() => {
				if (index >= data.length) index = 0
				option = progressToggle(option, index, data)
				index++
				chart.setOption(option)
			}, 3000) as unknown as number
		}

		updateAnimation()

		chart.on('click', function(params){
			// params.event.target.id 就是圆的索引

			if(params.event.target.id !== undefined && +params.event.target.id <= data.length+2 ){
				const dex = +params.event.target.id
				// 点击箭头判断
				if(dex === data.length) {
					index -= 1
					if(index < 0) index = data.length-1 
				}else if(dex === data.length+1) {
					index += 1
					if(index >=data.length) index = 0
				}else {
					index = dex
				}
				// 点击圆
				let currentIndex = !index ? index : index+index // graphic的长度比index 大，所以除0号元素
				currentIndex = currentIndex >= option.graphic.length-2 ? 0 : currentIndex
				console.log(dex, index, currentIndex)
				option.graphic.forEach((item,key) => {
					if(key<= currentIndex){
						if (item.type === 'circle') {
							item.textContent.style.fill = 'rgb(0, 119, 255)'
							item.style.fill = 'green'
						} else {
							item.style.stroke = 'green'
						}
					}else {
						if (item.type === 'circle') {
							item.textContent.style.fill = 'rgba(126, 148, 196,0.4)'
							item.style.fill = 'skyblue'
						} else {
							item.style.stroke = 'skyblue'
						}
					}
				})

				// 因为箭头的索引比data.length大，所以要限制
				if(index < data.length)option.series[0].data = data[index].arr
				chart.setOption(option)
			}
		})

		// 鼠标移动到元素上面, 改变圆的样式
		chart.on('mouseover', function(params){
			if(params.event.target.id !== undefined && +params.event.target.id < data.length ){
				const dex = +params.event.target.id // params.event.target.id 就是圆的索引, 因为拿的是全局的事件，所以需要限制范围
				option.graphic[dex + dex].style.fill = 'orange'
				option.graphic[dex + dex].textContent.style.fill = 'rgb(0, 119, 255)'
				chart.setOption(option)
			}
		})

		// 鼠标离开到元素, 还原之前的样式
		chart.on('mouseout', function(params){
			if(params.event.target.id !== undefined && +params.event.target.id < data.length ){
				const dex = +params.event.target.id // params.event.target.id 就是圆的索引
				option.graphic[dex + dex].style.fill = index < dex ? 'skyblue' : 'green'
				option.graphic[dex + dex].textContent.style.fill = index < dex ? 'rgba(126, 148, 196,0.4)' : 'rgb(0, 119, 255)'
				chart.setOption(option)
			}
		})
	})

	return (
		<div
			ref={mychartRef}
			className='border-[12px]'
			style={{ borderImage: `url(${imgBorder}) 100 round` }}
		></div>
	)
})
export default VisualizationScrollArea
