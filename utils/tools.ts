import { randomColor } from 'randomColor'

// 烟花的随机位置
export const fire = (num: number) => {
	const _list = []
	for (let i = 0; i < num; i++) {
		_list.push({
			x: Math.floor((50 * i) / 10 + 1),
			y: Math.floor(((300 / 2) * i + 1) / 10),
			bg: randomColor({ luminosity: 'light' }),
		})
	}
	return _list
}

const randomColorCustom = () => {
	return `rgb(${random(0, 255)}, ${random(0, 255)}, ${random(0, 255)})`
}

// 判断是不是应该设备
export const isPhone = () => {
	const arr = ['iPhone', 'iPad', 'Android']
	let is = false
	for (let i = 0; i < arr.length; i++) {
		if (navigator.userAgent.includes(arr[i])) {
			is = true
			break
		}
	}
	return is
}

export const random = (min: number, max: number) => {
	return Math.floor(
		Math.random() * (Math.floor(max) - Math.ceil(min)) + Math.ceil(min)
	)
}
