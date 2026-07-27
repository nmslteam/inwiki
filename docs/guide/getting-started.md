# 开始使用

## 环境要求

- Node.js 22 或更高版本
- pnpm（可通过 Corepack 启用）

## 安装依赖

```bash
corepack enable
pnpm install
```

## 启动开发服务器

```bash
pnpm docs:dev
```

默认情况下，站点会在 `http://localhost:5173/inwiki/` 启动。

## 添加页面

在 `docs` 目录中新增 Markdown 文件。文件路径会自动成为页面路由。

例如，创建 `docs/guide/example.md` 后，可通过 `/guide/example` 访问该页面。
如需在导航栏或侧边栏中显示页面，请同步编辑
`docs/.vitepress/config.mts`。

## 构建和预览

```bash
pnpm docs:build
pnpm docs:preview
```

构建产物位于 `docs/.vitepress/dist`。
