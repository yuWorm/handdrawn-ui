# Handdrawn UI

手绘风 UI 组件库：**墨线描边、不规则圆角、错位阴影**。纯 CSS 核心，零依赖，网页和小程序通用。

- 7 套配色 × 亮 / 暗，加上形状、线宽、阴影、倾斜、密度五条独立的轴，可以任意组合
- 给一个主色就能生成完整主题，自动兜底对比度（关键文字 ≥ WCAG 4.5）
- 40+ 个组件、57 个图标、吉祥物「小签」（8 种表情，颜色跟随主题）

在线文档：https://yuworm.github.io/handdrawn-ui/ （或本地打开 `docs/index.html`），查看全部组件，并在页面上实时调试和导出主题。

## 使用

```html
<link href="https://fonts.googleapis.com/css2?family=Patrick+Hand&family=ZCOOL+KuaiLe&display=swap" rel="stylesheet">
<link rel="stylesheet" href="dist/handdrawn-ui.css">

<html data-hd-theme="mint" data-hd-mode="auto">
<body class="hd-app">
  <button class="hd-btn hd-btn--primary">开始</button>
  <i data-hd-icon="heart"></i> <i data-hd-mascot="happy"></i>
  <script src="dist/handdrawn-ui.js"></script>   <!-- 可选：图标 / 吉祥物 / 主题生成 -->
```

| 文件 | 用途 |
|---|---|
| `dist/handdrawn-ui.css` | 令牌 + 组件，引入这一个就够了 |
| `dist/tokens.css` | 只要设计令牌（自己写组件时用） |
| `dist/tokens.wxss` | 小程序版令牌：只用类名，px 已换算成 rpx |
| `dist/tokens.json` | 全部预设 × 明暗的色值，给设计工具或其他平台 |
| `dist/handdrawn-ui.js` | 浏览器全局 `HD`：`HD.theme`、`HD.icon()`、`HD.mascot()`、`HD.mount()` |
| `dist/svg/` | 图标和吉祥物的独立 SVG 文件 |

## 主题

| 轴 | 属性（网页） / 类名（网页 + 小程序） | 取值 |
|---|---|---|
| 配色 | `data-hd-theme` / `.hd-theme-*` | butter（默认）peach mint sky grape rose mono |
| 明暗 | `data-hd-mode` / `.hd-mode-*` | light（默认）dark auto |
| 形状 | `data-hd-shape` / `.hd-shape-*` | wobbly（默认）round square |
| 线宽 | `data-hd-line` / `.hd-line-*` | thin normal（默认）bold |
| 阴影 | `data-hd-drop` / `.hd-drop-*` | on（默认）off |
| 倾斜 | `data-hd-tilt` / `.hd-tilt-*` | on（默认）off |
| 密度 | `data-hd-density` / `.hd-density-*` | comfortable（默认）compact |

配色和明暗要写在**同一个元素**上，并且可以在局部容器上嵌套另一套主题。

自定义主题：

```js
const tokens = HD.theme.create({ primary: '#7DD8AE', accent: '#FFD45C', mode: 'light' })
HD.theme.apply(document.documentElement, tokens)       // 运行时生效
HD.theme.toCSS(':root', tokens)                        // 或者导出成 CSS 文本
```

色调：任何组件都可以加 `.hd-tone-{peach|butter|mint|sky|pink|lilac|primary|accent|success|warning|danger|info}` 换底色。它只作用于元素自身，不会把颜色传给子元素（靠 `@property inherits: false` 实现）。

## AI 编程助手

`skills/handdrawn-ui/` 是一个 Agent Skill，包含设计语言、组件写法、组件开发规范、主题规范、吉祥物和图标规范。在别的项目里用这套组件时，把它复制到项目的 `.claude/skills/`（或 `~/.claude/skills/`），agent 写界面时就会按这套规范来：

```sh
cp -r handdrawn-ui/skills/handdrawn-ui your-project/.claude/skills/
```

本仓库的 `AGENTS.md` / `CLAUDE.md` 面向参与开发组件库的 agent。

## 开发

```sh
npm run build    # src → dist，并对每个预设做对比度自检
```

- `src/theme.js`：颜色派生规则、预设、形状 / 线宽 / 密度，以及 CSS / WXSS / JSON 输出
- `src/components.css`：组件样式，只引用 `--hd-*` 语义变量
- `src/assets.js`：图标、吉祥物、装饰贴纸

```sh
npm test         # 构建 + 防泄漏检查（CI 跑的就是这条）
npm run site     # 组装文档站到 _site/
```

## CI / 发布

| 工作流 | 触发 | 做什么 |
|---|---|---|
| `ci.yml` | 推送 main / PR | Node 20、22、24 上跑 `npm test`，并检查 npm 打包内容 |
| `pages.yml` | 推送 main | 构建并发布文档站到 GitHub Pages |
| `release.yml` | 推送 `v*.*.*` 标签 | 校验版本号 → 创建 GitHub Release（附 dist 压缩包）；暂不发布到 npm |

首次配置：

1. Settings → Pages → Source 选「GitHub Actions」

发版：

```sh
npm version patch          # 改版本号并打标签，如 v0.1.1；预发布用 npm version prerelease --preid beta
git push --follow-tags
```

带 `-` 的版本（如 `v0.2.0-beta.1`）会标记为 pre-release。

## 路线图

- [ ] uni-app / 小程序组件封装（`hd-button`、`hd-cell` 等，含 WXSS 版组件样式）
- [ ] Vue 3 组件封装
- [ ] 字体子集脚本（按实际用到的汉字裁剪站酷快乐体）

## 许可证

代码和图形资源采用 MIT 许可证。字体 ZCOOL KuaiLe 和 Patrick Hand 采用 SIL OFL 1.1，本仓库不附带字体文件，自托管时请一并附上它们的许可证。
