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
	const [mobileOpen, setMobileOpen] = useState(false) // 移动端抽屉
	const config = themeFn(theme) // 获取配置中的对象
	const closeMobile = () => setMobileOpen(false)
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
								<div className='flex items-center'>{item.name}</div>
							</div>
						</div>
						<div
							className={`flex flex-col mt-8 sm:text-xs md:text-xl w-full text-center ${isClick || 'hidden'
								}`}
						>
							{item.children.map((child, index) => (
								<Link
									key={index}
									className={`py-8 px-10 bg-14 border-b-[1px] border-b-white active:${config.hover1}`}
									to={child.path}
									onClick={closeMobile}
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
					onClick={closeMobile}
				>
					<img
						src={item.icon}
						className='md:mr-4 sm:w-20 h-20 md:w-30 md:h-30'
					/>
					<div className='flex items-center'>{item.name}</div>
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
			event: () => {
				// 移动端只关闭抽屉，桌面端隐藏侧边栏
				if (window.innerWidth < 768) {
					setMobileOpen(false)
				} else {
					hideCol(false)
				}
			},
		},
		{
			alt: '黑夜/白天',
			src: config.sunDown,
			event: () => changeWAB(),
		},
	]

	return (
		<div>
			{/* 移动端遮罩 */}
			{mobileOpen ? (
				<div
					className='md:hidden fixed inset-0 bg-black/50 z-[55]'
					onClick={closeMobile}
				/>
			) : null}
			{/* 移动端菜单按钮 */}
			<button
				className='md:hidden fixed top-[14px] left-[14px] z-[70] px-[14px] py-[8px] rounded-full bg-2 text-black text-[13px] shadow-lg'
				onClick={() => setMobileOpen(true)}
			>
				菜单
			</button>

			{show ? (
				<div
					className={`fixed md:static top-0 left-0 z-[60] md:z-40 h-screen w-[240px] md:w-[200px] flex flex-col rounded-none md:rounded-lg md:text-2xl transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
						}`}
					style={{ background: config.bg1 }}
				>
					<div className='flex-auto flex flex-col items-center overflow-y-auto pt-16'>
						<Avatar
							className='mt-24 md:mt-48 flex items-center justify-center'
							size={{ xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100 }}
							icon={<GitlabOutlined />}
						/>
						{_renderDirectory()}
					</div>
					<div className='my-10 flex justify-between mx-8'>
						{littleList.map((item, index) => (
							<img
								key={index}
								alt={item.alt}
								src={item.src}
								className='sm:w-18 h-18 md:w-30 md:h-30 cursor-pointer'
								onClick={item.event}
							/>
						))}
					</div>
				</div>
			) : (
				<Button
					type='dashed'
					shape='circle'
					className='hidden md:block fixed top-1/2 -left-40 w-70 h-70 hover:left-0'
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
