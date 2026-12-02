// 构建：src → dist（零依赖，Node 16+）
//   dist/tokens.css        设计令牌（网页：data-hd-* 属性或 .hd-* 类名）
//   dist/tokens.wxss       设计令牌（小程序：只用类名，px→rpx）
//   dist/tokens.json       全部令牌（给设计工具 / 其他平台）
//   dist/handdrawn-ui.css  tokens + 组件，一个文件引入即可
//   dist/handdrawn-ui.js   主题工具 + 图标 + 吉祥物（浏览器全局 HD）
//   dist/svg/              吉祥物与图标的独立 SVG 文件
const fs = require('fs')
const path = require('path')
const ROOT = path.join(__dirname, '..')
const SRC = path.join(ROOT, 'src')
const DIST = path.join(ROOT, 'dist')
const pkg = require(path.join(ROOT, 'package.json'))
const theme = require(path.join(SRC, 'theme.js'))
const assets = require(path.join(SRC, 'assets.js'))

const banner = `/*! ${pkg.name} v${pkg.version} · ${pkg.license} */\n`
fs.rmSync(DIST, { recursive: true, force: true })
fs.mkdirSync(path.join(DIST, 'svg/icons'), { recursive: true })
fs.mkdirSync(path.join(DIST, 'svg/mascot'), { recursive: true })
const write = (f, s) => { fs.writeFileSync(path.join(DIST, f), s); console.log('  dist/' + f, (Buffer.byteLength(s) / 1024).toFixed(1) + 'KB') }

const tokens = theme.buildCSS('css')
const components = fs.readFileSync(path.join(SRC, 'components.css'), 'utf8')
write('tokens.css', banner + tokens)
write('tokens.wxss', banner + theme.buildCSS('wxss'))
write('tokens.json', JSON.stringify(theme.buildJSON(), null, 2) + '\n')
write('handdrawn-ui.css', banner + tokens + '\n' + components)
write('handdrawn-ui.js', banner + fs.readFileSync(path.join(SRC, 'theme.js'), 'utf8') + '\n' + fs.readFileSync(path.join(SRC, 'assets.js'), 'utf8'))

// 独立 SVG：把 CSS 变量换成默认值，方便设计软件直接打开
const flat = (s) => s.replace(/var\(--hd-[\w-]+, ?(var\(--hd-[\w-]+, ?)?(#[0-9A-Fa-f]{3,6})\)\)?/g, '$2')
  .replace('xmlns', 'xmlns').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
for (const n of assets.icons) fs.writeFileSync(path.join(DIST, `svg/icons/${n}.svg`), flat(assets.icon(n)).replace(' class="hd-ic"', ' width="24" height="24"'))
for (const n of assets.faces) fs.writeFileSync(path.join(DIST, `svg/mascot/${n}.svg`), flat(assets.mascot(n)).replace(' class="hd-mascot"', ' width="240" height="240"'))
console.log(`  dist/svg/ ${assets.icons.length} icons, ${assets.faces.length} mascot faces`)

// 对比度自检：每个预设 × 明暗，关键文字组合必须 ≥ 4.5
const { contrast } = theme.utils
const pairs = [['text', 'bg'], ['text-2', 'bg'], ['text-3', 'bg'], ['primary-text', 'bg'], ['on-primary', 'primary'], ['on-ink', 'ink'], ['danger-text', 'danger-soft'], ['text', 'primary-soft'], ['text', 'surface'], ['primary-text', 'primary-soft'], ['mint-text', 'mint-soft'], ['butter-text', 'butter-soft'], ['success-text', 'success-soft'], ['warning-text', 'warning-soft']]
let bad = 0
for (const p in theme.PRESETS) for (const m of ['light', 'dark']) {
  const t = theme.preset(p, m)
  for (const [a, b] of pairs) {
    const r = contrast(t[a], t[b])
    if (r < 4.5) { bad++; console.warn(`  ⚠ ${p}/${m}: ${a} on ${b} = ${r.toFixed(2)}`) }
  }
}
if (bad) { console.error(`对比度检查：${bad} 处低于 4.5`); process.exit(1) }
console.log('对比度检查：全部 ≥ 4.5')
