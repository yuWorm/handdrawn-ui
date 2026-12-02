# 用 handdrawn-ui 写页面

## 接入

```html
<link href="https://fonts.googleapis.com/css2?family=Patrick+Hand&family=ZCOOL+KuaiLe&display=swap" rel="stylesheet">
<link rel="stylesheet" href="handdrawn-ui/dist/handdrawn-ui.css">
<html data-hd-theme="butter" data-hd-mode="light">   <!-- 主题写在根元素或任意容器上 -->
<body class="hd-app">                                <!-- 纸色背景 + 正文字体 -->
<script src="handdrawn-ui/dist/handdrawn-ui.js"></script>  <!-- 用到图标 / 吉祥物 / 运行时主题时才需要 -->
```

小程序只能用 `dist/tokens.wxss`，并且只能用类名切主题（`<page class="hd-theme-mint hd-mode-dark">`）。组件样式目前只有网页版。

## 写页面的规则

- **只用类名和 `--hd-*` 变量**。需要自定义样式时引用语义变量（`var(--hd-surface)`、`var(--hd-text-2)`、`var(--hd-r-md)`），这样换主题、切暗色都会自动跟着变。
- **换颜色用色调**：任何组件加 `.hd-tone-{peach|butter|mint|sky|pink|lilac|primary|accent|success|warning|danger|info}`。色调只作用于加了它的元素本身。
- **用原生元素**：可点的用 `<button>`，表单用 `<input>` / `<textarea>`，选中状态写 `.is-on` 或对应的 `aria-*`（`aria-pressed` / `aria-selected` / `aria-checked`）。
- **一个页面一个主要动作**：`hd-btn--primary` 每屏只放一个，其余用默认按钮或文字按钮。
- **空状态、弹窗、引导**用吉祥物（`<i data-hd-mascot="sleep">`），按情绪选表情：空 → sleep，失败 → sad，确认 / 警告 → wow，成功 → happy / love，思考中 → think。

## 主题

| 轴 | 属性 / 类名 | 取值 |
|---|---|---|
| 配色 | `data-hd-theme` / `.hd-theme-*` | butter peach mint sky grape rose mono |
| 明暗 | `data-hd-mode` / `.hd-mode-*` | light dark auto |
| 形状 | `data-hd-shape` | wobbly round square |
| 线宽 | `data-hd-line` | thin normal bold |
| 阴影 / 倾斜 | `data-hd-drop` / `data-hd-tilt` | on off |
| 密度 | `data-hd-density` | comfortable compact |

配色和明暗**写在同一个元素上**才会组合成「某配色的暗色版」。自定义主色：`HD.theme.apply(el, HD.theme.create({ primary: '#7DD8AE', mode: 'light' }))`。

## 组件写法

