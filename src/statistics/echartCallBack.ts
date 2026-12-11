import { EChartsOption } from 'echarts'

const left = '/asset/image/statistic/left.png'
const right = '/asset/image/statistic/right.png'

/**
 * 数据联动下面的切换条，可实现定时切换
 * @param option 传入echart的option
 * @param index 传入当前的切换的索引
 * @param data 传入数组，数组要以[{arr:[]}]方式传入
 */
export const progressToggle = (
	option: { graphic: any[]; series: { data: any }[] },
	index: number,
	data: string | any[]
): EChartsOption => {
	if (!index) {
		option.graphic.forEach((item, dex) => {
			if (dex >= 1) {
				if (item.type === 'circle') {
					item.textContent.style.fill = 'rgba(126, 148, 196,0.4)'
					item.style.fill = 'skyblue'
				} else {
					item.style.stroke = 'skyblue'
				}
			} else {
				// 设置圆的样式，并清除其他样式
				item.style.fill = 'green'
				item.textContent.style.fill = 'rgb(0, 119, 255)'
			}
		})
	} else {
		// 设置线条的颜色
		option.graphic[index + index - 1].style.stroke = 'green'
		// 设置圆的样式
		option.graphic[index + index].style.fill = 'green'
		option.graphic[index + index].textContent.style.fill = 'rgb(0, 119, 255)'
	}
	option.series[0].data = data[index].arr
	if (option.series[1]) option.series[1].data = data[index].arr

	return option
}

/**
 * 联动数据下面的切换条的自定义样式
 * @param len 数组的长度
 * @param initL 切换条的其实位置，只控制左右
 * @param lineLen 切换条各点之间的线段长度，目前data.length=5，对应lineLen= 90; data.length=4,lineLen=120;data.length=3,lineLen=180
 * @returns 返回自定义样式graphic数组
 */
export const getGraphic = (
	data: { type: string; arr: any[] }[],
	initL: number,
	lineLen: number
) => {
	const _graphic = []
	for (let i = 0; i < data.length; i++) {
		if (!_graphic.length) {
			_graphic.push({
				type: 'circle',
				id: i,
				left: initL,
				bottom: 25,
				z: 10,
				shape: {
					cx: 10,
					cy: 10,
					r: 5,
				},
				textContent: {
					style: {
						text: data[i].type,
						x: 0,
						y: 8,
						textAlign: 'center',
						fill: 'rgb(0, 119, 255)',
					},
				}, // 文本没有显示， 其次，获取该函数不需要传data， 直接在上面的函数中去设置
				textConfig: {
					position: 'bottom',
					distance: 0,
				},
				style: {
					fill: 'green',
					lineWidth: 5,
					stroke: 'rgba(255,255,255,0.4)',
				},
			})
			initL += 12
		} else {
			_graphic.push(
				{
					type: 'line',
					left: initL,
					bottom: 30,
					z: 5,
					shape: {
						x1: 0,
						y1: 15,
						x2: lineLen,
						y2: 15,
					},
					style: {
						stroke: 'skyblue',
						lineWidth: 3,
					},
				},
				{
					type: 'circle',
					id: i,
					left: initL + lineLen,
					bottom: 25,
					z: 10,
					shape: {
						cx: 102,
						cy: 10,
						r: 5,
					},
					textContent: {
						style: {
							text: data[i].type,
							x: 10,
							y: 10,
							textAlign: 'center',
							fill: 'rgba(126, 148, 196,0.4)',
						},
					}, // 文本没有显示， 其次，获取该函数不需要传data， 直接在上面的函数中去设置
					textConfig: {
						position: 'bottom',
						distance: 0,
					},
					style: {
						fill: 'skyblue',
						lineWidth: 5,
						shadowColor: 'rgba(255,255,255)',
						stroke: 'rgba(255,255,255,0.4)',
					},
				}
			)
			initL += lineLen + 11
		}
		if (i === data.length - 1) {
			_graphic.push(
				{
					type: 'image',
					id: i + 1,
					left: 10,
					bottom: 25,
					z: 5,
					style: {
						image: left,
						width: 16,
						height: 16,
					},
				},
				{
					type: 'image',
					id: i + 2,
					right: 10,
					bottom: 25,
					z: 10,
					style: {
						image: right,
						width: 16,
						height: 16,
					},
				}
			)
		}
	}
	return _graphic
}
