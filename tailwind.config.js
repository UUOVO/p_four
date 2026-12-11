/** @type {import('tailwindcss').Config} */

const pxs = [
	1, 2, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20, 22, 24, 25, 26, 28, 30, 32, 34,
	35, 36, 38, 40, 42, 44, 45, 46, 48, 50, 52, 54, 55, 56, 58, 60, 62, 64, 65,
	68, 70, 72, 74, 75, 76, 78, 80, 82, 84, 85, 86, 88, 90, 92, 94, 95, 96, 98,
	100, 200,
]
const extendsPxs = () => {
	const extended = {}
	pxs.forEach((px) => {
		extended[px] = `${px}px`
	})
	return extended
}
module.exports = {
	mode: 'jit',
	content: ['./src/**/*.tsx', './component/**/*.tsx'],
	theme: {
		extend: {
			gridTemplateColumns: {
				16: 'repeat(16, minmax(0, 1fr))',
				9: 'repeat(9, minmax(0, 1fr))',
			},
			gridTemplateRows: {
				16: 'repeat(16, minmax(0, 1fr))',
				9: 'repeat(9, minmax(0, 1fr))',
			},
			fontFamily: {
				MeriendaOne: ['Merienda One', 'sans-serif'],
			},
			width: {
				'w-full': 'width: 100%;',
				'w-screen': 'width: 100vw;',
				'w-min': 'width: min-content;',
				'w-max': 'width: max-content;',
				'w-fit': 'width: fit-content;',
				...extendsPxs(),
			},
			height: {
				'h-full': 'height: 100%;',
				'h-screen': 'height: 100vw;',
				'h-min': 'height: min-content;',
				'h-max': 'height: max-content;',
				'h-fit': 'height: fit-content;',
				...extendsPxs(),
			},
			spacing: {
				'w-full': 'width: 100%;',
				'w-screen': 'width: 100vw;',
				'w-min': 'width: min-content;',
				'w-max': 'width: max-content;',
				'w-fit': 'width: fit-content;',
				...extendsPxs(),
			},
			blur: { ...extendsPxs() },
			brightness: { ...extendsPxs() },
			contrast: { ...extendsPxs() },
			grayscale: { ...extendsPxs() },
			backdropOpacity: { ...extendsPxs() },
		},
		screens: {
			sm: '640px',
			md: '768px',
			lg: '1024px',
			xl: '1280px',
			'2xl': '1536px',
		},
		colors: {
			transparent: 'transparent',
			white: '#ffffff',
			black: '#000000',
			primary: '#f3f6fd',
			1: '#E6FFB7',
			2: '#A8FF92',
			3: '#EDDBFF',
			4: '#F0DFD6',
			5: '#DBDCFF',
			6: '#FFF4B7',
			7: '#FFDF92',
			8: '#FF4949',
			9: '#FBFFDB',
			10: '#F5EACB',
			11: '#FFCBB7',
			12: '#FFCBB7',
			13: '#FFDFB7',
			14: '#121d0c',
			15: '#66835d',
			gray: {
				50: '#f9fafb',
				100: '#f3f4f6',
				200: '#e5e7eb',
				300: '#d1d5db',
				400: '#9ca3af',
				500: '#6b7280',
				600: '#4b5563',
				700: '#374151',
			},
		},
	},
	plugins: [],
}
