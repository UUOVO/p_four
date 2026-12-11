import { memo, useState, useEffect } from 'react'

const list = [
	1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
	22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36,
]
const PageSelector = memo(() => {
	let total = 36 // 总数据
	let num = 6 // 每页展示的数据
	const page = Math.ceil(total / num) // 总页数
	const [currentPage, setCurrentPage] = useState(1) // 当前页数
	const [temp, setTemp] = useState(0) // 切页
	const [pageCountList, setPageCountList] = useState([])
	const [pageList, setPageList] = useState([])

	const _renderPageMain = () => {
		if (!pageCountList.length) return
		return pageCountList.map((item, index) => (
			<div
				key={index}
				className='w-100 flex items-center justify-center text-gray-600 rounded-xl mx-8 hover:bg-8'
				style={{ backgroundColor: item.select ? '#000' : '#fff' }}
				onClick={() => setCurrentPage(item)}
			>
				{item.pageNum}
			</div>
		))
	}

	// 生成每页展示的数据
	const _renderPageData = () => {
		if (!pageList.length) return
		return pageList.map((item, index) => (
			<div
				key={index}
				className='w-200 h-200 mx-16 bg-gray-400'
			>
				{item}
			</div>
		))
	}

	useEffect(() => {
		let arr = list.slice((currentPage - 1) * 6, currentPage * 6)
		setPageList(arr)
		let pageArr = []
		// 生成页数
		for (let i = 1; i <= page; i++) {
			pageArr.push({ pageNum: i, select: false })
		}
		// 处理页数数组属性
		pageArr.map((item) => {
			if (item.pageNum === currentPage) {
				item.select = true
			}
		})
		// 处理页数数组默认最多展示六个元素
		if ((currentPage - 1) % 6 === 0 || currentPage - 1 === 0) {
			pageArr = pageArr.slice(currentPage - 1, currentPage + 5)
			setTemp(currentPage - 1)
		} else {
			pageArr = pageArr.slice(temp, temp + 6)
		}

		setPageCountList(pageArr)
		console.log(currentPage, arr)
	}, [currentPage])

	return (
		<div className='w-full flex flex-col items-center text-primary'>
			<div className='flex justify-between'>{_renderPageData()}</div>
			<div
				className='mt-64 flex h-80 bg-transparent  text-3xl text-center rounded-2xl py-8'
				style={{ background: 'rgba(255,255,255,0.5)' }}
			>
				<div
					className='w-100 flex items-center justify-center'
					onClick={() => setCurrentPage(1)}
				>
					{'<<'}
				</div>
				<div
					className='w-100 flex items-center justify-center'
					onClick={() => {
						if (currentPage === 1) {
							console.log('当前页面是第一页了！')
						} else {
							setCurrentPage(currentPage - 1)
						}
					}}
				>
					{'<'}
				</div>
				{_renderPageMain()}
				<div
					className='w-100 flex items-center justify-center'
					onClick={() => {
						if (currentPage >= page) {
							console.log('没有更多数据了！')
						} else {
							setCurrentPage(currentPage + 1)
						}
					}}
				>
					{'>'}
				</div>
				<div
					className='w-100 flex items-center justify-center'
					onClick={() => setCurrentPage(page)}
				>
					{'>>'}
				</div>
			</div>
		</div>
	)
})

export default PageSelector
