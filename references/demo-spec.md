# 动效卡三件套编写规范（Demo & Recipe Spec）

每张入库动效卡必须同步维护三个文件，缺一不可（`npm run build` 会自动校验）：

1. **`references/cards/<slug>.md`**（配方卡）
   - YAML frontmatter 必填字段：`name`、`标题`、`类别`、`输入`、`语义`、`能量`、`时长`、`一句话`、`适用`、`代码`。
   - 正文 5 个标准章节：`## 视觉与动作`、`## 节拍时序`、`## 可替换 CONFIG`、`## AI 点名调用词`、`## 复用指引`。

2. **`template/cards/<slug>.tsx`**（Remotion 源码）
   - 只引用 `react`、`remotion` 与 `../skins`（保持单卡极简依赖，方便跨工程拷贝）。
   - 导出 `CONFIG` 常量（所有可改文案/数值/标签全部集中于此）、`meta`（`{ width: 1920, height: 1080, fps: 30, durationInFrames }`）和 `default` 组件（接受可选 `config` 与 `skin?: SkinId`）。
   - 纯函数渲染：所有动画只由 `useCurrentFrame()` 与 `fps` 推导，不使用随机或定时器。

3. **`demos/<slug>/index.html`**（离线可播 HTML Demo）
   - 只引入 `../_lib/skins.js`、`../_lib/demo-shell.css` 与 `../_lib/demo-shell.js`，严禁外网 CDN。
   - 舞台尺寸固定为 `960×540`（`#stage`），外壳自动按视口等比缩放。
   - 通过 `DemoShell.register({ durationSec, render(t, progress, skin) { ... } })` 驱动逐帧画面，确保与 `.tsx` 的时序、构图与皮肤切换完全一致。
