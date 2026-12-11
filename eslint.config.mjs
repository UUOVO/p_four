import globals from 'globals'
import pluginJs from '@eslint/js'
import tseslint from 'typescript-eslint'
import pluginReact from 'eslint-plugin-react'
import pluginReactHooks from 'eslint-plugin-react-hooks'

/** @type {import('eslint').Linter.Config[]} */
export default [
	{
		ignores: [
			'dist/**',
			'node_modules/**',
			'.edgeone/**',
			'public/**',
			'api/**',
			'node-functions/**',
			'config/**',
			'postcss.config.js',
			// 第三方压缩产物与本地脚本，不参与代码规范检查
			'**/*.min.js',
			'utils/spider/**',
			'utils/server/**',
			'src/log/**',
		],
	},
	{
		files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'],
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
			parserOptions: { ecmaFeatures: { jsx: true } },
		},
		settings: { react: { version: 'detect' } },
	},
	pluginJs.configs.recommended,
	...tseslint.configs.recommended,
	pluginReact.configs.flat.recommended,
	pluginReact.configs.flat['jsx-runtime'],
	{
		files: ['**/*.{ts,tsx}'],
		plugins: { 'react-hooks': pluginReactHooks },
		rules: {
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',
			// 项目里仍有历史遗留的宽松类型写法，先不阻断，后续逐步收紧
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
			],
			'react/prop-types': 'off',
			// memo 配合 TS 泛型时插件识别不到组件名，属于规则误报
			'react/display-name': 'off',
		},
	},
]
