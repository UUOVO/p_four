import { Link } from 'react-router-dom'
import { memo, useState, useContext } from 'react'
import { Avatar, Button } from 'antd'
import { GitlabOutlined } from '@ant-design/icons'
import ColorsPop from '@component/Poopup/colorsPopup'
import SettingPopup from '@component/Poopup/settingPopop'
import { ThemeContext } from '@store/context'
import { themeFn } from '@env/index'

interface sideColumnProps {
	show: boolean
	sendBg: (colors: string) => void
	changeImg: (index: number, value: number) => void
	changeWAB: () => void
	hideCol: (show: boolean) => void
}

const SideColumn = memo<sideColumnProps>((props) => {
	const theme = useContext(ThemeContext)
	const { show, sendBg, changeImg, changeWAB, hideCol } = props
	const [colorOpen, setColorOpen] = useState(false) // 控制皮肤弹窗的打开
	const [settingOpen, setSettingOpen] = useState(false) // 控制设置弹窗的打开
	const [isClick, setIsClick] = useState(false) //
	const config = themeFn(theme) // 获取配置中的对象
	const directoryList = [
		// 侧边栏页面路径列表
		{ name: '首页', icon: config.home, path: '/home' },
		{ name: '作品集', icon: config.example, path: '/works' },
		{ name: '可视化', icon: config.statistics, path: '/statistics' },
		{
			name: '组件',
			icon: config.comp,
			path: '/comp',
			children: [
				{
					name: '卡片布局',
					path: '/comp/card',
				},
				{
					name: '操作条',
					path: '/comp/bar',
				},
				{
					name: '搜索组件',
					path: '/comp/search',
				},
				{
					name: '分页器',
					path: '/comp/selector',
				},
			],
		},
		{ name: '关于', icon: config.about, path: '/about' },
	]

	// 侧边栏的页面渲染
	const _renderDirectory = () => {
		return directoryList.map((item, key) => {
			if (item.path === '/comp') {
				return (
					<div key={key}>
						<div
							className={`my-8 w-full flex flex-col overflow-hidden active:${config.hover1
								} ${isClick ? 'pt-8' : 'py-8'}`}
							onClick={() => setIsClick(!isClick)}
						>
							<div className='flex flex-nowrap justify-center'>
								<img
									src={item.icon}
									className='sm:w-20 h-20 md:w-30 md:h-30 md:mr-4'
								/>
								<div className='hidden md:block'>{item.name}</div>
							</div>
						</div>
						<div
							className={`flex flex-col mt-8 sm:text-xs md:text-xl md:w-[200px] text-center ${isClick || 'hidden'
								}`}
						>
							{item.children.map((child, index) => (
								<Link
									key={index}
									className={`py-8 px-10 bg-14 border-b-[1px] border-b-white active:${config.hover1}`}
									to={child.path}
								>
									{child.name}
								</Link>
							))}
						</div>
					</div>
				)
			}
			return (
				<Link
					key={key}
					className={`my-8 w-full flex flex-nowrap justify-center overflow-hidden active:${config.hover1} py-8`}
					to={item.path}
				>
					<img
						src={item.icon}
						className='md:mr-4 sm:w-20 h-20 md:w-30 md:h-30'
					/>
					<div className='hidden md:block'>{item.name}</div>
				</Link>
			)
		})
	}

	// 底部按钮的列表
	const littleList = [
		{
			alt: '皮肤按钮',
			src: config.pifu,
			event: () => setColorOpen(!colorOpen),
		},
		{
			alt: '设置按钮',
			src: config.setting,
			event: () => setSettingOpen(!settingOpen),
		},
		{
			alt: '用户按钮',
			src: config.user,
			event: () => { },
		},
		{
			alt: '隐藏按钮',
			src: config.hide,
			event: () => hideCol(false),
		},
		{
			alt: '黑夜/白天',
			src: config.sunDown,
			event: () => changeWAB(),
		},
	]

	return (
		<div>
			{show ? (
				<div
					className='sm:w-96 md:w-[200px] h-screen flex flex-col rounded-lg md:text-2xl z-40'
					style={{ background: config.bg1 }}
				>
					<div className='flex-auto flex flex-col items-center'>
						<Avatar
							className='mt-48 flex items-center justify-center'
							size={{ xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100 }}
							icon={<GitlabOutlined />}
						/>
						{_renderDirectory()}
					</div>
					<div className='my-10 md:flex md:justify-between md:mx-8'>
						{littleList.map((item, index) => (
							<img
								key={index}
								alt={item.alt}
								src={item.src}
								className='sm:w-18 h-18 md:w-30 md:h-30'
								onClick={item.event}
							/>
						))}
					</div>
				</div>
			) : (
				<Button
					type='dashed'
					shape='circle'
					className='fixed top-1/2 -left-40 w-70 h-70 hover:left-0'
					onClick={() => hideCol(true)}
				>
					侧边栏
				</Button>
			)}
			<ColorsPop
				open={colorOpen}
				close={(value: number) => setColorOpen(!!value)}
				chanceBG={(colors: string) => {
					sendBg(colors)
					setColorOpen(false)
				}}
			/>
			<SettingPopup
				settingOpen={settingOpen}
				close={(value: number) => setSettingOpen(!!value)}
				sendImgChange={(index: number, value: number) =>
					changeImg(index, value)
				}
			/>
		</div>
	)
})

export default SideColumn
