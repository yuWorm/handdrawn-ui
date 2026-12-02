/* handdrawn-ui · 图标、吉祥物「小签」、装饰贴纸
 *
 * 浏览器：
 *   <i data-hd-icon="search"></i>           线性图标（继承文字颜色和字号）
 *   <i data-hd-mascot="happy"></i>          吉祥物（身体颜色跟随主题主色 --hd-primary）
 *   <i data-hd-deco="sparkle"></i>          装饰贴纸
 *   HD.mount(rootEl)                        把上面的占位标签换成 SVG（脚本加载时会自动跑一次）
 *   HD.icon('search') / HD.mascot('happy') / HD.deco('star')   直接拿 SVG 字符串
 * Node：require('./assets.js') 得到同样的函数，可用于导出 SVG 文件。
 */
;(function (root, factory) {
  const api = factory()
  if (typeof module === 'object' && module.exports) module.exports = api
  else {
    const HD = (root.HD = root.HD || {})
    Object.assign(HD, api)
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => api.mount())
      else api.mount()
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  // ---------- 线性图标：24 网格，2px 描边，圆头圆角 ----------
  const ICONS = {
    home: '<path d="M4 11 12 4l8 7"/><path d="M6 9.5V19a1 1 0 0 0 1 1h3.5v-5h3v5H17a1 1 0 0 0 1-1V9.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    book: '<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.2-6 8-6s7 2 8 6"/>',
    people: '<circle cx="9" cy="9" r="3.4"/><circle cx="16.5" cy="10" r="2.8"/><path d="M3 20c.8-3.3 3-5 6-5s5.2 1.7 6 5M15.5 14.5c2.6 0 4.5 1.5 5.2 4.5"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h13M13 6l6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    more: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
    share: '<path d="M12 4v11M7.5 8.5 12 4l4.5 4.5M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/>',
    download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',
    filter: '<path d="M4 5h16l-6 7.5V19l-4-2v-4.5z"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    doc: '<path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    card: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h5"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 4 4 2.5-2.5L20 19"/>',
    camera: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.5-2h4.4l1.5 2h1.8A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.5"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>',
    chat: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.5z"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
    megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8-4.3-4.1 5.9-.9z"/>',
    bookmark: '<path d="M7 4h10v16l-5-3.5L7 20z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    sparkle: '<path d="M12 3c.9 4.6 3.9 7.6 8.5 8.5-4.6.9-7.6 3.9-8.5 8.5-.9-4.6-3.9-7.6-8.5-8.5C8.1 10.6 11.1 7.6 12 3z"/>',
    crown: '<path d="M4 18h16M5 15 3.5 7l5 4L12 5l3.5 6 5-4L19 15z"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/>',
    ghost: '<path d="M6 20V10a6 6 0 0 1 12 0v10l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5z"/><circle cx="10" cy="10.5" r=".8" fill="currentColor"/><circle cx="14" cy="10.5" r=".8" fill="currentColor"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M3 3l18 18M10.6 6c.5-.1.9-.1 1.4-.1 6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.5 7.5A16 16 0 0 0 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.2-1"/>',
    gear: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8-1.7-1.3a4 4 0 0 0-5-5L13 5z"/><path d="M3 21l6-6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.2"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17v.2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
    logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
  }

  // ---------- 吉祥物「小签」：一张会动的便签 ----------
  // 线条固定深色（暗色模式下像一张贴纸），身体跟随主题 --hd-mascot（通常就是主色），可用 --hd-mascot-fill 单独改
  const L = 'var(--hd-mascot-line, #2B2622)'
  const FILL = 'var(--hd-mascot-fill, var(--hd-mascot, #FFD45C))'
  const CHEEK = 'var(--hd-mascot-cheek, #FF8FB1)'
  const st = (w) => `style="fill:none;stroke:${L};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"`
  const dot = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${L}"/>`
  const BODY =
    `<path d="M18 70c-7 1-10.5 5-10.5 10.5" ${st(3.2)}/>` + // 左手
    `<path d="M102 70c7 1 10.5 5 10.5 10.5" ${st(3.2)}/>` + // 右手
    `<path d="M45 104v8.5M75 104v8.5" ${st(3.4)}/>` + // 小短腿
    `<path d="M24 17C44 15 64 16 84 17L104 37C105 57 105 77 103 96C102 101 99 104 94 104C72 105 48 105 26 104C20 104 17 101 17 95C16 74 16 50 17 25C17 20 19 17 24 17Z" style="fill:${FILL};stroke:${L};stroke-width:3.4;stroke-linejoin:round"/>` +
    `<path d="M84 17L84 31C84 35 86 37 90 37L104 37" style="fill:#FFFFFF;fill-opacity:.55;stroke:${L};stroke-width:3;stroke-linejoin:round"/>` + // 折角
    `<path d="M28 29h20M28 37h12" style="fill:none;stroke:${L};stroke-width:2.6;stroke-linecap:round;opacity:.3"/>` // 便签上的字迹
  const cheeks = `<ellipse cx="35" cy="75" rx="6.5" ry="3.8" style="fill:${CHEEK};opacity:.6"/><ellipse cx="85" cy="75" rx="6.5" ry="3.8" style="fill:${CHEEK};opacity:.6"/>`
  const eyes = (dx = 0, dy = 0, r = 4.8) => dot(46 + dx, 64 + dy, r) + dot(74 + dx, 64 + dy, r)
  const FACES = {
    smile: eyes() + cheeks + `<path d="M53 75q7 6 14 0" ${st(3)}/>`,
    happy: `<path d="M40 66q6-7 12 0M68 66q6-7 12 0" ${st(3.2)}/>` + cheeks + `<path d="M52 73q8 11 16 0z" style="fill:${L};stroke:${L};stroke-width:2.4;stroke-linejoin:round"/>`,
    wow: eyes(0, -1, 6) + cheeks + `<ellipse cx="60" cy="80" rx="4.2" ry="5.2" style="fill:${L}"/>`,
    think: eyes(2, -2.5) + cheeks + `<path d="M55 78h10" ${st(3)}/>` +
      `<path d="M3 13q0-8 8-8t8 8q0 5-6 7v4" ${st(3)}/>` + dot(13, 30, 2),
    sleep: `<path d="M40 64q6 6 12 0M68 64q6 6 12 0" ${st(3.2)}/>` + cheeks + `<ellipse cx="60" cy="78" rx="3.4" ry="3" style="fill:${L}"/>` +
      `<path d="M104 3h9l-9 10h9M94 18h6l-6 7h6" ${st(2.6)}/>`,
    sad: eyes(0, 1) + cheeks + `<path d="M53 81q7-6 14 0" ${st(3)}/>` +
      `<path d="M83 52c3 5 4 8 4 10a4 4 0 0 1-8 0c0-2 1-5 4-10z" style="fill:#BFE3FA;stroke:${L};stroke-width:2"/>`,
    wink: dot(46, 64, 4.8) + `<path d="M69 65q5-6 10 0" ${st(3.2)}/>` + cheeks + `<path d="M53 75q7 6 14 0" ${st(3)}/>`,
    love: `<path d="M46 70s-7-4.2-7-8.6a3.6 3.6 0 0 1 7-1.4 3.6 3.6 0 0 1 7 1.4c0 4.4-7 8.6-7 8.6zM74 70s-7-4.2-7-8.6a3.6 3.6 0 0 1 7-1.4 3.6 3.6 0 0 1 7 1.4c0 4.4-7 8.6-7 8.6z" style="fill:#FF6F91;stroke:${L};stroke-width:2;stroke-linejoin:round"/>` + cheeks + `<path d="M53 76q7 6 14 0" ${st(3)}/>`,
  }
  const FACE_LABELS = { smile: '微笑', happy: '开心', wow: '惊讶', think: '思考', sleep: '睡着', sad: '难过', wink: '眨眼', love: '喜欢' }

  // ---------- 装饰贴纸 ----------
  const DECO = {
    sparkle: `<path d="M10 1.5c.9 4.6 3.9 7.6 8.5 8.5-4.6.9-7.6 3.9-8.5 8.5-.9-4.6-3.9-7.6-8.5-8.5 4.6-.9 7.6-3.9 8.5-8.5z" style="fill:var(--hd-butter, #FFD45C);stroke:${L};stroke-width:1.6;stroke-linejoin:round"/>`,
    heart: `<path d="M10 17s-7-4.3-7-9.2A3.8 3.8 0 0 1 10 6a3.8 3.8 0 0 1 7 1.8C17 12.7 10 17 10 17z" style="fill:var(--hd-pink, #FF9FBE);stroke:${L};stroke-width:1.6;stroke-linejoin:round"/>`,
    star: `<path d="m10 2 2.3 4.7 5.2.8-3.8 3.6.9 5.1L10 13.8l-4.6 2.4.9-5.1L2.5 7.5l5.2-.8z" style="fill:var(--hd-peach, #FFB59A);stroke:${L};stroke-width:1.6;stroke-linejoin:round"/>`,
    flower: `<g style="fill:var(--hd-lilac, #BBA8F6);stroke:${L};stroke-width:1.5"><circle cx="10" cy="5" r="3.4"/><circle cx="15" cy="9" r="3.4"/><circle cx="13" cy="15" r="3.4"/><circle cx="7" cy="15" r="3.4"/><circle cx="5" cy="9" r="3.4"/></g><circle cx="10" cy="10.5" r="2.6" style="fill:var(--hd-butter, #FFD45C);stroke:${L};stroke-width:1.5"/>`,
    squiggle: `<path d="M1.5 12c2.5-5 4.5-5 6 0s3.5 5 6 0 3.5-5 5 0" style="fill:none;stroke:var(--hd-mint, #7DD8AE);stroke-width:2.6;stroke-linecap:round"/>`,
    burst: `<path d="M10 1v4M10 15v4M1 10h4M15 10h4M3.6 3.6l2.8 2.8M13.6 13.6l2.8 2.8M3.6 16.4l2.8-2.8M13.6 6.4l2.8-2.8" style="fill:none;stroke:${L};stroke-width:1.8;stroke-linecap:round"/>`,
  }

  // ---------- API ----------
  const esc = (s) => String(s).replace(/"/g, '&quot;')
  const attrs = (o = {}) => Object.entries(o).filter(([, v]) => v != null && v !== '').map(([k, v]) => ` ${k}="${esc(v)}"`).join('')

  function icon(name, opts = {}) {
    const d = ICONS[name]
    if (!d) return ''
    const a = opts.title ? { role: 'img', 'aria-label': opts.title } : { 'aria-hidden': 'true' }
    return `<svg class="hd-ic${opts.class ? ' ' + opts.class : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${attrs({ ...a, style: opts.style })}>${d}</svg>`
  }
  function mascot(face = 'smile', opts = {}) {
    const f = FACES[face] || FACES.smile
    const a = opts.title ? { role: 'img', 'aria-label': opts.title } : { 'aria-hidden': 'true' }
    return `<svg class="hd-mascot${opts.class ? ' ' + opts.class : ''}" viewBox="0 0 120 120" overflow="visible"${attrs({ ...a, style: opts.style })}>${BODY}${f}</svg>`
  }
  function deco(name, opts = {}) {
    const d = DECO[name]
    if (!d) return ''
    return `<svg class="hd-deco${opts.class ? ' ' + opts.class : ''}" viewBox="0 0 20 20" aria-hidden="true"${attrs({ style: opts.style })}>${d}</svg>`
  }

  /** 把 <i data-hd-icon|data-hd-mascot|data-hd-deco> 占位换成 SVG，保留 class / style / title */
  function mount(rootEl) {
    const r = rootEl || (typeof document !== 'undefined' ? document : null)
    if (!r) return
    const swap = (sel, fn) => r.querySelectorAll(sel).forEach((el) => {
      const key = el.getAttribute(sel.slice(1, -1))
      el.outerHTML = fn(key, { class: el.getAttribute('class') || '', style: el.getAttribute('style') || '', title: el.getAttribute('title') || '' })
    })
    swap('[data-hd-icon]', icon)
    swap('[data-hd-mascot]', mascot)
    swap('[data-hd-deco]', deco)
  }

  return {
    icon, mascot, deco, mount,
    icons: Object.keys(ICONS), faces: Object.keys(FACES), faceLabels: FACE_LABELS, decos: Object.keys(DECO),
    _raw: { ICONS, FACES, DECO, BODY },
  }
})
