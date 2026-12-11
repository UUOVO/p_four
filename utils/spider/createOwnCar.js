// target ：请求微信小程序大家车自营车列表的图片并下载下来 ✔完成

import request from 'request'
import iconv from 'iconv-lite'
import fs from 'fs'

var page = 1 // 默认第一页
var pageNum = 2 // 存储页码总数 局部修改不了全局变量,先这样
let img =
	'https://shopapi-beta.djcars.cn/api/buycar/getCarModelSelfList?cross=1' // 1. 换成获取自营车列表

const requestPromise = (url) => {
	// 0.封装请求接口
	return new Promise((resolve, reject) => {
		request(url, { encoding: null }, (error, response, body) => {
			console.log(response.statusCode)

			if (response.statusCode === 200) {
				const bufs = iconv.decode(body, 'utf-8') // 使用方式：iconv.decode(body,原网站编码格式)
				const html = bufs.toString('utf8') // 然后使用toString方法指定编码
				return resolve(html) // 如果没成功需要把网站的默认用法去掉，在请求时使用{encoding: null}
			} else {
				reject(error, '请求失败')
			}
		})
	})
}

// 2. 调用请求接口，处理数据
const parseHtml = async (url) => {
	const html = await requestPromise(url) // 得到string类型
	const data = JSON.parse(html) // string 转 Object
	// 3. 计算有多少页，要遍历几次，因为知道了total，也知道每页10条数据
	const { list, total } = data.result
	pageNum = Math.ceil(total / 10)
	// 4. 循环遍历获取全部数据
	writeFile(list)
}

const writeFile = (list) => {
	// 5. 写入文件
	list.map((item, index) => {
		fs.open('./data/createOwnCar.txt', 'a', (err, fd) => {
			// 一部写入信息
			if (!err) {
				fs.write(
					fd,
					`${item.carModelSelfName} - ${item.carColor} - ${item.guidePrice}\n`,
					(err) => {
						if (!err) console.log('success')
						fs.close(fd)
					}
				)
			}
		})
	})
}

while (page <= pageNum) {
	parseHtml(`${img}&page=${page}`) // 7. 调用，终端执行node fileName
	page++
}
