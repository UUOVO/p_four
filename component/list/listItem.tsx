import { memo } from "react"
import Loading from "./loading"

interface ListItemProps {
  list: any[]
  isLoading: boolean
}

const ListItem = memo((props: ListItemProps) => {
  const { list, isLoading } = props

  return <div>
    {list.map((item, index) => <div key={index}>
      {item}
    </div>)}
    <Loading isLoading={isLoading} type="text" />
  </div>
})

export default ListItem