# 新增 / 修改组件

组件样式全部在 `src/components.css`。`dist/` 是构建产物（`npm run build` 生成），改了也会被覆盖。

## 步骤

1. **先找现成的**：在 `components.css` 和文档站里找有没有能扩展的组件。能用修饰类（`--xxx`）或色调解决的，就不新建组件。
2. **写样式**，遵守下面的规范。
3. **补文档**：在 `docs/index.html` 对应分区加一个演示块（`<div class="demo"><div class="demo-view">…</div></div>`，代码折叠块会自动生成），覆盖默认、每个修饰类和每种状态；同时在页面底部「类名速查」表和 `skills/handdrawn-ui/references/usage.md` 的写法示例里补上一行。
4. **过主题矩阵**（见下文），再跑 `npm test`。

**完成标准**：`npm test` 通过，并且新组件的每种状态在主题矩阵的每一格里都显示正常，演示、速查表和 usage.md 三处都已更新。

## 规范

**命名**
- 块：`.hd-xxx`；修饰：`.hd-xxx--yyy`；状态：`.is-on` / `.is-active` / `.is-disabled` / `.is-loading` / `.is-error` / `.is-done`；子元素用短类名并限定在块内（`.hd-cell .tx`、`.hd-media .pic`）。
- 状态同时认 ARIA：`.is-on, [aria-pressed="true"]`（筛选）、`[aria-selected="true"]`（分段、标签页）、`[aria-checked="true"]`（选项、量表）。

**只用语义变量**
- 颜色、圆角、线宽、阴影、字体、尺寸全部引用 `--hd-*`。组件里出现色值，就说明换主题和暗色时它会出错。唯一例外是固定不变的东西（比如 toast 的半透明黑阴影）。
- 需要的令牌不存在时，按 [theme.md](theme.md) 在 `src/theme.js` 里新增，不要在组件里硬写。
- 描边：`border: var(--hd-bw) solid var(--hd-ink)`；次要描边用 `var(--hd-bw-thin)`；分隔线用 `1.5px dashed var(--hd-line)`。
- 阴影：`box-shadow: 0 var(--hd-drop-y) 0 var(--hd-shadow)`，小号用 `--hd-drop-y-sm`。在组件里现拼，不要定义成组合变量（原因见 theme.md「变量解析」）。
- 倾斜：`rotate(calc(-1.2deg * var(--hd-tilt)))`，这样 `data-hd-tilt="off"` 能一键摆正。
- 尺寸：控件高度用 `--hd-h-sm/md/lg`，内边距用 `--hd-pad`，间距用 `--hd-gap`，这样紧凑模式才会生效。

**色调**
- 有底色的组件写成 `background: var(--hd-tone-soft, <默认色>)`，强调色用 `var(--hd-tone, <默认>)`，文字色用 `var(--hd-tone-text, <默认>)`。这样加 `.hd-tone-*` 就能换色，不用再写变体类。
- 色调变量注册了 `inherits: false`，只在元素自身生效。子元素需要跟着变色时，把色调类加在子元素上（比如 `.hd-cell .ic.hd-tone-peach`）。

**变体用局部变量**
- 变体多的组件，在块上声明 `--_bg / --_fg / --_bd / --_sh`，属性只引用局部变量，变体类只改局部变量（参考 `.hd-btn`）。这样状态和变体可以任意叠加，不用写组合选择器。

**交互状态**（凡是可点的组件都要有）
- `:active`：下沉 `translateY(var(--hd-drop-y))`，阴影压到 0。
- `:focus-visible`：把选择器加进文件顶部那组焦点规则（虚线描边 `--hd-focus`）。
- 禁用：`:disabled` 和 `.is-disabled` 一起写，用 `--hd-disabled-bg/fg/line`，并取消按下效果。
- 原生元素先重置：`appearance: none; margin: 0;`，并且显式设置 `color` 和 `font`。
- 自定义表单控件用「label 包 input + 视觉元素」的结构（参考 `.hd-switch`、`.hd-check`），input 视觉隐藏但保留可聚焦；同时支持 `.is-on`，给没有 input 的场景（比如小程序）用。
- 有过渡动画的，时长用 `var(--hd-dur)`，曲线用 `var(--hd-ease)`。文件末尾的 `prefers-reduced-motion` 规则会统一关掉。

**弹层与定位**
- 默认用 `position: fixed` 铺满视口，演示或嵌入时用 `--inline` 修饰改成 `absolute`。组件本身不写死位置。
- 底部要考虑安全区：`padding-bottom: calc(… + env(safe-area-inset-bottom))`。

## 主题矩阵

在文档页右侧主题面板逐格切换，检查新组件和改动过的组件：

| 检查项 | 看什么 |
|---|---|
| 7 套配色 | 主色块上的文字清楚；mono（主色是黑色）下没有黑底黑字 |
| 暗色（至少 butter、mono 两套） | 没有白底残留，没有看不见的墨线，阴影仍然可见 |
| 形状：方正 | 圆角变小后不破版，没有写死的圆角 |
| 阴影关 + 倾斜关 | 布局不跳动，按下没有错位 |
| 紧凑 + 粗线 | 文字不溢出，图标仍然居中 |
| 窄屏（375px 宽） | 不出现横向滚动 |

## 小程序

组件目前只有网页版 CSS。写选择器时尽量用类名，少用属性选择器和 `:has()`，方便以后生成 WXSS 版本（小程序不支持属性选择器和 `@property`）。
