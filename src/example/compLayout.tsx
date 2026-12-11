import { memo, useState } from 'react'

interface IExampleProps {
	title: string
	itemTitleList: string[]
	compList: Array<{ content: React.JSX.Element }>
}

const CompLayout = memo((props: IExampleProps) => {
	const { title, itemTitleList, compList } = props
	const [active, setActive] = useState(0)

	return (
		<div className='mt-[48px]'>
			<h2 className='text-[20px] md:text-[28px]'>{title}</h2>
			<div className='mt-[16px] flex flex-wrap gap-[8px] md:gap-[10px]'>
				{itemTitleList.map((item, index) => (
					<button
						key={item}
						onClick={() => setActive(index)}
						className={`px-[12px] md:px-[16px] py-[7px] md:py-[9px] rounded-full border text-[12px] md:text-[14px] transition ${
							index === active
								? 'bg-2 text-black border-transparent'
								: 'border-6 hover:opacity-70'
						}`}
					>
						{item}
					</button>
				))}
			</div>
			<div className='mt-[20px] w-full overflow-x-auto'>
				<div className='flex justify-center'>
					{compList[active] ? compList[active].content : null}
				</div>
			</div>
		</div>
	)
})

export default CompLayout
