# INWIKI

基于 [VitePress](https://vitepress.dev/) 构建的文档站点。

## 本地开发

需要 Node.js 22 或更高版本，并启用 Corepack。

```bash
corepack enable
pnpm install
pnpm docs:dev
```

## 构建

```bash
pnpm docs:build
pnpm docs:preview
```

推送到 `main` 分支后，GitHub Actions 会自动构建并发布到 GitHub Pages。
首次部署前，请在仓库的 **Settings → Pages → Build and deployment → Source**
中选择 **GitHub Actions**。
