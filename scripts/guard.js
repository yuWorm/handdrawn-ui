// 防泄漏检查：开源包里不能出现原项目的品牌、业务和配置内容
const fs = require('fs')
const path = require('path')
const ROOT = path.join(__dirname, '..')
const BANNED = [/自见/, /小见/, /selfsee/i, /\bss-[a-z]/, /uniCloud/, /env-00/, /wx[0-9a-f]{16}/, /心理测试|人格测试|MBTI|INFP|九型/]
const SKIP = new Set(['node_modules', '.git', '_site', 'guard.js'])
let hits = 0
;(function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    if (SKIP.has(name)) continue
    const f = path.join(dir, name)
    if (fs.statSync(f).isDirectory()) { walk(f); continue }
    if (!/\.(js|css|wxss|json|html|md|svg|yml|yaml)$/.test(name)) continue
    fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      for (const re of BANNED) if (re.test(line)) { hits++; console.error(`${path.relative(ROOT, f)}:${i + 1}  命中 ${re}  →  ${line.trim().slice(0, 80)}`) }
    })
  }
})(ROOT)
if (hits) { console.error(`防泄漏检查：${hits} 处命中`); process.exit(1) }
console.log('防泄漏检查：通过')
