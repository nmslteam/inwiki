# 环境说明

## 标准环境

- Node.js：24
- pnpm：11.9.0
- 操作系统：Windows、Linux 或 macOS 均可构建
- CI：Ubuntu Latest

## 初始化

```bash
corepack enable
pnpm --dir 程序 install --frozen-lockfile
```

## 本地保留目录

- `.pnpm-store/`：迁移前的本地 pnpm 缓存。
- `旧依赖快照/node_modules-before-migration/`：v1.0.0 整理前的完整依赖快照。
- `旧依赖快照/node_modules-before-v2-migration/`：从 `源码/` 移到 `程序/` 后仍指向旧路径的依赖快照。

两份快照仅用于满足无删除迁移和必要时取证；正常开发使用在 `程序/node_modules/` 按锁文件重建的依赖。

## 部署配置

- GitHub Actions：`../.github/workflows/deploy.yml`。该文件因平台识别要求保留在根目录。
- 当前项目无需 Docker、Nginx、数据库或环境变量即可部署。

本地缓存与旧依赖快照不纳入 Git、不进入发布包，也不应复制到其他机器。历史浏览器会话已归入 `资源/原始资料/浏览器会话/`。新环境应通过锁文件重新安装依赖。
