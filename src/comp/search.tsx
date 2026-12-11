import Layout from '@component/layout/index'
import { SearchBar } from '@component/search/search'
import { memo, useState } from 'react'

const Search = memo(() => {
	const tabs = ['运行搜索', '下拉搜索', '文本搜索']
	const [active, setActive] = useState(0)
	const rollTypeList = ['选项一', '选项二', '选项三'] // 下拉选择列表
	const [inpuText, setInputText] = useState('文本信息')
	const onSearch = (value: number) => {
		console.log(value)
	}
	const onChange = (value: string) => setInputText(value)
	const onClick = () => { }

	return (
		<Layout>
			<div className='relative w-full overflow-x-hidden px-[16px] md:px-32 py-16'>
				<div className='flex flex-wrap gap-[8px] md:gap-[10px] mb-[24px]'>
					{tabs.map((tab, index) => (
						<button
							key={tab}
							onClick={() => setActive(index)}
							className={`px-[12px] md:px-[16px] py-[7px] md:py-[9px] rounded-full border text-[12px] md:text-[14px] transition ${
								index === active
									? 'bg-2 text-black border-transparent'
									: 'border-6 hover:opacity-70'
							}`}
						>
							{tab}
						</button>
					))}
				</div>

				{active === 0 ? (
					<SearchBar
						className='bg-white'
						searchType='run'
						width='100%'
						value={inpuText}
						onchange={(value: string) => onChange(value)}
						onClick={() => onClick()}
					/>
				) : null}
				{active === 1 ? (
					<SearchBar
						className='bg-white'
						searchType='select'
						width='100%'
						rollTypeList={rollTypeList}
						onSearch={(value) => onSearch(value)}
					/>
				) : null}
				{active === 2 ? (
					<SearchBar
						className='bg-white'
						searchType='text'
						width='100%'
						value={inpuText}
						onchange={(value: string) => onChange(value)}
						onClick={() => onClick()}
					/>
				) : null}
			</div>
		</Layout>
	)
})

export default Search
