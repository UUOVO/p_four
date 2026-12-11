import fs from "fs"

// 封装读取的操作
export const fsRead = (url) => {
	return new Promise((resolve, reject) => {
		fs.readFile(url, {flag: 'r', encoding: "utf-8"}, (err, data) => {
			if(!err) {
				resolve(data)
			} else {
				reject(err)
			}
		})
	})
} 
// fsRead("文件地址").then((res) => console.log(res))
// 封装写入的操作
export const fsWrite = (url, data) => {
	return new Promise((resolve, reject) => {
		fs.writeFile(url, data, {flag: 'a', encoding: 'utf-8' }, (err) => {
			if(!err) {
				resolve()
			} else {
				reject(err)
			}
		})
	})
}
// 封装创建目录的函数
export const fsDir = (url) => {
	return new Promise((resolve, reject) => {
		fs.mkdir(url, (err) => {
			if(!err) {
				resolve()
			}
		})
	}) 
}
