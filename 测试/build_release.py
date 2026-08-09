from __future__ import annotations

import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parent.parent
PACKAGE = json.loads((ROOT / "源码" / "package.json").read_text(encoding="utf-8"))
VERSION = PACKAGE["version"]
PROJECT_NAME = "淋基百科"
RELEASE_NAME = f"{PROJECT_NAME}-v{VERSION}"
RELEASE_DIR = ROOT / "安装包"
ARCHIVE = RELEASE_DIR / f"{RELEASE_NAME}.zip"
NOTES = RELEASE_DIR / f"{RELEASE_NAME}.md"

EXCLUDED_PREFIXES = {
    Path(".git"),
    Path("源码/node_modules"),
    Path("源码/.pnpm-store"),
    Path("源码/docs/.vitepress/cache"),
    Path("源码/docs/.vitepress/dist"),
    Path("环境/.pnpm-store"),
    Path("环境/浏览器配置"),
    Path("环境/旧依赖快照"),
    Path("文档/研究资料/历史采集工作区"),
}


def excluded(relative: Path) -> bool:
    if relative == Path("安装包") / ARCHIVE.name:
        return True
    return any(relative == prefix or prefix in relative.parents for prefix in EXCLUDED_PREFIXES)


if not NOTES.exists():
    raise SystemExit(f"缺少发布说明：{NOTES}")

if ARCHIVE.exists():
    raise SystemExit(f"发布包已存在，不自动覆盖：{ARCHIVE}")

with ZipFile(ARCHIVE, "w", compression=ZIP_DEFLATED, compresslevel=9) as archive:
    for file in sorted(ROOT.rglob("*")):
        if not file.is_file():
            continue
        relative = file.relative_to(ROOT)
        if excluded(relative):
            continue
        archive.write(file, Path(RELEASE_NAME) / relative)

print(f"已生成：{ARCHIVE}")
