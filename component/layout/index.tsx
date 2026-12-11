import { memo, useState, useEffect, useRef } from 'react'
import { ThemeContext } from '@store/context'
import { themeFn } from '@env/index'
import SideColumn from '@component/layout/sideColumn'
import '../../index.scss'
import MoveCircle from '@component/layout/moveCircle'
import MoveStar from '@component/layout/moveStar'
import AiChat from '@component/aiChat'

interface ILayoutProps {
	children?: React.ReactNode
}

const iconUrl = '/asset/image/cursor/bjyxf.ico'
const PageLayout = memo((props: ILayoutProps) => {
	const top = useRef(null)
	const [theme, setTheme] = useState(false)
	const { children } = props
	const [show, setShow] = useState(true)

	const [bg, setBg] = useState('#000')
	const [filterClass, setFilterClass] = useState({
		blur: '',
		brightness: '',
		grayscale: '',
		opacity: '',
		contrast: '',
	})
	// 改变背景的滤镜
	const changeImg = (index: number, value: number) => {
		const blurChoose = [
			'backdrop-blur-none',
			'backdrop-blur-sm',
			'backdrop-blur',
			'backdrop-blur-md',
			'backdrop-blur-lg',
			'backdrop-blur-xl',
			'backdrop-blur-2xl',
			'backdrop-blur-3xl',
		]
		let data = filterClass

		switch (index) {
			case 0:
				data.blur = blurChoose[value / 10]
			case 1:
				data.brightness = `backdrop-brightness-${value}`
			case 2:
				data.grayscale = `backdrop-grayscale${value || '-0'}`
			case 3:
				data.opacity = `opacity-${value}`
			case 4:
				data.contrast = `backdrop-contrast-${value}`
				break
			default:
				break
		}
		setFilterClass(data)
		window.localStorage.setItem('filter', JSON.stringify(data))
	}

	// 加载存储在本地的背景和滤镜
	useEffect(() => {
		const skin = window.localStorage.getItem('skin')
		if (window.localStorage.getItem('filter')) {
			const { blur, brightness, grayscale, opacity, contrast } = JSON.parse(
				window.localStorage.getItem('filter')
			)
			const _filter = {
				blur,
				brightness,
				grayscale,
				opacity,
				contrast,
			}

			setFilterClass(_filter)
		}
		setBg(skin ? skin : '#a0a0a0')
	}, [])

	const sunMoon = themeFn(theme).sunMoon
	return (
		<ThemeContext.Provider value={theme}>
			<div
				style={{ background: `${bg}`, cursor: `url(${iconUrl}),auto` }}
				className={`z-0 imgBg ${sunMoon} relative`}
			>
				{/* 指针尾随 */}
				<div className='absolute z-50 flex items-center pointer-events-none'>
					<MoveCircle />
				</div>

				<div
					className={`${filterClass.blur} ${filterClass.brightness} ${filterClass.grayscale} ${filterClass.opacity} ${filterClass.contrast} flex`}
				>
					<SideColumn
						sendBg={(colors: string) => {
							window.localStorage.setItem('skin', `${colors}`)
							setBg(colors)
						}}
						changeImg={(index: number, value: number) =>
							changeImg(index, value)
						}
						changeWAB={() => setTheme(!theme)}
						hideCol={(show) => setShow(show)}
						show={show}
					/>
					<div
						ref={top}
						id='top'
						className="flex-1 min-w-0 flex flex-col h-screen overflow-y-scroll overflow-x-scroll"
					>
						{children}
					</div>
					<div
						className={`rounded-full p-8 fixed right-10 bottom-10 ${sunMoon} z-50`}
						onClick={() => (top.current.scrollTop = 0)}
					>
						顶部
					</div>
				</div>
				{/* 全局 AI 客服，除开场页和登录页外所有页面可用 */}
				<AiChat />
			</div>
		</ThemeContext.Provider>
	)
})
export default PageLayout
