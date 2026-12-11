export default {
	// 暂存区的代码先自动修复常见规范问题
	'*.{js,mjs,cjs,ts,tsx}': ['eslint --fix'],
	// 类型检查按整个项目跑，避免单文件检查漏掉跨文件类型问题
	'*.{ts,tsx}': () => 'pnpm typecheck',
}