```html
<!-- 按钮：--primary --ink --soft --danger --text；--sm --lg --block --square；:disabled .is-loading -->
<div class="hd-btns"><button class="hd-btn grow">取消</button><button class="hd-btn hd-btn--primary grow">确定</button></div>
<button class="hd-icon-btn" aria-label="设置"><i data-hd-icon="gear"></i></button>

<!-- 标签 / 徽标 -->
<span class="hd-tag hd-tone-mint">标签</span>  <span class="hd-tag hd-tag--plain hd-tone-success">弱化</span>  <span class="hd-tag hd-tag--solid">实心</span>
<span class="hd-badge-host"><button class="hd-icon-btn"><i data-hd-icon="bell"></i></button><span class="hd-badge">3</span></span>

<!-- 筛选：chip / 分段 / 标签页 -->
<div class="hd-chips"><button class="hd-chip is-on">全部</button><button class="hd-chip">最新</button></div>
<div class="hd-seg"><button class="is-on">按天</button><button>按周</button></div>
<div class="hd-tabs"><button class="is-on">推荐</button><button>关注</button></div>

<!-- 卡片：--lift --tilt --tilt-r --dashed --flat --link；胶带 .hd-tape(--l --r) -->
<div class="hd-card hd-card--lift"><div class="hd-card-hd"><b>标题</b><span class="hd-cap">注释</span></div>…</div>
<div class="hd-sec"><h3>分组标题<small>副标题</small></h3><span class="more">全部<i data-hd-icon="right"></i></span></div>

<!-- 列表 -->
<div class="hd-list">
  <div class="hd-cell hd-cell--link"><span class="ic hd-tone-peach"><i data-hd-icon="user"></i></span>
    <div class="tx"><b>主文字</b><span>副文字</span></div><span class="val">值</span><i class="chev" data-hd-icon="right"></i></div>
  <div class="hd-cell"><div class="tx"><b>开关</b></div><label class="hd-switch"><input type="checkbox" checked><span></span></label></div>
</div>

<!-- 表单 -->
<label class="hd-label">昵称</label><input class="hd-input" placeholder="…">  <span class="hd-help is-error">出错提示</span>
<div class="hd-field"><i data-hd-icon="search"></i><input placeholder="搜索"></div>
<textarea class="hd-input"></textarea>
<label class="hd-check"><input type="checkbox"><span class="box"></span>复选</label>
<label class="hd-check hd-check--radio"><input type="radio" name="g"><span class="box"></span>单选</label>

<!-- 数据 -->
<div class="hd-progress"><i style="width:60%"></i></div>
<div class="hd-meter"><span>标签</span><div class="tr"><i class="hd-tone-mint" style="width:64%"></i></div><b>64</b></div>
<div class="hd-card hd-stats"><div><b>128</b><span>天数</span></div><div><b>9</b><span>连续</span></div></div>

<!-- 选择题 / 量表：.is-on .is-right .is-wrong -->
<div class="hd-opts"><button class="hd-opt is-on"><span class="k">A</span>选项</button></div>
<div class="hd-scale"><button></button><button></button><button class="is-on"></button><button></button><button></button></div>
<div class="hd-scale-lbl"><span>不同意</span><span>同意</span></div>

<!-- 内容卡片 -->
<div class="hd-card"><div class="hd-media"><div class="pic hd-tone-butter"><i data-hd-icon="book"></i></div>
  <div class="tx"><b>标题</b><p>描述</p><div class="meta"><span class="hd-tag">标签</span></div></div><span class="hd-go"><i data-hd-icon="right"></i></span></div></div>
<div class="hd-grid2"><div class="hd-card hd-tile"><div class="pic hd-tone-pink">…</div><b>标题</b><span>注释</span></div></div>
<div class="hd-card hd-card--lift hd-banner hd-tone-primary"><div class="tx"><div class="over">小字</div><h4>大标题</h4></div><i data-hd-mascot="happy"></i></div>
<span class="hd-avatar hd-avatar--lg"><i data-hd-mascot="smile"></i></span>  <span class="hd-avatars">…</span>

<!-- 提示 -->
<div class="hd-notice hd-tone-info"><i data-hd-icon="info"></i><span class="grow">提示</span></div>
<span class="hd-bubble">气泡</span>  <span class="hd-toast"><i data-hd-icon="check"></i>已复制</span>
<div class="hd-empty"><i data-hd-mascot="sleep"></i><b>这里空空的</b><p>说明</p><button class="hd-btn hd-btn--primary hd-btn--sm">操作</button></div>
<span class="hd-skeleton" style="width:70%"></span>  <hr class="hd-divider">  <div class="hd-divider hd-divider--text">或者</div>

<!-- 弹层：默认 fixed 铺满视口；放在相对定位容器里加 --inline；底部弹出加 --bottom -->
<div class="hd-overlay"><div class="hd-scrim"></div>
  <div class="hd-dialog"><i data-hd-mascot="wow"></i><h4>标题</h4><p>说明</p><div class="hd-btns">…</div></div></div>
<div class="hd-overlay hd-overlay--bottom"><div class="hd-scrim"></div><div class="hd-sheet">…</div></div>

<!-- 导航 -->
<div class="hd-navbar"><div class="logo"><i data-hd-mascot="smile"></i>应用名</div><button class="hd-icon-btn">…</button></div>
<div class="hd-navbar"><button class="hd-icon-btn"><i data-hd-icon="left"></i></button><span class="ttl ttl--center">标题</span></div>
<nav class="hd-tabbar"><button class="hd-tab is-on"><span class="ti"><i data-hd-icon="home"></i></span>首页</button>…</nav>
<div class="hd-footbar"><button class="hd-btn hd-btn--primary grow">主操作</button></div>

<!-- 文字 -->
<h1 class="hd-h1">标题</h1>  .hd-display .hd-h2 .hd-h3 .hd-text .hd-small .hd-cap .hd-hand .hd-num .hd-link
<span class="hd-mark">重点词</span>   <!-- 荧光笔，可加 .hd-tone-* 换色 -->

<!-- 布局 -->
.hd-stack（子元素纵向间距）  .hd-grid2（两列）  .hd-btns > .grow（等分）
```

图标名单：`HD.icons`；表情名单：`HD.faces`；贴纸：`HD.decos`。全部样式可以在文档站上直接看。
