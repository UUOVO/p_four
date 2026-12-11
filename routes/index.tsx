// 路由表
import { createBrowserRouter } from 'react-router-dom'
import Home from '@/home/index'
import Works from '@/works/index'
import About from '@/about/index'
import Example from '@/example'
import Permissions from '@/permissions'
import Statistic from '@/statistics'
import Steer from '@/steer'
import LoginComp from '@/login/login'
import Login from '@/login'
import Search from '@/comp/search'
import Card from '@/comp/card'
import Bar from '@/comp/bar'
import Selector from '@/comp/selector'
import NotFound from '@/notFound'
import TextDemo from '@component/textDemo/primaryText'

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
