/* handdrawn-ui · 主题系统
 *
 * 三层：
 *   1. 种子（seed）：primary 主色、accent 点缀色、paper 纸色、ink 墨色、mode 明暗
 *   2. create(seed) 按规则派生出全部语义色（并做对比度兜底）
 *   3. 形状 / 线宽 / 阴影 / 倾斜 / 密度 是独立的轴，和颜色自由组合
 *
 * 浏览器里挂在 window.HD.theme，Node 里 require() 得到同一个对象。
 */
;(function (root, factory) {
  const api = factory()
  if (typeof module === 'object' && module.exports) module.exports = api
  else (root.HD = root.HD || {}).theme = api
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  // ---------- 颜色工具 ----------
  const hex = (h) => {
    h = String(h).trim().replace('#', '')
    if (h.length === 3) h = h.split('').map((c) => c + c).join('')
    const n = parseInt(h, 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  const toHex = (rgb) => '#' + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase()
  /** a → b 混合，t=0 得 a，t=1 得 b */
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)) }
  const lum = (c) => {
    const [r, g, b] = hex(c).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4) })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
  /** 把 c 往 target 推，直到和 bg 的对比度 ≥ min */
  const ensure = (c, bg, min, target) => {
    let out = c
    for (let t = 0.04; t <= 1.0001 && contrast(out, bg) < min; t += 0.04) out = mix(c, target, t)
    return out
  }
  const rgba = (c, a) => `rgba(${hex(c).join(', ')}, ${a})`

  // ---------- 默认值 ----------
  const DARK_INK = '#2B2622' // 深色墨，亮底上的线和字；也用作彩色块上的字
  const NEUTRAL = {
    light: { paper: '#FFF9F0', surface: '#FFFFFF', ink: DARK_INK, shadow: DARK_INK },
    dark: { paper: '#1E1A17', surface: '#2A2420', ink: '#F2E8DC', shadow: '#0B0908' },
  }
  /** 装饰色板：标签、卡片、头像、图表系列用 */
  const TONES = { peach: '#FFB59A', butter: '#FFD45C', mint: '#7DD8AE', sky: '#9CC6F2', pink: '#FF9FBE', lilac: '#BBA8F6' }
  /** 状态色 */
  const STATUS = { success: '#2FA36B', warning: '#F0A81C', danger: '#E0482A', info: '#3F82DA' }

  /**
   * 由种子派生全部颜色变量（不带 --hd- 前缀）。
   * @param {object} seed { primary, accent, paper, surface, ink, shadow, mode: 'light'|'dark', overrides }
   */
  function create(seed = {}) {
    const dark = seed.mode === 'dark'
    const N = NEUTRAL[dark ? 'dark' : 'light']
    const paper = seed.paper || N.paper
    const ink = seed.ink || N.ink
    const surface = seed.surface || (seed.paper && !dark ? mix(paper, '#FFFFFF', 0.7) : N.surface)
    const primary = seed.primary || TONES.butter
    const accent = seed.accent || TONES.peach
    const soft = dark ? 0.76 : 0.72 // 「浅色」= 往纸色混多少
    const t = {}

    // 纸与墨
    t['bg'] = paper
    t['bg-2'] = mix(paper, ink, dark ? 0.05 : 0.04)
    t['surface'] = surface
    t['surface-2'] = mix(surface, paper, 0.5)
    t['ink'] = ink
    t['on-ink'] = paper
    t['text'] = ink
    t['text-2'] = ensure(mix(ink, paper, 0.3), paper, 6, ink)
    t['text-3'] = ensure(mix(ink, paper, 0.5), paper, 4.5, ink)
    t['line'] = mix(paper, ink, dark ? 0.2 : 0.13)
    t['shadow'] = seed.shadow || N.shadow
    t['scrim'] = dark ? rgba('#000000', 0.55) : rgba(ink, 0.4)
    t['disabled-bg'] = mix(paper, ink, 0.07)
    t['disabled-fg'] = mix(ink, paper, 0.55)
    t['disabled-line'] = mix(paper, ink, 0.25)

    // 主色
    t['primary'] = primary
    t['primary-2'] = mix(primary, '#FFFFFF', 0.35)
    t['primary-soft'] = mix(primary, paper, soft)
    t['primary-text'] = ensure(primary, t['primary-soft'], 4.5, ink) // 在浅底上也要可读
    t['on-primary'] = contrast(DARK_INK, primary) >= 4.5 || contrast(DARK_INK, primary) >= contrast('#FFFFFF', primary) ? DARK_INK : '#FFFFFF'
    t['accent'] = accent
    t['accent-soft'] = mix(accent, paper, soft)
    t['mark'] = dark ? mix(accent, paper, 0.55) : accent
    t['focus'] = t['primary-text']
    // 吉祥物身体：默认用主色；主色太深（五官看不清）时改用点缀色
    t['mascot'] = contrast(DARK_INK, primary) >= 3 ? primary : accent

    // 装饰色与状态色：本色 / 浅底 / 可读文字色
    for (const [k, v] of Object.entries({ ...TONES, ...STATUS })) {
      t[k] = v
      t[`${k}-soft`] = mix(v, paper, soft)
      t[`${k}-text`] = ensure(v, t[`${k}-soft`], 4.5, ink) // 浅底比纸色更难达标，以浅底为准
    }
    t['on-danger'] = '#FFFFFF'

    return Object.assign(t, seed.overrides || {})
  }

  // ---------- 预设主题 ----------
  const PRESETS = {
    butter: { label: '黄油', primary: '#FFD45C', accent: '#FFB59A' },
    peach: { label: '蜜桃', primary: '#FF9F80', accent: '#FFD45C' },
    mint: { label: '薄荷', primary: '#7DD8AE', accent: '#FFD45C' },
    sky: { label: '晴空', primary: '#8EC0F5', accent: '#FFD45C' },
    grape: { label: '葡萄', primary: '#BBA8F6', accent: '#FF9FBE' },
    rose: { label: '玫瑰', primary: '#FF9FBE', accent: '#BBA8F6' },
    mono: {
      label: '墨水', primary: DARK_INK, accent: '#FFD45C',
      dark: { primary: '#F2E8DC' },
      overrides: { light: { 'primary-soft': '#EFE6DA', 'primary-2': '#5E544D' }, dark: { 'primary-soft': '#3A332D', 'primary-2': '#CFC4B8' } },
    },
  }
  const DEFAULT_PRESET = 'butter'

  /** 取某个预设在某种明暗下的全部颜色 */
  function preset(name = DEFAULT_PRESET, mode = 'light') {
    const p = PRESETS[name] || PRESETS[DEFAULT_PRESET]
    const { label, light, dark, overrides, ...seed } = p
    return create({ ...seed, ...(p[mode] || {}), mode, overrides: overrides && overrides[mode] })
  }

  // ---------- 非颜色的轴 ----------
  const SHAPES = {
    wobbly: { 'r-sm': '9px 11px 8px 10px / 10px 8px 11px 9px', 'r-md': '14px 12px 15px 11px / 12px 15px 11px 14px', 'r-lg': '20px 24px 19px 23px / 23px 19px 24px 20px' },
    round: { 'r-sm': '8px', 'r-md': '12px', 'r-lg': '20px' },
    square: { 'r-sm': '3px', 'r-md': '4px', 'r-lg': '6px' },
  }
  const LINES = {
    thin: { bw: '1.5px', 'bw-thin': '1.2px' },
    normal: { bw: '2px', 'bw-thin': '1.6px' },
    bold: { bw: '2.6px', 'bw-thin': '2px' },
  }
  const DENSITY = {
    comfortable: { 'h-sm': '34px', 'h-md': '46px', 'h-lg': '52px', gap: '12px', pad: '14px' },
    compact: { 'h-sm': '30px', 'h-md': '38px', 'h-lg': '44px', gap: '8px', pad: '10px' },
  }
  const BASE = {
    'r-pill': '999px',
    'drop-y': '4px',
    'drop-y-sm': '3px',
    tilt: '1', // 倾斜倍数：组件里写 rotate(calc(-1deg * var(--hd-tilt)))，设成 0 就全部摆正
    'font-title': '"ZCOOL KuaiLe", "Patrick Hand", -apple-system, "PingFang SC", sans-serif',
    'font-hand': '"Patrick Hand", "ZCOOL KuaiLe", cursive',
    'font-body': '-apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif',
    dur: '.14s',
    ease: 'cubic-bezier(.3, .7, .4, 1)',
  }

  // ---------- 输出 ----------
  const decl = (obj, indent = '  ') => Object.entries(obj).map(([k, v]) => `${indent}--hd-${k}: ${v};`).join('\n')
  const block = (sel, obj, extra = '', indent = '') => `${indent}${sel} {\n${decl(obj, indent + '  ')}${extra ? '\n' + indent + '  ' + extra : ''}\n${indent}}`
  /** 一组变量 → CSS 文本 */
  const toCSS = (selector, obj, extra) => block(selector, obj, extra)

  /** 生成完整 tokens 样式表。fmt = 'css'（网页，属性选择器 + 类名）| 'wxss'（小程序，只用类名，px → rpx） */
  function buildCSS(fmt = 'css') {
    const w = fmt === 'wxss'
    const conv = (o) => (w ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, String(v).replace(/(-?\d*\.?\d+)px/g, (_, n) => `${+(n * 2).toFixed(2)}rpx`)])) : o)
    const S = (attr, val) => (w ? `.hd-${attr}-${val}` : `[data-hd-${attr}="${val}"], .hd-${attr}-${val}`)
    const scheme = (m) => (w ? '' : `color-scheme: ${m};`)
    const out = [`/* handdrawn-ui tokens（${fmt}）· 由 scripts/build.js 生成，不要手改 */`]
    if (!w) {
      out.push('/* 色调变量不向下继承：.hd-tone-* 只作用于自身，子元素不会被「染色」 */')
      for (const p of ['tone', 'tone-soft', 'tone-text']) out.push(`@property --hd-${p} { syntax: '*'; inherits: false; }`)
    }
    out.push(block(w ? 'page, .hd-root' : ':root, .hd-root', conv({ ...BASE, ...SHAPES.wobbly, ...LINES.normal, ...DENSITY.comfortable, ...preset(DEFAULT_PRESET, 'light') }), scheme('light')))
    out.push('\n/* 形状 */')
    for (const k in SHAPES) out.push(block(S('shape', k), conv(SHAPES[k])))
    out.push('\n/* 线宽 */')
    for (const k in LINES) out.push(block(S('line', k), conv(LINES[k])))
    out.push('\n/* 阴影 / 倾斜 / 密度 */')
    out.push(block(S('drop', 'off'), conv({ 'drop-y': '0px', 'drop-y-sm': '0px' })))
    out.push(block(S('drop', 'on'), conv({ 'drop-y': BASE['drop-y'], 'drop-y-sm': BASE['drop-y-sm'] })))
    out.push(block(S('tilt', 'off'), { tilt: '0' }))
    out.push(block(S('tilt', 'on'), { tilt: '1' }))
    for (const k in DENSITY) out.push(block(S('density', k), conv(DENSITY[k])))
    out.push('\n/* 颜色预设 · 亮 */')
    for (const k in PRESETS) out.push(block(S('theme', k), preset(k, 'light'), scheme('light')))
    out.push('\n/* 颜色预设 · 暗（主题和明暗写在同一个元素上） */')
    out.push(block(w ? '.hd-mode-dark' : '[data-hd-mode="dark"], .hd-mode-dark', preset(DEFAULT_PRESET, 'dark'), scheme('dark')))
    for (const k in PRESETS) {
      const sel = w ? `.hd-theme-${k}.hd-mode-dark` : `[data-hd-theme="${k}"][data-hd-mode="dark"], .hd-theme-${k}.hd-mode-dark`
      out.push(block(sel, preset(k, 'dark'), scheme('dark')))
    }
    if (!w) {
      out.push('\n/* 跟随系统 */\n@media (prefers-color-scheme: dark) {')
      out.push(block('[data-hd-mode="auto"], .hd-mode-auto', preset(DEFAULT_PRESET, 'dark'), scheme('dark'), '  '))
      for (const k in PRESETS) out.push(block(`[data-hd-theme="${k}"][data-hd-mode="auto"], .hd-theme-${k}.hd-mode-auto`, preset(k, 'dark'), scheme('dark'), '  '))
      out.push('}')
    }
    return out.join('\n') + '\n'
  }

  /** 全部 token 的 JSON（给设计工具 / 其他平台用） */
  function buildJSON() {
    const presets = {}
    for (const k in PRESETS) presets[k] = { label: PRESETS[k].label, light: preset(k, 'light'), dark: preset(k, 'dark') }
    return { prefix: '--hd-', base: BASE, shapes: SHAPES, lines: LINES, density: DENSITY, tones: TONES, status: STATUS, presets }
  }

  /** 在浏览器里把一组变量写到元素的 style 上（自定义主题用） */
  function apply(el, tokens) { for (const k in tokens) el.style.setProperty(`--hd-${k}`, tokens[k]) }
  function clear(el, tokens) { for (const k in tokens) el.style.removeProperty(`--hd-${k}`) }

  return {
    create, preset, apply, clear, toCSS, buildCSS, buildJSON,
    PRESETS, DEFAULT_PRESET, SHAPES, LINES, DENSITY, BASE, TONES, STATUS,
    utils: { mix, contrast, ensure, hex, toHex, rgba },
  }
})
