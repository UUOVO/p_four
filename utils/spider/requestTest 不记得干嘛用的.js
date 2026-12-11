import http from 'http'
import fs from 'fs'
import cheerio from 'cheerio'

const wz = 'http://news.baidu.com/' //网址

// var strHtml = ''
// var results = []
// http.get(wz, function (res) {
// 	res.on('data', function (chunk) {
// 		strHtml += chunk
// 	})
// 	res.on('end', function () {
// 		var $ = cheerio.load(strHtml)

// 		$('#channel-all li').each((item, i) => {
// 			console.log($(item).text())
// 		})
// 	})
// })

function saveImage(imageUrl) {
	http.get(imageUrl, function (res) {
		res.setEncoding('binary') //二进制(binary)

		var imageData = ''
		res
			.on('data', function (data) {
				//图片加载到内存变量
				imageData += data
			})
			.on('end', function () {
				//加载完毕保存图片
				if (!fs.existsSync('./images')) {
					fs.mkdirSync('./images')
				}
				fs.writeFile(
					'images/' + Math.random() + '.png',
					imageData,
					'binary',
					function (error) {
						//以二进制格式保存
						if (error) throw err
						console.log('保存成功')
					}
				)
			})
	})
}

saveImage(
	'https://inews.gtimg.com/om_bt/OfeOoA0HB5tqCi_wE5ZRKCwIRFgbSSLdW3XPS631VN4ZgAA/1000'
)
