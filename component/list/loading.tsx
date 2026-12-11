import { memo, useRef, useEffect, useState } from "react"
import "./index.scss"

interface LoadingProps {
  isLoading: boolean
  type: 'text' | 'img'
}

const Loading = memo((props: LoadingProps) => {
  const { isLoading, type } = props
  const imgRef = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (type === 'img') {
      const timer = setInterval(() => {
        imgRef.current.style.transform = `rotate(${10 * count}deg)`
        setCount(count + 1)
      }, 100)

      return () => {
        clearInterval(timer)
      }
    }

  }, [count, setCount])

  return (<div className="flex items-center">
    {isLoading && type === "img" && <><img ref={imgRef} src="/asset/image/loading.png" className="w-30 h-30 mr-10" style={{ transform: "rotate(0)" }} /> 数据加载中，请稍等</>}
    {isLoading && type === "text" && <div className="flex loading">
      数据加载中，请稍等
      <div className="ml-10">🦁</div>
      <div className="ml-10">🦁</div>
      <div className="ml-10">🦁</div>
    </div>}

  </div>)
})

export default Loading