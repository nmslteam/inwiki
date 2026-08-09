# 程序说明

本目录是淋基百科用户最终部署和运行的完整程序本体。正式安装包只从本目录生成。

## 运行环境

- Node.js 24
- pnpm 11.9.0

## 安装与启动

```bash
pnpm install --frozen-lockfile
pnpm docs:dev
```

## 构建

```bash
pnpm docs:build
```

静态产物生成在 `docs/.vitepress/dist/`。部署时发布该目录，并将域名指向静态托管服务。仓库使用根目录 `.github/workflows/deploy.yml` 自动发布到 GitHub Pages。

## 目录内容

- `docs/`：Wiki 页面、VitePress 配置、主题与运行所需图片。
- `package.json`：运行命令、版本与依赖。
- `pnpm-lock.yaml`：可复现依赖锁文件。
- `pnpm-workspace.yaml`：pnpm 工作区配置。

`node_modules/`、VitePress 缓存与构建产物不是正式程序源文件，不进入 Git 或发布包。
