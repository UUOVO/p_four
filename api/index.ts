// 二次封装请求拦截器和响应拦截器
import axios from 'axios'
import nprogress from "nprogress"
import "nprogress/nprogress.css";
import cors from 'cors'

// 创建axios实例
const requests = axios.create({
	baseURL: '/api',
	timeout: 5000,
})

requests.interceptors.request.use(cors())
// 请求拦截器
requests.interceptors.request.use((config) => {
	// 如果有要判断用户登录或者游客临时登录需要token时这里处理
	nprogress.start()
	return config
})

//响应拦截器
requests.interceptors.response.use(
	(response) => {
		//响应成功的回调
		nprogress.done()
		return response.data
	},
	(error) => {
		// 响应失败的回调
		return Promise.reject(error)
	}
)

export default requests
