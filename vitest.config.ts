import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

const resolvePath = (dir: string) => fileURLToPath(new URL(dir, import.meta.url))

export default defineConfig({
	// 项目使用 React 17+ 的自动 JSX 运行时，测试环境也需要保持一致
	esbuild: { jsx: 'automatic' },
	resolve: {
		alias: {
			'@': resolvePath('./src'),
			'@component': resolvePath('./component'),
			'@store': resolvePath('./store'),
		},
	},
	test: {
		environment: 'jsdom',
		globals: true,
		setupFiles: ['./tests/setup.ts'],
		include: ['tests/**/*.test.{ts,tsx}'],
	},
})
