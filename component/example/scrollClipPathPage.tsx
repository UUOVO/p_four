import { memo, useRef, useEffect } from 'react'
// 没显示404
const iconUrl = '/asset/image/cursor/bjyxb.ico'
const ScrollClipPathPage = memo(() => {
	const imgRef = useRef(null)
	const img = useRef(null)
	useEffect(() => {
		let scrollDistance = 0
		let requestId = null
		const update = () => {
			const clipPathValue = `polygon(0 0, 100% 0%, 100% ${scrollDistance <= 300 ? 100 - (scrollDistance / 300) * 60 : 75
				}%, 0 100%)`
			if (imgRef.current) {
				imgRef.current.style.clipPath = clipPathValue
				const scaleValue = 1 + scrollDistance / 300
				img.current.style.transform = `scale(${scaleValue})`
			}
		}
		const scrollHandler = (e) => {
			if (e.deltaY < 0) {
				scrollDistance = Math.max(0, scrollDistance + e.deltaY)
			} else {
				scrollDistance = Math.min(300, scrollDistance + e.deltaY)
			}

			if (!requestId) {
				requestId = window.requestAnimationFrame(() => {
					update()
					requestId = null
				})
			}
		}
		window.addEventListener('wheel', scrollHandler)
	})

	return (
		<div
			className='h-full w-full flex flex-col overflow-y-scroll'
			style={{ cursor: `url(${iconUrl}),auto` }}
		>
			<div
				ref={imgRef}
				style={{
					clipPath: 'polygon(0 0,100% 0%, 100% 100%, 0 100%)',
					transition: 'clip-path 0.5s ease',
				}}
			>
				<img
					ref={img}
					className='w-full h-[600px] bg-cover'
					style={{ transform: 'scale(1)', transition: 'transform 0.5s ease' }}
					src='/asset/image/pic_1.webp'
				/>
			</div>

			<div className=' bg-white text-black'>
				<h1>this is the</h1>
				<h2> の front nest of the goat</h2>
				<p>
					This piece of code is a simple static webpage design that showcases a
					page called 「山羊の前端小窝」. In this 800-word summary, I will provide
					an overview of the code. The code begins with the HTML5 DOCTYPE
					declaration, ensuring that the browser correctly parses and displays
					the webpage content. It then defines the structure of the HTML
					document, including the head and body tags. The head tag is used to
					specify metadata information about the webpage, while the body tag
					contains the actual page content.
				</p>
				<img src='/asset/image/pic_2.webp' />
				<h1>this is the</h1>
				<h2> の front nest of the goat</h2>
				<p>
					This piece of code is a simple static webpage design that showcases a
					page called 「山羊の前端小窝」. In this 800-word summary, I will provide
					an overview of the code. The code begins with the HTML5 DOCTYPE
					declaration, ensuring that the browser correctly parses and displays
					the webpage content. It then defines the structure of the HTML
					document, including the head and body tags. The head tag is used to
					specify metadata information about the webpage, while the body tag
					contains the actual page content.
				</p>
				<img src='/asset/image/pic_3.webp' />
				<h1>this is the</h1>
				<h2> の front nest of the goat</h2>
				<p>
					This piece of code is a simple static webpage design that showcases a
					page called 「山羊の前端小窝」. In this 800-word summary, I will provide
					an overview of the code. The code begins with the HTML5 DOCTYPE
					declaration, ensuring that the browser correctly parses and displays
					the webpage content. It then defines the structure of the HTML
					document, including the head and body tags. The head tag is used to
					specify metadata information about the webpage, while the body tag
					contains the actual page content.
				</p>
			</div>
		</div>
	)
})
export default ScrollClipPathPage
