# 淋文化 Wiki

基于 [VitePress](https://vitepress.dev/) 构建的淋文化研究型资料库，发布于
[wiki.nmsl.in](https://wiki.nmsl.in/)。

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

编辑人物条目前，请先阅读 `docs/sources/editorial.md` 中的证据、隐私与图片规范。
