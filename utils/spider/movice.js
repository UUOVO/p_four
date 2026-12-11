// 实战： 抓取电影网站 ✔ 完成， 数据太多，网络不行会报错
// 老网站的编码格式： gb2312 、gbk
// 解决编码格式：npm install iconv-lite --save

import request from 'request'
import iconv from 'iconv-lite'
import cheerio from 'cheerio'
import fs from 'fs'

const host = 'https://www.ygdy8.net' // 电影网站地址

// 1. 封装到requestPromise函数中
const requestPromise = (url) => {
	return new Promise((resolve, reject) => {
		request(url, { encoding: null }, (error, response, body) => {
			if (response.statusCode === 200) {
				const bufs = iconv.decode(body, 'gb2312') // 使用方式：iconv.decode(body,原网站编码格式)
				const html = bufs.toString('utf8') // 然后使用toString方法指定编码
				resolve(html) // 如果没成功需要把网站的默认用法去掉，在请求时使用{encoding: null}
			} else {
				reject(error)
			}
		})
	})
}

// 2. 获取单个页面的信息，这个是直接调用不好换成async & await
// requestPromise(host + url).then(res => {
//   const $ = cheerio.load(res)
//   // 分析想获取的信息在页面的那个位置，然后从它的父级一层一层定位到那个位置, 定位的元素唯一直接用标签名，
//   $('.co_content8 ul table tbody tr:nth-child(2) td:nth-child(2) b a:nth-child(2)').each((i, item) => {
//     getMoviceDetail($(item).attr('href'))
//   })
// })

const getList = async (url) => {
	const html = await requestPromise(url)
	const $ = cheerio.load(html)
	$(
		'.co_content8 ul table tbody tr:nth-child(2) td:nth-child(2) b a:nth-child(2)'
	).each((i, item) => {
		getMoviceDetail($(item).attr('href'))
	})
}

// 3. 获取那一页中所有的详情页数据
const getMoviceDetail = async (url) => {
	const html = await requestPromise(host + url)
	const $ = cheerio.load(html)
	// 快捷获取选择器：可以通过页面选择dom，然后在该位置的元素中右键复制 --- 复制selector
	const movice = {
		name: $(
			'#header > div > div.bd2 > div.bd3 > div.bd3l > div.co_area2 > div.title_all > h1 > font'
		).text(),
		desc: $('#Zoom > span > p:nth-child(1)').text()
			? $('#Zoom > span > p:nth-child(1)').text().trim()
			: $('#Zoom > span').text().trim(),
		picture: $('#Zoom > span > p:nth-child(1) > img:nth-child(3)').attr('src')
			? $('#Zoom > span > p:nth-child(1) > img:nth-child(3)').attr('src')
			: $('#Zoom > span > img').attr('src'),
		loadLink1: $('#Zoom > span > font:nth-child(39) > a').attr('href'),
		loadLink2: $('#Zoom > span > font:nth-child(40) > a').attr('href'),
		loadLink3: $('#Zoom > span > font:nth-child(41) > a').attr('href'),
		loadLoin4: $('#Zoom > span > font:nth-child(33) > a').attr('href'),
		// #Zoom > span > font:nth-child(43) > a
	}
	// 4. 处理保存的数据
	const loadLink = [
		movice.loadLink1,
		movice.loadLink2,
		movice.loadLink3,
		movice.loadLoin4,
	].filter((item) => item)
	// 去掉desc中的回车，换行，空格
	const str = movice.desc.replace(/[\n\t\s]+/g, '')
	// 5. 定好保存的格式
	const moviceContent = `name:${movice.name}\ndesc:${str}\npicture:${
		movice.picture
	}\nloadLink:${loadLink.length > 1 ? loadLink : '无'}\n`
	// 6. 保存到指定路径上的文件
	fs.appendFile('./data/moviceContent.txt', moviceContent, (err) => {
		console.log(err)
	})
}

// 7. 获取单个页面的数据
// getList('https://www.ygdy8.net/html/gndy/oumei/list_7_3.html')

// 7. 获取所有的列表数据
const arr = []
for (let i = 1; i <= 301; i++) {
	arr.push(`${host}/html/gndy/oumei/list_7_${i}.html`)
}

// 8. 等待前一个getList()返回结束，再继续执行
arr.reduce((rs, url) => {
	return rs.then(() => {
		return new Promise(async (resolve) => {
			await getList(url)
			resolve()
		})
	})
}, Promise.resolve())
// 9. 使用node 文件名 执行文件
