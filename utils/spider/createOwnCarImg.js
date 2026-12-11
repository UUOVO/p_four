// target ：请求微信小程序大家车底部广告的图片并下载下来 ✔ 完成

import axios from 'axios'
import path from 'path'
import fs from 'fs'

let url =
	'https://wxapi-beta.djcars.cn/api/index/getAdList?positionId=102&cross=1' // 1. 换成获取广告接口，练习保存图片

// 2. 调用请求接口，处理数据
const parseHtml = async (url) => {
	const res = await axios.get(url)
	return res.data
}

// 3.获取数据，处理图片数据
const handleImg = async () => {
	const res = await parseHtml(url)
	let imgArr = []
	if (!res.err) {
		res.result.forEach((item) => {
			imgArr.push(item.imageUrl, item.image2Url)
		})
	}
	return imgArr.filter((item) => item)
}

// 4. 创建写入流下载图片
const downloadFile = async () => {
	const list = await handleImg()
	fs.mkdir('./carAdImg/', () => {
		console.log('创建目录成功')
	})
	list.forEach((item) => {
		const { base } = path.parse(item) // // 5.获取图片的名称
		let ws = fs.createWriteStream('carAdImg/' + base) // 创建一个写入流
		axios.get(item, { responseType: 'stream' }).then((res) => {
			// 6. 请求图片地址并以流的形式通过管道保存起来
			res.data.pipe(ws)
			res.data.on('close', () => {
				ws.close()
			})
		})
	})
}

downloadFile() // 7. 调用，终端执行node fileName
