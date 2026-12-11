import PageLayout from '@component/layout/index'
import PageSelector from '@component/pageSelector'
import { memo } from 'react'

const Selector = memo(() => {
	return (
		<PageLayout>
			<PageSelector />
		</PageLayout>
	)
})

export default Selector
