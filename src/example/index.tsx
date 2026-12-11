import { memo } from 'react'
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

const animateEg = [
	'文字雨',
	'圆形立体展览',
	'文字栅格化',
	'滚动时间轴',
	'滚动切图',
	'图层切换文本延迟',
	'图层切换文本延迟GSAP',
	'元素滚动示例GSAP',
	'八边形立体自动展览GSAP',
]
const cssEg = ['毛玻璃', '玻璃反光', '3d图层分层', '菱形相册']
const gameEg = ['消消乐', '飞机大战(简易版)']
const orderEg = ['最小规格算法sku']

const animateList = [
	{ content: <RainText textValue='' /> },
	{
		content: (
			<CircleShow
				widthOuter={500}
				heightOuter={500}
				recyleNum={8}
			/>
		),
	},
	{ content: <ResterizeCanvas /> },
	{ content: <TimeLineImg /> },
	{ content: <ScrollClipPathPage /> },
	{ content: <TogglePageDelayText /> },
	{ content: <ObserverLay /> },
	{ content: <GsapScrollTrigger /> },
	{ content: <Octagonal /> },
]

const cssList = [
	{ content: <AllBoli type='mao' /> },
	{ content: <AllBoli type='pili' /> },
	{ content: <LayerImg /> },
	{ content: <DiamondAlbum /> },
]

const gameList = [{ content: <Crush /> }, { content: <PlaneEnemyBullet /> }]

const orderList = [{ content: <SkuAlgorithmn /> }]

const Example = memo(() => {
	return (
		<Layout>
			<div className='px-[16px] md:px-32 py-16'>
				<CompLayout
					title='动画案例合集：包括定时器，鼠标切换，canvas,gsap'
					itemTitleList={animateEg}
					compList={animateList}
				/>
				<CompLayout
					title='CSS案例合集：'
					itemTitleList={cssEg}
					compList={cssList}
				/>
				<CompLayout
					title='小游戏案例合集：'
					itemTitleList={gameEg}
					compList={gameList}
				/>
				<CompLayout
					title='其它：'
					itemTitleList={orderEg}
					compList={orderList}
				/>
			</div>
		</Layout>
	)
})

export default Example
