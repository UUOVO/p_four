import Layout from '@component/layout/index'
import { SearchBar } from '@component/search/search'
import { memo, useState } from 'react'

const Search = memo(() => {
	const rollTypeList = ['选项一', '选项二', '选项三'] // 下拉选择列表
	const [inpuText, setInputText] = useState('文本信息')
	const onSearch = (value: number) => {
		console.log(value)
	}
	const onChange = (value: string) => setInputText(value)
	const onClick = () => { }

	return (
		<Layout>
			<div className='relative w-full overflow-x-hidden px-32 py-16'>
				<SearchBar
					className='bg-white'
					searchType='run'
					width='100%'
					value={inpuText}
					onchange={(value: string) => onChange(value)}
					onClick={() => onClick()}
				/>
				<SearchBar
					className='bg-white mt-10'
					searchType='select'
					width='100%'
					rollTypeList={rollTypeList}
					onSearch={(value) => onSearch(value)}
				/>
				<SearchBar
					className='bg-white mt-10'
					searchType='text'
					width='100%'
					value={inpuText}
					onchange={(value: string) => onChange(value)}
					onClick={() => onClick()}
				/>
			</div>
		</Layout>
	)
})

export default Search
