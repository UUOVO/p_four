const TerserPlugin = require("terser-webpack-plugin")
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin')
const { merge } = require('webpack-merge')
const common = require('./webpack.common')
const path = require('path')

module.exports = merge(common,{
  mode: 'production',
   // 打包入口文件地址
  entry: path.resolve(__dirname, '../index.tsx'),
  output: {
    // 打包输出的名字
    filename: '[name]-[contenthash:8].js',
    // 输出地址
    path: __dirname + '/../dist',
    // 资源根路径，部署到 Vercel 根域名时保证深层路由刷新后资源仍可访问
    publicPath: '/',
    // 清除之前的打包文件
    clean: true
  },
  optimization: {
    minimizer: [
      // webpack5 自带得压缩js
      new TerserPlugin({
        parallel: 4, // 并发数量 
        terserOptions: {
          parse: {
            ecma: 8,
          },
          compress: {
            ecma: 5,
            warnings: false,
            comparisons: false,
            inline: 2,
          },
          mangle: {
            safari10: true,
          },
          output: {
            ecma: 5,
            comments: false,
            ascii_only: true,
          }
        }
      }),
      new CssMinimizerPlugin({
        parallel: 4,
      })
    ]
  }
})