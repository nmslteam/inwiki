# 环境说明

## 标准环境

- Node.js：24
- pnpm：11.9.0
- 操作系统：Windows、Linux 或 macOS 均可构建
- CI：Ubuntu Latest

## 初始化

```bash
corepack enable
pnpm --dir 源码 install --frozen-lockfile
```

## 本地保留目录

- `.pnpm-store/`：迁移前的本地 pnpm 缓存。
- `浏览器配置/agent-browser-profile/`：历史资料采集时使用的浏览器会话目录。
- `旧依赖快照/node_modules-before-migration/`：迁移前的完整依赖快照。其 Junction 保留了旧路径，仅用于满足无删除迁移和必要时取证；正常开发使用 `源码/node_modules/` 的重建版本。

上述目录只为满足历史文件保留和本机复用，不纳入 Git、不进入发布包，也不应复制到其他机器。新环境应通过锁文件重新安装依赖。
