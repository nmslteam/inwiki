import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const testDir = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(testDir, '..')

const required = [
  'AGENTS.md',
  'README.md',
  'PROJECT.md',
  'DECISIONS.md',
  'CHANGELOG.md',
  '源码',
  '安装包',
  '环境',
  '文档',
  '交接',
  '测试',
  '源码/package.json',
  '源码/pnpm-lock.yaml',
  '源码/docs/index.md',
  '源码/docs/.vitepress/config.mts',
  '交接/CURRENT_STATUS.md',
  '交接/TODO.md',
  '.github/workflows/deploy.yml',
]

const failures = required.filter((entry) => !fs.existsSync(path.join(root, entry)))
const packageJson = JSON.parse(fs.readFileSync(path.join(root, '源码/package.json'), 'utf8'))
const workflow = fs.readFileSync(path.join(root, '.github/workflows/deploy.yml'), 'utf8')

if (!/^\d+\.\d+\.\d+$/.test(packageJson.version)) {
  failures.push(`源码/package.json version 不符合语义化版本：${packageJson.version}`)
}

for (const expected of ['working-directory: 源码', '源码/pnpm-lock.yaml', '源码/docs/.vitepress/dist']) {
  if (!workflow.includes(expected)) failures.push(`部署流程缺少：${expected}`)
}

if (failures.length > 0) {
  console.error('项目结构检查失败：')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log(`项目结构检查通过，共验证 ${required.length} 个必要入口。`)
