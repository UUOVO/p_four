import { memo } from 'react'

interface IExampleProps {
	title: string
	itemTitleList: string[]
	compList: Array<{ content: React.JSX.Element; hide: boolean }>
	change: (index: number) => void
}

const CompLayout = memo((props: IExampleProps) => {
	const { title, itemTitleList, compList, change } = props

	return (
		<div>
			<h2>{title}</h2>
			<div className='flex flex-wrap'>
				{itemTitleList.map((item, index) => (
					<div
						key={index}
						className='border-2 rounded-lg border-6 m-10 p-10 text-xl'
						onClick={() => change(index)}
					>
						{item}
					</div>
				))}
				{compList.map((item, index) => (
					<div
						key={index}
						className={`w-full h-full ${item.hide ? '' : ' hidden '}`}
					>
						<div className='flex justify-center'>{item.content}</div>
					</div>
				))}
			</div>
		</div>
	)
})

export default CompLayout
