const { merge } = require('webpack-merge')
const common = require('./webpack.common')
const path = require('path');
module.exports = merge(common, {
  mode: 'development',
  // 开发工具，开启 source map 编译调试
  devtool: 'eval-cheap-module-source-map',
  cache: {
    type: 'filesystem', // 使用文件缓存
  },
  // 打包入口文件地址
  entry: path.resolve(__dirname, '../index.tsx'),
  output: {
    path: path.resolve(__dirname, "build"),
    filename: "build.[contenthash:10].js",
    publicPath: "/"
  },
  devServer: {
    historyApiFallback: true,
    open: true, // 自动打开浏览器
    hot: true,
    compress: true, // 开启代码压缩
    port: 9000, // 启动得端口
  },
})