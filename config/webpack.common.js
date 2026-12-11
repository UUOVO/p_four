const path = require('path')
const htmlWebpackPlugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const WebpackBar = require('webpackbar')
const CopyWebpackPlugin = require('copy-webpack-plugin')

module.exports = {
	module: {
		rules: [
			{
				test: /\.(ts|tsx)$/,
				use: {
					loader: 'babel-loader',
					options: {
						presets: [
							['@babel/preset-react', { runtime: 'automatic' }],
							'@babel/preset-typescript',
						],
					},
				},
			},
			// sass | css
			{
				test: /\.(css|scss)$/,
				use: [
					{
						loader: MiniCssExtractPlugin.loader,
					},
					'css-loader',
					'postcss-loader',
					{
						loader: 'sass-loader',
						options: {
							sassOptions: {
								javascriptEnabled: true,
								silenceDeprecations: ['legacy-js-api'],
							},
						},
					},
				],
			},
			// 图片
			{
				test: /\.(png|jpe?g|svg|gif|ico)$/,
				type: 'asset/image',
				parser: {
					dataUrlCondition: {
						// 模块小于maxSize，会被作为Base64编码得字符串注入到包中，
						// 否则模块文件会被生成到输出得目标目录中
						maxSize: 1 * 1024,
					},
				},
			},
			// 字体
			{
				test: /\.(eot|ttf|woff|woff2)$/,
				type: 'asset/resource',
				generator: {
					filename: 'fonts/[hash][ext][query]',
				},
			},
		],
	},
	plugins: [
		new htmlWebpackPlugin({
			// 配置网页
			filename: 'index.html',
			template: path.resolve(__dirname, '../public/index.html'),
			favicon: path.join(__dirname, '../public/favicon.ico'),
		}),
		// 开启压缩css插件
		new MiniCssExtractPlugin({
			filename: 'asset/[name].css',
		}),
		// 拷贝 public/asset 下的图片等静态资源到打包目录，保证生产环境图片可访问
		new CopyWebpackPlugin({
			patterns: [
				{
					from: path.resolve(__dirname, '../public/asset'),
					to: 'asset',
				},
			],
		}),
		// 编译进度条
		new WebpackBar({
			color: 'green', // 进度条颜色
			basic: false,
		}),
	],
	// 配置别名
	resolve: {
		extensions: ['.js', '.tsx', '.ts'],
		alias: {
			'@': path.resolve(__dirname, '../src'),
			'@component': path.resolve(__dirname, '../component'),
			'@utils': path.resolve(__dirname, '../utils'),
			'@asset': path.resolve(__dirname, '../public/asset'),
			'@store': path.resolve(__dirname, '../store'),
			'@route': path.resolve(__dirname, '../routes'),
			'@env': path.resolve(__dirname, '../env'),
		},
		mainFiles: ['index'],
	},
}
