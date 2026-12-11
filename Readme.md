# 前端作品集

基于 React + TypeScript + Webpack 5 的个人前端作品集，收录数据可视化、动效与 Canvas、小游戏、组件封装和中后台交互等练习与作品。

## 技术栈

- 框架与语言：React 18、TypeScript
- 构建：Webpack 5、Babel、pnpm
- 样式：Tailwind CSS、Sass
- 组件与图表：Ant Design、ECharts（含 echarts-gl / liquidfill / wordcloud）
- 动效：GSAP、Canvas

## 页面结构

- `/`：开场动画，可直接跳过或一键进入作品集
- `/home`：个人主页，包含技术栈、精选作品、项目亮点与联系方式
- `/works`：作品集索引，按可视化 / 动效 / 组件 / 交互 / AI 分类
- `/about`：个人介绍与技能栈
- `/statistics`：ECharts 可视化图表面板
- `/example`：动效、Canvas、图片特效与小游戏
- `/comp/*`：组件演示（卡片、操作条、搜索、分页器）
- `/steer`：Ant Design 表格增删改查与打印
- `/permissions`：拖拽排序演示
- `/loginPage`：登录页交互演示（账号密码均为 `123123`，仅作展示）
- 全局 AI 助手：除开场页和登录页外，所有页面右下角都有悬浮球，支持预置问答、快捷问题与打字机输出

## 本地开发

```bash
pnpm install
pnpm dev
```

默认开发端口 `9000`。

## 构建

```bash
pnpm build
```

产物输出到 `dist/`，包含 `index.html`、按路由拆分的 JS chunk、CSS 以及 `asset/` 静态资源。

## 部署

项目已配置 `vercel.json`：

- 构建命令：`pnpm build`
- 输出目录：`dist`
- SPA 路由重写：`/(.*) → /index.html`

在 Vercel 导入本仓库后即可自动构建部署；后续推送到 `main` 会自动触发重新部署。

## 已做的优化

- AI 客服纯前端 Mock：预置知识库 + 关键词匹配 + 打字机逐字输出，支持停止与快捷问题，不依赖密钥
- 路由级代码分割，首屏不加载 ECharts、GSAP、游戏等重模块
- 图片压缩：JPG/PNG 重编码，GIF 动图转 WebP，图片资源从 15.2MB 降至约 5MB
- 未使用的图片资源已清理
- 静态资源构建时自动拷贝，深层路由刷新不丢资源
- 字体改用 HTTPS 加载，避免混合内容拦截

## 说明

站点为纯前端项目，无后端依赖；所有数据与交互均为本地演示，适合作为作品集展示。
