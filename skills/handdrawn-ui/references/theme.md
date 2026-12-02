# 主题与设计令牌

主题的唯一来源是 `src/theme.js`。`dist/tokens.css`、`tokens.wxss`、`tokens.json` 都由 `npm run build` 从它生成，不要手改。

## 结构

1. **种子**：`primary` 主色、`accent` 点缀色、`paper` 纸色、`ink` 墨色、`mode` 明暗。
2. **派生**：`create(seed)` 按规则算出全部颜色令牌（浅底 = 往纸色混，可读文字色 = 往墨色推到对比度达标，主色上的字在深墨和白色里选对比度高的）。
3. **预设**：`PRESETS` 只存种子，外加少量 `overrides`。
4. **独立的轴**：`SHAPES`（圆角）、`LINES`（线宽）、`DENSITY`（尺寸间距）、阴影和倾斜开关、`BASE`（字体、动效等）。轴和配色互相正交，任意组合。

令牌按用途分组：纸与墨（`bg` `surface` `ink` `text*` `line` `shadow` `disabled-*`）、主色（`primary*` `on-primary` `accent*` `mark` `focus` `mascot`）、装饰色（`peach` `butter` `mint` `sky` `pink` `lilac`，每个都有 `-soft` `-text`）、状态色（`success` `warning` `danger` `info`，同上）。

## 常见改动

**新增令牌**：在 `create()` 里由种子派生（不要写死色值），亮、暗两种模式都要合理。需要文字可读的令牌，用 `ensure(颜色, 背景, 4.5, ink)` 兜底，背景取它实际会出现的最难达标的那个（通常是对应的 `-soft`，而不是纸色）。在 `scripts/build.js` 的对比度检查列表里加上新的文字/背景组合，并在 `docs/index.html` 的色板分组 `GROUPS` 里补上它。

**新增预设**：只在 `PRESETS` 里加种子。主色在暗色下需要不同值时写 `dark: { primary }`；派生结果不理想时才用 `overrides`。主色很深（比如 mono）时，`mascot` 会自动改用点缀色，否则吉祥物五官会看不见。

**新增一条轴**：在 `theme.js` 定义取值表，在 `buildCSS()` 里同时输出属性选择器和类名两种写法，并在文档页主题面板、`renderExport()` 和 usage.md 的轴表格里补上。

**改派生规则**：会影响所有预设。改完后对比 `dist/tokens.json` 前后的差异，并在文档页逐个切换预设检查。

## 变量解析的坑

- **不要定义组合变量**（比如 `--hd-drop: 0 var(--hd-drop-y) 0 var(--hd-shadow)`）。`var()` 在声明它的元素上就会被解析掉，子元素继承到的是已经算好的值。所以局部主题容器（比如嵌套的暗色卡片）里会拿到外层的颜色。组合值要在组件里现拼。
- 每个预设块都输出完整的一套颜色令牌，这样嵌套的局部主题才能自成一体。
- 配色和明暗必须写在**同一个元素**上：选择器是 `[data-hd-theme="x"][data-hd-mode="dark"]`，靠特异性 (0,2,0) 盖过单个属性的规则。
- 色调变量 `--hd-tone*` 用 `@property … inherits: false` 注册，只在元素自身生效。不支持 `@property` 的环境会退化为继承。

## 小程序 WXSS

`buildCSS('wxss')` 的差异：根选择器用 `page`，只输出类名（小程序不支持属性选择器），不输出 `@property` 和 `@media`，所有 px 乘 2 换成 rpx。新增的尺寸类令牌要写成 px，才会被自动换算。

## 完成标准

`npm test` 通过（对比度检查会让不达标的组合直接构建失败），7 套预设 × 亮暗在文档页的色板和对比度面板里都正常，导出的 CSS / WXSS / JSON 包含新改动。
