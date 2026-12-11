// 封装搭建服务器的类
import http from "http"
import fs from "fs"
import path from "path"

class ServerApp {
  constructor() {
    // 创建server服务器对象
    this.server = http.createServer()
    this.reqEvent = {}
    // 暴露目录名：可以让人修改，但实际上不管怎么改都是使用static这个目录，做到混淆他人获取信息
    this.staticPath = "/static"
    // 监听对当前服务器对象的请求
    this.server.on('request', (req,res) => {
      // 解析路径
      let pathObj = path.parse(req.url)
      req.pathObj = pathObj
      let resState = false
      // 循环匹配正则路径
      res.render = render
      res.setHeader("Content-Type", "text/html;charset=UTF-8")
      for(let key in this.reqEvent) {
        let regStr = key
        let reg = new RegExp(regStr, 'igs')
        if(reg.test(req.url)) {
          this.reqEvent[key](req, res)
          resState = true
          break
        }
      }


      // if( pathObj.dir in this.reqEvent) {
      //   
      //   req.pathObj = pathObj
      //   this.reqEvent[pathObj.dir](req,res)
        
      // } else 
      if(!resState) {
        if (pathObj.dir == this.staticPath){// 静态目录
          res.setHeader("Content-Type", this.getContentType(pathObj.ext))
          let rs = fs.createReadStream('./static/' + pathObj.base)
          rs.pipe(res)
        } else {
          res.setHeader("Content-Type", "text/html;charset=UTF-8")
          res.end('<h1>404页面找不到！</h1>')
        }
      }
    })
  }
  on (url, fn) {
    this.reqEvent[url] = fn
  }
  run (port,callback) {
    this.server.listen(port,callback)
  }
  getContentType(extName) {
    switch(extName) {
      case ".jpg": 
        return "image/jpeg"
      case ".html":
        return "text/html;charset=utf-8"
      case ".js":
        return "text/javascript;charset=utf-8"
      case ".json":
        return "text/json;charset=utf-8"
      case ".gif":
        return "image/gif"
      case ".css":
        return "text/css"
    }
  }
}

// 渲染函数，将模板与内容拼接起来
// 这里不能由箭头函数的形式写渲染函数，会把this指向外部
function render(options, path) {
  fs.readFile(path,{encoding: "utf-8", flag: "r"},(err,data) => {
    // 这里使用箭头函数，使this指向调用的res
    if(err){
      console.log(err)
    }else {
      // 匹配普通的变量，并且替换内容
      data = replaceArr(data,options)
      data = replaceVAr(data,options)
      this.end(data)
    }
    
  })
}

function replaceVAr(data,options) {
  let reg = /\{\{(.*?)\}\}/igs
  let result;
  while(result = reg.exec(data)) {
    // 去除key两边的空白字符，并拿到key
    let strKey = result[1].trim()
    let strValue = eval('options.' + strKey) // 如果是数组对象的改这里使用eval，不是直接options[strKey]
    data = data.replace(result[0],strValue)
  }
  return data
}

function replaceArr(data,options) {
  // 匹配循环的变量，并且替换循环的内容
  let listreg = /\{\%for \{(.*?)\} \%\}(.*?)\{\%endfor\%\}/igs
  let listResult;
  while(listResult = listreg.exec(data)) {
    let list = listResult[1].trim()
    let listValue = options[list]
    let listStr = ''
    listValue.forEach((item,index) => {
      // 替换每一项内容的变量
      console.log(item)
      listStr = listStr + replaceVAr(listResult[2], {"item":item})
    })
    data = data.replace(listResult[0],listStr)
  }
  return data

}

 export default ServerApp
