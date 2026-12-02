---
name: handdrawn-ui
description: 手绘风 UI 组件库 handdrawn-ui（hd- 前缀、--hd-* 变量、吉祥物「小签」）。用它写页面 / 界面；新增或修改组件；改主题、配色、设计令牌；设计吉祥物表情、图标、装饰贴纸时使用。
---

# handdrawn-ui

纯 CSS 的手绘风组件库：类名 `hd-*`，设计令牌 `--hd-*`，网页和小程序通用。仓库：https://github.com/yuWorm/handdrawn-ui ，文档站：https://yuworm.github.io/handdrawn-ui/ 。

## 设计语言

每个决定都回到这几条。它们是这套风格的全部来源，也是判断「像不像」的标准。

- **手绘三件套**：墨线描边（`--hd-bw` 粗细的 `--hd-ink` 实线）、不规则圆角（`--hd-r-sm/md/lg`，四个角各不相同）、实色错位阴影（`0 var(--hd-drop-y) 0 var(--hd-shadow)`，没有模糊）。组件可以只用其中一两件，但不能用别的手法代替：没有渐变、没有模糊阴影、没有发光效果。
- **纸与墨**：底是纸色 `--hd-bg`，线和字是墨色 `--hd-ink`，色块是浅色调（`*-soft`）。饱和色只出现在小面积（主按钮、开关、进度条、荧光笔）。
- **俏皮但克制**：小角度倾斜（`calc(-1deg * var(--hd-tilt))`）、胶带、荧光笔 `.hd-mark`、手写体数字只用来点缀重点，一屏不超过两三处。
- **按下是物理的**：可按的东西按下时下沉 `--hd-drop-y`，并把阴影压到 0。
- **字体分工**：标题用 `--hd-font-title`（站酷快乐体），数字和英文点缀用 `--hd-font-hand`（Patrick Hand），正文和表单一律用 `--hd-font-body`（系统字体），保证可读。
- **可读性是硬指标**：关键文字对比度 ≥ 4.5，焦点用虚线描边可见，`prefers-reduced-motion` 时关掉动效。

## 按任务读对应文档

| 任务 | 先读 |
|---|---|
| 在项目里**用**组件写页面（选组件、写 HTML、切主题） | [references/usage.md](references/usage.md) |
| 在组件库里**新增 / 修改组件** | [references/components.md](references/components.md) |
| 改**主题**：配色、预设、令牌、明暗、形状等轴，或者小程序 WXSS 输出 | [references/theme.md](references/theme.md) |
| 设计**吉祥物**表情、**图标**、装饰贴纸 | [references/mascot-icons.md](references/mascot-icons.md) |

一个任务跨多个类型时（比如新组件需要新令牌），每份相关文档都要读。
