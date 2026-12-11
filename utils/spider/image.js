// 实战： 抓取百度图片（没成功）
// 由于百度的图片网页是由js完成的，获取是拿到的是js代码，不能直接解析
import request from 'request'
import iconv from 'iconv-lite'
import cheerio from 'cheerio'
import fs from 'fs'

const host = 'https://image.baidu.com'
const url =
	'/search/index?tn=baiduimage&ct=201326592&lm=-1&cl=2&ie=utf8&word=%E5%9B%BE%E7%89%87&fr=ala&ala=1&alatpl=normal&pos=0&dyTabStr=MCwzLDEsMiwxMyw3LDYsNSwxMiw5'
const encode = encodeURI(host + url) // 存在中文，需要进一步编码

let headers = {
	// 跳过百度的安全验证
	'content-type': 'text/javascript; charset=utf-8',
	accept: 'application/json;charset=UTF-8',
	host: 'image.baidu.com',
	'user-agent':
		'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36 Edg/129.0.0.0',
	'accept-encoding': '', // 这里设置为gzip会导致乱码，解决：留空，让nodejs使用默认编码
	cookie:
		"BAIDUID=AFB97107CCA659D7949C7BF2F6FBAC37:FG=1; BAIDUID_BFESS=AFB97107CCA659D7949C7BF2F6FBAC37:FG=1; BIDUPSID=AFB97107CCA659D7949C7BF2F6FBAC37; PSTM=1726814206; ZFY=Fh0L3IWAdwL551Ec7SdvlJc487ALuwklCD7ArsVuZPw:C; BDRCVFR[77Ms7oRaB-6]=mk3SLVN4HKm; H_PS_PSSID=60273_60360_60599_60721_60748_60786_60824_60784; delPer=0; PSINO=6; BA_HECTOR=04258h05a5ah2l0l25008h8k2c6m521jf46g31v; BDRCVFR[k-3xBxsWSJs]=mk3SLVN4HKm; BDRCVFR[dG2JNJb_ajR]=mk3SLVN4HKm; BDRCVFR[-pGxjrCMryR]=mk3SLVN4HKm; H_WISE_SIDS=60273_60360_60599_60721_60748_60786_60824_60784; BDRCVFR[Txj84yDU4nc]=mk3SLVN4HKm; cleanHistoryStatus=0; BDORZ=B490B5EBF6F3CD402E515D22BCDA1598; BDRCVFR[tox4WRQ4-Km]=mk3SLVN4HKm; BDRCVFR[A24tJn4Wkd_]=mk3SLVN4HKm; userFrom=null; ab_sr=1.0.1_MWM3NDMwNzM1ODFkOGIyNDlmNjBiZmNlN2Y5NjFhMTU2ZWRmYzYxZjMzMmNhZjBkNTkzZDRiMjY4MzFjNDg1N2Q4NjMyMjQ3MDUwM2NhMmU0M2RlZmI5YWI2NGZhNTcwZTY4YmRhZjVmZDg3NWEyMzA2OGFmNmZmZmRmYTZjNzg0YWM0NjYzN2YzNjgxOTYxYjU0OTI0MjY1YWQ5ZmRhYg==; indexPageSugList=%5B%22image%22%2C%22Package%20subpath%20'.%2Flib%2Fapi%2Ftraversing'%20is%20not%20defined%20by%20%5C%22exports%5C%22%22%5D",
}

// 封装到requestPromise函数中
const requestPromise = (url) => {
	return new Promise((resolve, reject) => {
		request(
			url,
			{ encoding: null, headers: headers },
			(error, response, body) => {
				console.log(response.statusCode)

				if (response.statusCode === 200) {
					const bufs = iconv.decode(body, 'utf-8') // 使用方式：iconv.decode(body,原网站编码格式)
					const html = bufs.toString('utf8') // 然后使用toString方法指定编码
					resolve(html) // 如果没成功需要把网站的默认用法去掉，在请求时使用{encoding: null}
				} else {
					reject(error)
				}
			}
		)
	})
}

const getList = async (url) => {
	const html = await requestPromise(url)
	let code = html.match(/^app(.*)/g)
	console.log(code) // 正则匹配不成功
	// $(
	// 	'#imgid > div > ul > li:nth-child(1) > div > div.imgbox-border > a > img'
	// ).each((i, item) => {
	// 	console.log($(item).attr('src'))
	//       getMoviceDetail($(item).attr('href'))
	// })
}
getList(encode)

// 获取那一页中所有的详情页数据
// const getMoviceDetail = async (url) => {
//   const html = await requestPromise(host+url)
//   const $ = cheerio.load(html)
//   // 快捷获取选择器：可以通过页面选择dom，然后在该位置的元素中右键复制 --- 复制selector
//   const image = {
//     image: $('#imgid > div:nth-child(1) > ul > li:nth-child(1) > div.imgbox > div.imgbox-border > a > img').attr('src'),
//   }
//   // 保存到某个地方
//   // fs.appendFile('./public/index.js', JSON.stringify(movice), (err) => {

//   // });
//   console.log(image)
// }

// js做不到，python或搭建服务器可
