// 爬取电影网站， 只爬了一页数据 ✔
import { fsDir, fsWrite } from './fs.js'
import request from 'request'
import iconv from 'iconv-lite'
let httpUrl = 'https://www.1905.com/vod/list/n_1_t_1/o3p1.html'

// 封装请求函数
const requestPromise = (url) => {
	return new Promise((resolve, reject) => {
		request.get(url, { encoding: null }, (error, response, body) => {
			if (response.statusCode === 200) {
				const bufs = iconv.decode(body, 'utf-8') // 使用方式：iconv.decode(body,原网站编码格式)
				const html = bufs.toString('utf-8') // 然后使用toString方法指定编码
				resolve(html) // 如果没成功需要把网站的默认用法去掉，在请求时使用{encoding: null}
			} else {
				reject(error)
			}
		})
	})
}

// 获取起始地址页面的所有分类
//懒惰模式正则：".*?":匹配到第一个"就结束了一次匹配。不会继续向后匹配。
const getClassUrl = async () => {
	let html = await requestPromise(httpUrl)
	let reg = /<span class="search-index-L">类型(.*?)<div class="grid-12x">/gis
	let fin = reg.exec(html)[1]
	let reg1 =
		/<a href="javascript\:void\(0\);" onclick="location\.href='(.*?)';return false;".*?>(.*?)<\/a>/gis
	let res
	let columList = []
	let PageNumberReg = /<samp>...<\/samp><a href=".*?">(.*?)<\/a>/gis
	while ((res = reg1.exec(fin))) {
		let pageNumber = PageNumberReg.exec(html)
		// (.*?)会作为一个元素存储在res中
		if (pageNumber) {
			let obj = {
				className: res[2],
				url: res[1],
				pageTotal: pageNumber[1],
			}
			if (obj.className !== '全部') {
				columList.push(obj)
			}
		}
	}
	columList.forEach((item) => {
		getPageMoviceUrl(item.url, item.className)
	})
}

getClassUrl()
// 目前只能爬一页的数据
// 通过分类获取页面中的电影链接
const getPageMoviceUrl = async (url, name) => {
	let html = await requestPromise(url)
	let reg =
		/<a class="pic-pack-outer" target="_blank" href="(.*?)" title="(.*?)"><img alt=".*?" src="(.*?)">/gis
	let res
	let moviceUrlList = []

	while ((res = reg.exec(html))) {
		// 改成迭代器性能更好
		moviceUrlList.push({ url: res[1], title: res[2], img: res[3] })
		// await fsDir('./data/movices/' + res[2]) // 创建的文件夹与下面文件添加的路径对不上，都没有创建文件的命令，去掉
	}
	moviceUrlList.forEach((item) => {
		getVideoUrl(item.url, name)
	})
}

// 通过链接获取视频链接
const getVideoUrl = async (url, name) => {
	let html = await requestPromise(url)
	let reg =
		/<h1 class="playerBox-info-name playerBox-info-cnName">(.*?)<\/h1> .*? id="playerBoxIntroCon">(.*?)<\/span>/gis
	let res
	while ((res = reg.exec(html))) {
		let video = { name: res[1], desc: res[2], type: name }
		let strMovice = JSON.stringify(video)
		fsWrite('./data/movices/' + res[1] + '.json', strMovice)
	}
}
