import { memo, useState } from 'react'
import Layout from '@component/layout'
import CompLayout from './compLayout'
import RainText from '@component/example/RainText'
import CircleShow from '@component/example/circle3DExhibition'
import ResterizeCanvas from '@component/example/resterizeCanvas'
import TimeLineImg from '@component/example/timeLineImg'
import ScrollClipPathPage from '@component/example/scrollClipPathPage'
import TogglePageDelayText from '@component/example/togglePageDelayText'
import ObserverLay from '@component/example/toglePageDelayTextOberser'
import AllBoli from '@component/imageEffect/allBoli'
import LayerImg from '@component/imageEffect/3dLayerImg'
import { DiamondAlbum } from '@component/example/diamondAlbum'
import Crush from '@component/game/Crush'
import PlaneEnemyBullet from '@component/game/planeEnemyBullet'
import SkuAlgorithmn from '@component/example/skuAlgorithm'
import GsapScrollTrigger from '@component/example/GsapScrollTrigger'
import Octagonal from '@component/example/octagonal3DExhibition'

const Example = memo(() => {
	const animateEg = [
		'文字雨',
		'圆形立体展览',
		'文字栅格化',
		'滚动时间轴',
		'滚动切图',
		'图层切换文本延迟',
		'图层切换文本延迟GSAP',
		'元素滚动示例GSAP',
		'八边形立体自动展览GSAP'
	]
	const cssEg = ['毛玻璃', '玻璃反光', '3d图层分层', '菱形相册']
	const gameEg = ['消消乐', '飞机大战(简易版)']
	const orderEg = ['最小规格算法sku']

	const [animateList, setAnimateList] = useState([
		{
			content: <RainText textValue='' />,
			hide: false,
		},
		{
			content: (
				<CircleShow
					widthOuter={500}
					heightOuter={500}
					recyleNum={8}
				/>
			),
			hide: false,
		},

		{
			content: <ResterizeCanvas />,
			hide: false,
		},
		{
			content: <TimeLineImg />,
			hide: false,
		},
		{
			content: <ScrollClipPathPage />,
			hide: false,
		},
		{
			content: <TogglePageDelayText />,
			hide: false,
		},
		{
			content: <ObserverLay />,
			hide: false,
		},
		{
			content: <GsapScrollTrigger />,
			hide: false,
		}, {
			content: <Octagonal />,
			hide: false,
		}

	])

	const [cssList, setCssList] = useState([
		{
			content: <AllBoli type='mao' />,
			hide: false,
		},
		{
			content: <AllBoli type='pili' />,
			hide: false,
		},
		{
			content: <LayerImg />,
			hide: false,
		},
		{
			content: <DiamondAlbum />,
			hide: false,
		}
	])

	const [gameList, setGameList] = useState([
		{
			content: <Crush />,
			hide: false,
		},
		{
			content: <PlaneEnemyBullet />,
			hide: false,
		},
	])
	const [orderList, setOrderList] = useState([
		{
			content: <SkuAlgorithmn />,
			hide: false,
		},
	])

	const onchange = (
		index: number,
		list: Array<{ content: React.JSX.Element; hide: boolean }>,
		type: number
	) => {
		const _list = list.map((item, i) => {
			if (i === index) item.hide = !item.hide
			return item
		})

		if (!type) {
			setAnimateList(_list)
		} else if (type === 1) {
			setCssList(_list)
		} else if (type === 2) {
			setGameList(_list)
		} else if (type === 3) {
			setOrderList(_list)
		}
	}

	return (
		<Layout>
			<div className='px-32 py-16'>
				<CompLayout
					title='动画案例合集：包括定时器，鼠标切换，canvas,gsap'
					itemTitleList={animateEg}
					compList={animateList}
					change={(index) => onchange(index, animateList, 0)}
				/>
				<CompLayout
					title='CSS案例合集：'
					itemTitleList={cssEg}
					compList={cssList}
					change={(index) => onchange(index, cssList, 1)}
				/>
				<CompLayout
					title='小游戏案例合集：'
					itemTitleList={gameEg}
					compList={gameList}
					change={(index) => onchange(index, gameList, 2)}
				/>
				<CompLayout
					title='其它：'
					itemTitleList={orderEg}
					compList={orderList}
					change={(index) => onchange(index, orderList, 3)}
				/>
			</div>
		</Layout>
	)
})

export default Example
