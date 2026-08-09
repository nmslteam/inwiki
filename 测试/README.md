# 测试说明

## 项目结构检查

```bash
pnpm --dir 源码 test:structure
```

检查根级治理文件、六个标准目录、VitePress 入口、版本号与 GitHub Actions 新路径。

## 生产构建

```bash
pnpm --dir 源码 docs:build
```

构建产物位于 `源码/docs/.vitepress/dist/`。

## 生成发布包

先更新版本号和 `安装包/淋基百科-v版本号.md`，再运行：

```bash
python 测试/build_release.py
```

脚本会排除本地依赖、缓存、浏览器配置、构建产物和历史采集工作区。
