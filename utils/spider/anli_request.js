// request请求封装了http请求

import request from "request"

request('http://www.baidu.com', (error, response, body) => {
  console.log('error: ',error)
  console.log('statusCode: ', response && response.statusCode)
  console.log('body: ',body)
})


// 爬虫步骤
// 访问服务器  -->  下载页面(请求成功就到这步)  --> 分析页面（取原网站分析）  --> 提取信息  --> 保存数据