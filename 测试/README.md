# 测试说明

## 项目结构检查

```bash
pnpm --dir 程序 test:structure
```

检查根级治理文件、七个标准目录、VitePress 入口、版本号、交接文件与 GitHub Actions 路径。

## 生产构建

```bash
pnpm --dir 程序 docs:build
```

构建产物位于 `程序/docs/.vitepress/dist/`。

## 生成发布包

先更新版本号和 `安装包/淋基百科-v版本号.md`，再运行：

```bash
python 测试/build_release.py
```

脚本只读取 `程序/`，并排除本地依赖与构建缓存。生成后应运行结构检查，确认 ZIP 不含项目治理文件、资源、环境或交接材料。
