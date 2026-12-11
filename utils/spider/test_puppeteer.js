// puppeteer实践案例 + axios
// 写是这么写，但是报错了-- 除了cheerio还有puppteer
// 获取整个网站的电子书
// 1. 拿总页数
// 2. 获取列表页的所有链接
// 3. 进入每个电子书
// 4. 跑全部要使用延迟函数
import { axios } from 'axios'
import { index } from 'cheerio/lib/api/traversing'
import puppeteer from 'puppeteer'

const test = async () => {
	let options = {
		// 设置视窗宽高
		defaultViewport: {
			width: 1400,
			height: 800,
		},
		// 设置为有界面
		headless: false,
		// 设置放慢每个步骤的毫秒数
		slowMo: 250,
	}

	let browser = await puppeteer.launch(options)

	// 1. 获取总页数
	const getPageNum = async () => {
		let page = await browser.newPage()
		await page.goto('电子书的网址')

		// 获取页面总页数
		let pageNum = await page.$eval('选择器', (ele) => {
			/* 处理总页数的文本并返回数字**/
		})
		return pageNum
	}

	let pageNum = await getPageNum()

	// 获取列表页
	// 创建一个函数，可以参考表情包的案例
	const getPageList = async () => {
		let page = await browser.newPage()
	}

	// 循环调用页面信息的函数
	// 获取页面信息的函数
	// 然后通过地址拿到下载地址的链接，保存
	const getPageInfo = async () => {
		let page = await browser.newPage()
		// 截取谷歌请求
		await page.setRequestInterception(true)
		// 监听请求事件并对请求进行拦截
		page.on('request', (interceptedRequest) => {
			// 通过url模块对请求的地址进行解析
			let urlObj = url.parse(interceptedRequest.url())
			if (urlObj.hostname === 'googleads.g.doubleclick.net') {
				// 如果是谷歌的广告请求，那么就放弃当次请求，因为谷歌的广告的速度慢
				interceptedRequest.abort()
			} else {
				interceptedRequest.continue()
			}
		})
		//获取对应选择器的属性
		//...
		// 想要获取在href中的url=后面的链接
		// 拿到href = 拿到的原href._remoteObject.value
		// 拿到href.split('?url=')[1]
		// 然后将地址保存下来写入到文本中---fs.writeFile()，在回调函数中要调用page.close()

		// 新开一个页面写一个函数去打开文本，解析文本----fs.readFile()
		// 然后通过正则匹配json 字符串对象，循环匹配得到后使用JSON.parse()解析成对象
		// 得到链接数组

		// 定义一个函数来下载书籍
		// 定义一个变量记录下载数量 let index = 0
		const downloadBook = async () => {
			// 根据索引值下载书
			if (index === bookArr.length) {
				return
			}
			let bookObj = bookArr[index]
			index++
			// 打开新页面
			let page = await browser.newPage()
			await page.goto(bookObj.href)
			// 因为要选择的链接是js渲染出来的内容，需要等待
			await page.waitForSelector('要下载链接选项的选择器', { visible: true })
			// 点击选择要下载的选项
			let elementA = await page.$eval('要下载链接选项的选择器', (ele) => {
				return ele.getAttribute('href')
			})
			// 进入下载页面
			bookLink(elementA)
			page.close()
		}

		// 下载页面的函数
		const bookLink = async (linkUrl) => {
			let page = await browser.newPage()
			// 截取谷歌请求
			await page.setRequestInterception(true)
			// 监听请求事件并对请求进行拦截
			page.on('request', (interceptedRequest) => {
				// 通过url模块对请求的地址进行解析
				let urlObj = url.parse(interceptedRequest.url())
				if (urlObj.hostname === '14804066.ch1.ctc.data.tv002.com') {
					// 截获后下载
					interceptedRequest.abort()
					let ws = fs.createWriteStream('文件地址' + '下载文件的后缀名')
					axios.get(urlObj.href, { responseType: 'stream' }).then((res) => {
						res.data.pipe(ws)
						ws.on('close', () => {
							console.log('下载完成')
							// 下完一本在下一本
							downloadBook()
							page.close()
						})
					})
				} else {
					interceptedRequest.continue()
				}
			})
			await page.goto('网址拼接' + linkUrl)
			await page.waitForSelector('要下载按钮的选择器')

			let downloadBtn = page.$('要下载按钮的选择器')
			await downloadBtn.click()
			//  判断请求完成
			page.on('requestfinished', (req, ...args) => {
				req.url()
			})
		}
	}
}

test()
