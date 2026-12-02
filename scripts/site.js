// 组装静态站点（GitHub Pages）：_site/ = docs/ + dist/，根路径跳到文档页
// 用法：npm run build && node scripts/site.js
const fs = require('fs')
const path = require('path')
const ROOT = path.join(__dirname, '..')
const OUT = path.join(ROOT, '_site')
if (!fs.existsSync(path.join(ROOT, 'dist/handdrawn-ui.css'))) { console.error('先运行 npm run build'); process.exit(1) }
fs.rmSync(OUT, { recursive: true, force: true })
fs.cpSync(path.join(ROOT, 'docs'), path.join(OUT, 'docs'), { recursive: true })
fs.cpSync(path.join(ROOT, 'dist'), path.join(OUT, 'dist'), { recursive: true })
fs.writeFileSync(path.join(OUT, 'index.html'), `<!doctype html><meta charset="utf-8"><title>Handdrawn UI</title>
<meta http-equiv="refresh" content="0; url=docs/"><link rel="canonical" href="docs/"><a href="docs/">Handdrawn UI 文档</a>\n`)
fs.writeFileSync(path.join(OUT, '.nojekyll'), '')
console.log('站点已生成：_site/')
