// http请求
import http from "http"

// 原生js爬虫

http.get('http://www.baidu.com', (response) => {
  response.setEncoding('utf8') // 设置编码
  response.on('data', (res) => { // 监听数据是否加载成功
    console.log(res)
  })
})