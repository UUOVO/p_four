// echarts.min.js 自选一部分图形的，体积小，范围有限
// echarts 全部echarts的集合和功能， 练习时使用，范围大，体积大

import * as echarts from "echarts"
import Layout from '@component/layout'
import { memo} from 'react'
import EchartBar from './echartBar'
import EchartsPie from './echartsPie'
import VisualizationBar from './visualizationBar'
import VisualizationSeamlessScroll from './VisualizationSeamlessScroll'
import VisualizationLine from './visualizationLine'
import VisualizationDoalAxis from './visualizationDoalAxis'
import VisualizationAnnular from './visualizationAnnular'
import VisualizationAnnularRace from './visualizationAnnularRace'
import VisualizationSacnRadix from './visualizationSacnRadix'
import VisualizationPie from './visualizationPie'
import VisualizationPieANDBar from './visualizationPieANDBar'
import VisualizationPyramid from './visualizationPyramid'
import VisualizationDynamicLine from './visualizationDynamicLine'
import VisualizationCirclePie from './visualizationCirclePie'
import VisualizationPeoplePerson from './visualizationPeoplePerson'
import VisualizationRadar from './visualizationRadar'
import VisualizationWordClound from './visualizationWordClound'
import VisualizationDynamicList from "./VisualizationDynamicList"
import VisualizationScrollArea from "./visualizationScrollArea"
import VisualizationAnnularRainbow from "./visualizationAnnularRainbow"
import VisualizationDashboard from "./visualizationDashboard"
import VisualizationLiquid from "./visualizationLiquid"
import VisualizationCircleInCircle from "./visualizationCircleInCircle"
import "./index.scss"
import Visualization3DBar from "./visualization3DBar"
import Visualization3DPictorialBar from "./visualization3DPictorialBar"

const echartBGBar = "/asset/image/bg-bar.webp" 
const echartBG = "/asset/image/statistic/bg.png" 
const pinion = "/asset/image/statistic/pinion.webp"
const circle2 = "/asset/image/statistic/circle-2.webp"
const bottom3 = "/asset/image/statistic/bottom3.gif"
// 放置各种echarts图
const Statistic = memo(() => {
	return (
		<Layout>
			<div className='flex flex-col h-screen w-full overflow-scroll' style={{background: `url(${echartBG})`, backgroundSize: '100% 100%'}}>
				<p className='w-full my-10 text-2xl text-center'>可视化应用</p>
				<p className='md:hidden text-[12px] opacity-60 px-[16px] text-center'>内容较多，手机端建议横屏或左右滑动查看</p>
				<div className='w-full flex justify-around my-10 flex-wrap'>
				<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 3D金字塔*/}
						<Visualization3DPictorialBar width={550}  echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 3D柱状图*/}
						<Visualization3DBar width={550}  echarts={echarts}/>
					</div>
					<div className='my-10 relative' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 圆环套圆环*/}
						<div className="absolute top-76 left-[102px] w-[170px] h-[170px] flex justify-center animationM z-10"><div className="circle1" /></div>
						<div className="absolute top-[94px] left-[120px] w-[133px] h-[133px] flex justify-center animationR z-10"><div className="circle1 circle2" /></div>
						<div className="absolute circle2" />
						<VisualizationCircleInCircle width={350}  echarts={echarts} />
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 水球图*/}
						<VisualizationLiquid width={350}  echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 仪表盘*/}
						<VisualizationDashboard width={350}  echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 彩虹轨道*/}
						<VisualizationAnnularRainbow width={350}  echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 多彩轮播面积*/}
						<VisualizationScrollArea width={450}  echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 动态列表*/}
						<VisualizationDynamicList width={450}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 闪动云 */}
						<VisualizationWordClound width={350} echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 雷达图 */}
						<VisualizationRadar width={350} echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: `no-repeat bottom/60% url(${bottom3})`}}>
						{/* 人员占比 */}
						<VisualizationPeoplePerson width={350} echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: `no-repeat center/100% url(${circle2})`}}>
						{/* 环形饼图 */}
						<VisualizationCirclePie width={350} echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 柱状图 */}
						<VisualizationBar width={400} echarts={echarts}/> 
					</div>
					<div className='my-10' style={{backgroundColor: 'rgba(0,0,0,0.4)'}}>
						{/* 无缝滚动 */}
						<VisualizationSeamlessScroll width={400}/>
					</div>
					<div className='my-10' style={{backgroundColor: 'rgba(0,0,0,0.4)'}}>
						{/* 正负双轴柱状图 */}
						<VisualizationDoalAxis width={650} echarts={echarts}/>
					</div>
					<div className='my-10' style={{backgroundColor: 'rgba(0,0,0,0.4)'}}>
						{/* 滚动平滑折线图 */}
						<VisualizationLine width={650} echarts={echarts}/>
					</div>
					<div className='my-10' style={{backgroundColor: 'rgba(0,0,0,0.4)'}}>
						{/* 环形气泡图 */}
						<VisualizationAnnular width={350} echarts={echarts}/>
					</div>
					<div className='my-10' style={{backgroundColor: 'rgba(0,0,0,0.4)'}}>
						{/* 环形跑道图 */}
						<VisualizationAnnularRace width={350} echarts={echarts}/>
					</div>
					<div className='my-10' style={{backgroundColor: 'rgba(0,0,0,0.4)'}}>
						{/* 扫描气泡图 */}
						<VisualizationSacnRadix width={350} echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: `no-repeat center/100% url(${pinion})`}}>
						{/* 旋转多彩图 */}
						<VisualizationPie width={350} echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 柱饼组合联动 */}
						<VisualizationPieANDBar width={500} echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 金字塔趋势 */}
						<VisualizationPyramid width={500} echarts={echarts}/>
					</div>
					<div className='my-10' style={{background: 'rgba(0,0,0,0.4)'}}>
						{/* 动态折线图 */}
						<VisualizationDynamicLine width={500} echarts={echarts}/>
					</div>
				</div>
				<p className='w-full my-10 text-2xl text-center'>普通应用</p>
				<div className='flex items-center justify-around'>
					<div className='ml-5' style={{background: `url(${echartBGBar})`}}><EchartBar echarts={echarts}/></div>
					<div><EchartsPie echarts={echarts}/></div>
				</div>
			</div>
		</Layout>
	)
})

export default Statistic