import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const testDir = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(testDir, '..')

const required = [
  'AI_PROJECT_STANDARD.md',
  'AGENTS.md',
  'README.md',
  'PROJECT.md',
  'DECISIONS.md',
  'CHANGELOG.md',
  '程序',
  '资源',
  '安装包',
  '环境',
  '文档',
  '交接',
  '测试',
  '程序/README.md',
  '程序/package.json',
  '程序/pnpm-lock.yaml',
  '程序/docs/index.md',
  '程序/docs/.vitepress/config.mts',
  '资源/README.md',
  '资源/原始资料',
  '资源/参考代码',
  '资源/设计素材',
  '资源/数据文件',
  '交接/CURRENT_STATUS.md',
  '交接/TODO.md',
  '交接/MIGRATION.md',
  '.github/workflows/deploy.yml',
]

const failures = required.filter((entry) => !fs.existsSync(path.join(root, entry)))
const packageJson = JSON.parse(fs.readFileSync(path.join(root, '程序/package.json'), 'utf8'))
const workflow = fs.readFileSync(path.join(root, '.github/workflows/deploy.yml'), 'utf8')
const releaseScript = fs.readFileSync(path.join(root, '测试/build_release.py'), 'utf8')

if (!/^\d+\.\d+\.\d+$/.test(packageJson.version)) {
  failures.push(`程序/package.json version 不符合语义化版本：${packageJson.version}`)
}

for (const expected of ['working-directory: 程序', '程序/pnpm-lock.yaml', '程序/docs/.vitepress/dist']) {
  if (!workflow.includes(expected)) failures.push(`部署流程缺少：${expected}`)
}

for (const expected of ['PROGRAM = ROOT / "程序"', 'PROGRAM.rglob("*")']) {
  if (!releaseScript.includes(expected)) failures.push(`发布脚本未限定程序目录：${expected}`)
}

if (failures.length > 0) {
  console.error('项目结构检查失败：')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log(`项目结构检查通过，共验证 ${required.length} 个必要入口。`)
