# 项目迁移指南

## 环境要求

- Git
- Node.js 24
- pnpm 11.9.0
- 可访问 GitHub 与 npm/pnpm 软件源

## 迁移方法

1. 克隆仓库，首先阅读根目录 `AI_PROJECT_STANDARD.md` 与 `AGENTS.md`。
2. 进入 `程序/`，运行 `pnpm install --frozen-lockfile`。
3. 运行 `pnpm docs:build`，确认 `docs/.vitepress/dist/` 正常生成。
4. 返回项目根目录，运行 `pnpm --dir 程序 test:structure`。
5. 若需要本地研究材料，单独迁移被 Git 忽略的 `资源/原始资料/`；这些材料不是运行网站的必要条件。

## 部署步骤

1. GitHub 仓库启用 Pages，并将 Source 设为 GitHub Actions。
2. 保持 `.github/workflows/deploy.yml` 位于仓库根目录。
3. 推送到 `main` 后等待 Deploy VitePress site to Pages 工作流完成。
4. 自定义域名由 `程序/docs/public/CNAME` 提供，当前为 `wiki.nmsl.in`。
5. 部署后检查首页、导航、静态图片和 CNAME。

## 发布包迁移

正式 ZIP 只包含 `程序/` 的可交付内容，不包含 `资源/`、`环境/`、`文档/`、`交接/`、`测试/` 或根目录治理文件。解压后在包根目录运行 pnpm 命令即可。

## 本地非 Git 资料

- `资源/原始资料/历史采集工作区/`
- `资源/原始资料/浏览器会话/`
- `环境/.pnpm-store/`
- `环境/旧依赖快照/`

这些目录需按需单独备份，迁移时注意其中可能包含登录会话或临时敏感数据。
