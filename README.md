# 淋基百科

淋基百科是基于 [VitePress](https://vitepress.dev/) 构建的中文互联网淋文化档案馆，持续整理淋文化、淋语、淋系人物及相关论文、新闻与评论资料。

- 正式网站：[wiki.nmsl.in](https://wiki.nmsl.in/)
- 当前版本：`v2.0.0`
- 当前阶段：已上线，持续维护与增量补档

## 项目结构

```text
/
├── AI_PROJECT_STANDARD.md    # 最高优先级项目规范
├── AGENTS.md                 # 本项目 AI 工作规则
├── README.md                 # 项目公开说明
├── PROJECT.md                # 项目定位、架构与状态
├── DECISIONS.md              # 重要设计决策
├── CHANGELOG.md              # 版本更新记录
├── 程序/                     # 可直接部署的 VitePress 程序本体
├── 资源/                     # 原始资料、设计素材、参考代码和数据
├── 安装包/                   # 版本压缩包与发布说明
├── 环境/                     # 环境说明及本地缓存
├── 文档/                     # 技术、使用、设计与迁移文档
├── 交接/                     # 当前状态、后续任务和迁移指南
└── 测试/                     # 结构检查与发布脚本
```

GitHub 所需的 `.github/` 与 Git 所需的 `.gitignore` 保留在仓库根目录。

## 本地开发

推荐使用 Node.js 24、pnpm 11.9.0。

```bash
corepack enable
pnpm --dir 程序 install --frozen-lockfile
pnpm --dir 程序 docs:dev
```

## 构建与检查

```bash
pnpm --dir 程序 docs:build
pnpm --dir 程序 test:structure
```

推送到 `main` 后，GitHub Actions 会从 `程序/` 构建并发布到 GitHub Pages。正式 ZIP 也只从 `程序/` 生成。

编辑人物或文化条目前，请先阅读 [`程序/docs/about/editorial.md`](程序/docs/about/editorial.md)；参与维护前须先阅读 [`AI_PROJECT_STANDARD.md`](AI_PROJECT_STANDARD.md)、[`AGENTS.md`](AGENTS.md) 和 [`交接/CURRENT_STATUS.md`](交接/CURRENT_STATUS.md)。
