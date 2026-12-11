// 尝试获取表情包 ✔ 完成
// 注意点： 返回的链接可能需要进行拼接才能的打开，需要在第一页获取总共的页数
// 拿全部请求太快，图片加载不全，需要延时,已处理
import fs from 'fs'
import axios from 'axios'
import cheerio from 'cheerio'
import path from 'path'
let httpUrl = 'https://dou.yuanmazg.com/doutu/'

// 封装延迟函数
const lcwait = async (num) => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve('加载延迟函数成功')
		}, num)
	})
}

// 获取页面的总页数
const getNum = async () => {
	let res = await axios.get(httpUrl)
	let $ = cheerio.load(res.data)
	const pageTotai = $(
		'#pic-detail > div > div.col-sm-9 > div.text-center > ul > ul > li:nth-child(12) > a'
	).text()
	return pageTotai
}

// 循环获取每一页数据
const getpageData = async () => {
	let total = await getNum()
	console.log(1)
	for (let i = 1; i <= total; i++) {
		await lcwait(4000 * i) // 关键*i，不加则全部延迟4秒后同时并发
		getPageInfo(i)
	}
}

// 请求函数
const getPageInfo = async (total) => {
	let pageUrl = ''
	if (total === 1) {
		pageUrl = httpUrl
	} else {
		pageUrl = `${httpUrl}?page=${total}`
	}

	let res = await axios.get(pageUrl, { responseType: 'blob' })
	let $ = cheerio.load(res.data)

	// 获取图片页面地址
	$('#pic-detail > div > div.col-sm-9 > div.page-content > a').each(
		async (i, ele) => {
			const pageCurrentUrl = $(ele).attr('href')
			fs.mkdir('./biaoqingbao/', (err) => {
				if (!err) {
					console.log('创建目录成功')
				}
			})
			await lcwait(50 * i)
			downloadImg(pageCurrentUrl)
		}
	)
}

let common = 'https://dou.yuanmazg.com/'
// 下载图片 = 写入
const downloadImg = async (url) => {
	let res = await axios.get(common + url)
	let $ = cheerio.load(res.data)
	$('#detail > div > div.col-sm-9 > div > ul > li > div.pic-content img').each(
		(i, ele) => {
			const img = $(ele).attr('src')
			const alt = $(ele).attr('alt')
			// 获取图片后缀名并写入
			const { base } = path.parse(common + img)
			let ws = fs.createWriteStream('biaoqingbao/' + base)
			axios.get(common + img, { responseType: 'stream' }).then((res) => {
				res.data.pipe(ws)
				// 关闭写入流
				res.data.on('close', () => {
					ws.close()
				})
			})
		}
	)
}

getpageData()
