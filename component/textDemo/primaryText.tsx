import { useEffect, useRef, useState } from "react"


const TextDemo = () => {
  const boxRef = useRef<HTMLDivElement>(null)
  const [text, setText] = useState("Hello, world! This is a sample text with #hashtags and @mentions.")
  const reg = /([#@][^ !@#,.]+|[^#@\s][^ !]+)/g
  const [isRender, setIsRender] = useState(false)
  
  useEffect(() => {
    if (!boxRef.current && !isRender) return
    console.log('boxRef.current.innerText', boxRef.current.innerText)
    const curText = boxRef.current.innerText
    const matches: string[] = curText.match(reg)
    const newMatch = matches.map(item => {
      if(item[0] === "#") {
        item = `<span contentEditable="false" style="color: orange;">${item}</span>`
      } else if (item[0] === '@') {
        item = `<span contentEditable="false" style="color: green;">${item}</span>`
      }
      return item 
    })

    setText(newMatch.join(' '))
    setIsRender(false)
  },[isRender])

  const handlekeyDown = (e) => {
    if(e.code === "Enter") setIsRender(true) 
  }
  

  return (<div className="p-32 h-[400px]">
    <div className="relative">
    {/* contentEditable: 当为true时, 使元素变成可编辑元素; dangerouslySetInnerHTML={{ __html: '<p>这是插入的 HTML 内容</p>' }}*/}
      <div ref={boxRef} suppressContentEditableWarning contentEditable="true" className="border-2 border-1 p-10" 
           dangerouslySetInnerHTML={{ __html: text }} onKeyDown={(e) => {handlekeyDown(e)}} />
    
    </div>

  </div>)
}

export default TextDemo