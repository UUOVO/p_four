import ServerApp from "./simple_server.js"

let serverRqquest = new ServerApp()

serverRqquest.staticPath = "/abc"
serverRqquest.on('^/$', (req, res) => {
  res.end("<h1>首页</h1><img src='./abc/bg-1.jpg'>")
})

serverRqquest.on('/gnxw/(.*)', (req, res) => {
  if(req.pathObj.base == "index") {
    res.end("国内新闻")
 } else {
   res.end("首页的其他页面")
 }
})
serverRqquest.on('/movices', (req,res) => {
  let movices = [{
    name: '长空之王',
    desc: '试飞员的故事',
    author: '胡军、王一博',
    list: ['a','b','c']
  },{
    name: '热烈',
    desc: '由街舞引申的关于梦想和青春的故事',
    author: '王一博',
    list: [{
      name: 'vv',
      sex: 'f'
    },{
      name: 'rr',
      sex: 'w'
    },{
      name: 'uu',
      sex: 'w'
    }]
  }]
  let index = req.pathObj.base
  res.render(movices[index], `./template/index${index}.html`)
})


serverRqquest.run(3000, () => {
  // 启动端口号成功时触发
  console.log("服务器启动成功")
})