// 路由表
import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Login from '@/login'

// 页面按需加载，首屏只加载入口页
const Home = lazy(() => import('@/home/index'))
const Works = lazy(() => import('@/works/index'))
const About = lazy(() => import('@/about/index'))
const Example = lazy(() => import('@/example'))
const Permissions = lazy(() => import('@/permissions'))
const Statistic = lazy(() => import('@/statistics'))
const Steer = lazy(() => import('@/steer'))
const LoginComp = lazy(() => import('@/login/login'))
const Search = lazy(() => import('@/comp/search'))
const Card = lazy(() => import('@/comp/card'))
const Bar = lazy(() => import('@/comp/bar'))
const Selector = lazy(() => import('@/comp/selector'))
const NotFound = lazy(() => import('@/notFound'))
const TextDemo = lazy(() => import('@component/textDemo/primaryText'))

const routes = [
	{
		path: '',
		element: <Login />,
	},
	{
		path: '/home',
		name: 'Home',
		element: <Home />,
	},
	{
		path: '/works',
		name: 'Works',
		element: <Works />,
	},
	{
		path: '/about',
		name: 'About',
		element: <About />,
	},
	{
		path: '/comp',
		name: 'Comp',
		children: [
			{ path: 'card', element: <Card /> },
			{ path: 'bar', element: <Bar /> },
			{ path: 'search', element: <Search /> },
			{ path: 'selector', element: <Selector /> },
			{ path: 'primaryText', element: <TextDemo /> },
		],
	},
	{
		path: '/statistics',
		name: 'Statistic',
		element: <Statistic />,
	},
	{
		path: '/steer',
		name: 'Steer',
		element: <Steer />,
	},
	{
		path: '/example',
		name: 'Example',
		element: <Example />,
	},
	{
		path: '/permissions',
		name: 'Permissions',
		element: <Permissions />,
	},
	{
		path: '/loginPage',
		name: 'Login',
		element: <LoginComp />,
	},
	{
		path: '/*',
		element: <NotFound />,
	},
]

const router = createBrowserRouter(routes)

export default router
