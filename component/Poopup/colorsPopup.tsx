import { memo, useState } from 'react'
import ImgCrop from 'antd-img-crop'
import { Upload, UploadFile } from 'antd'
import CommonPop from './commonPop'

interface ColorsPop {
	open: boolean // 是否打开弹窗
	chanceBG: (color: string) => void // 控制背景颜色改变的函数
	close: (value: number) => void
}

// 渐变数组
const ColorsGradientList = [
	{ color1: '#F40076', color2: '#DF98FA' },
	{ color1: '#F06966', color2: '#FAD6A6' },
	{ color1: '#FF0076', color2: '#590FB7' },
	{ color1: '#9055FF', color2: '#13E2DA' },
	{ color1: '#0B63F6', color2: '#003CC5' },
	{ color1: '#D6FF7F', color2: '#00B3CC' },
	{ color1: '#E233FF', color2: '#FF6B00' },
	{ color1: '#DF98FA', color2: '#9055FF' },
	{ color1: '#ED7B84', color2: '#9055FF' },
	{ color1: '#402565', color2: '#30BE96' },
	{ color1: '#402662', color2: '#3900A6' },
	{ color1: '#F14658', color2: '#DC2537' },
	{ color1: '#F40076', color2: '#342711' },
	{ color1: '#000066', color2: '#6699FF' },
	{ color1: '#CB5EEE', color2: '#4BE1EC' },
	{ color1: '#FA7CBB', color2: '#F14658' },
	{ color1: '#737DFE', color2: '#FFCAC9' },
	{ color1: '#2F80ED', color2: '#B2FFDA' },
]

// 素色数组
const simpleList = [
	'#F4F2F3',
	'#C0A9BD',
	'#94A7AE',
	'#64766A',
	'#FBE0C3',
	'#FFBB98',
	'#7D8E95',
	'#344648',
	'#C3CBD6',
	'#748B6F',
	'#2A403D',
	'#D05663',
	'#FFD5AF',
	'#E59A59',
	'#888870',
	'#712E1E',
	'#F6F4E8',
	'#BACEC1',
	'#E59560',
	'#1D3124',
	'#F8EFEA',
	'#DED369',
	'#E0475B',
	'#192F01',
	'#F2EBE5',
	'#647295',
	'#9F496E',
	'#2B262D',
	'#FAE6B1',
	'#FFA101',
	'#B3DEE5',
	'#31525B',
	'#F8D4BA',
	'#D69F3A',
	'#C34F5A',
	'#541412',
	'#F7F4EF',
	'#FEAA00',
	'#788402',
	'#342628',
	'#3D5A5B',
	'#FEBEB0',
]

// 图片列表
const imageList = [
	'/asset/image/bg-1.jpg',
	'/asset/image/bg-2.jpg',
	'/asset/image/bg-3.jpg',
]
const list = ['素色背景', '渐变背景', '精选图片', '自定义背景']
const ColorsPop = memo<ColorsPop>((props) => {
	const { open, chanceBG, close } = props
	const [currentId, setCurrentId] = useState(0)
	const [fileList, setFileList] = useState<UploadFile[]>([
		{
			uid: '-1',
			name: 'image.png',
			status: 'done',
			url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
		},
	])

	// 渐变背景选项卡
	const _renderGradient = () => (
		<>
			{ColorsGradientList.map((item, index) => {
				return (
					<div
						key={index}
						className='h-100 w-[160px] rounded-2xl my-8 md:w-[200px] md:h-[140px]'
						style={{
							background: `linear-gradient(to bottom, ${item.color1}, ${item.color2})`,
						}}
						onClick={() =>
							chanceBG(
								`linear-gradient(to bottom, ${item.color1}, ${item.color2})`
							)
						}
					/>
				)
			})}
		</>
	)

	// 素色背景选项卡
	const _renderSimple = () => (
		<>
			{simpleList.map((item, index) => {
				return (
					<div
						key={index}
						className={`h-100 w-[160px] rounded-2xl my-8 md:w-[200px] md:h-[140px]`}
						style={{ background: `${item}` }}
						onClick={() => chanceBG(`${item}`)}
					/>
				)
			})}
		</>
	)

	// 精选图片选项卡
	const _renderPic = () => (
		<>
			{imageList.map((item, index) => {
				return (
					<img
						key={index}
						className={`h-100 w-[160px] rounded-2xl my-8 md:w-[200px] md:h-[140px]`}
						src={item}
						onClick={() => chanceBG(`url(${item}) `)}
					/>
				)
			})}
		</>
	)
	const onChange = ({ fileList: newFileList }) => {
		setFileList(newFileList)
	}

	// 预览图片
	const onPreview = async (file) => {
		let src = file.url
		if (!src) {
			src = await new Promise((resolve) => {
				const reader = new FileReader()
				reader.readAsDataURL(file.originFileObj)
				reader.onload = () => resolve(reader.result)
			})
		}
		const image = new Image()
		image.src = src
		const imgWindow = window.open(src)
		imgWindow?.document.write(image.outerHTML)
	}

	// 自定义背景选项卡 (需进一步处理)
	const _renderCustom = () => {
		return (
			<>
				<ImgCrop rotationSlider>
					<Upload
						action='上传地址需前后端配合未处理'
						listType='picture-card'
						fileList={fileList}
						onChange={onChange}
						onPreview={onPreview}
					>
						{fileList.length < 99 && '+ Upload'}
					</Upload>
				</ImgCrop>
				{fileList.map((item, index) => {
					return (
						<div
							key={index}
							className={`mt-10 h-100 w-[160px] rounded-2xl my-8 md:w-[200px] md:h-[140px]`}
							style={{ background: `${item.name}` }}
							onClick={() => chanceBG(`${item.name}`)}
						/>
					)
				})}
			</>
		)
	}

	const _renderItem = () => {
		switch (currentId) {
			case 0:
				return _renderSimple()
			case 1:
				return _renderGradient()
			case 2:
				return _renderPic()
			case 3:
				return _renderCustom()
		}
	}
	return (
		<>
			{open && (
				<CommonPop
					title=""
					direction="column"
					list={list}
					close={close}
					onCurrentIndex={(index: number) => setCurrentId(index)}
				>
					{_renderItem()}
				</CommonPop>
			)}
		</>
	)
})

export default ColorsPop
