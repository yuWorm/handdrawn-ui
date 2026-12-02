# handdrawn-ui

手绘风 CSS 组件库。改动的源头只在 `src/`（`theme.js` 令牌与主题、`components.css` 组件、`assets.js` 图标与吉祥物）和 `docs/index.html`（文档站）。`dist/` 由 `npm run build` 生成，不提交、不手改。

## 规矩

- **完成前跑 `npm test`**：构建 + 对比度检查（关键文字 < 4.5 直接失败）+ 防泄漏检查（`scripts/guard.js`）。CI 跑的是同一条命令。
- **组件只引用 `--hd-*` 语义变量**，需要新令牌就去 `theme.js` 派生。
- **每个对外的改动都要在文档页有演示**，类名有变化就同步更新「类名速查」表和 `skills/handdrawn-ui/references/usage.md`。
- **图形全部原创**，并且仓库里只放通用内容。防泄漏检查的禁用词表在 `scripts/guard.js`；如果命中的是正常的通用写法，就调整写法，不要放宽规则。
- 提交信息用英文，格式 `type: summary`（feat / fix / docs / ci / refactor）。发版：`npm version patch && git push --follow-tags`。

## 规范文档

设计语言和全部规范都在 `skills/handdrawn-ui/`，按任务读：

- **写页面、用组件** → `skills/handdrawn-ui/references/usage.md`
- **新增或修改组件** → `skills/handdrawn-ui/references/components.md`
- **主题、配色、令牌、WXSS 输出** → `skills/handdrawn-ui/references/theme.md`
- **吉祥物、图标、贴纸** → `skills/handdrawn-ui/references/mascot-icons.md`

先读 `skills/handdrawn-ui/SKILL.md` 里的「设计语言」，所有设计判断都以它为准。
