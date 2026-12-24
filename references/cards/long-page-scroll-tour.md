---
name: long-page-scroll-tour
标题: 网页/App 长页视差巡航特写
项目: 通用商业
类别: 素材呈现
输入: 截图 + 图
语义: 产品演示, 长页滚动, 交互聚焦
能量: 中
时长: 5.2s (156 frames)
创建时间: 2026-12-24 11:54
一句话: 3D 微倾悬浮浏览器画框遵循「停稳→丝滑下滚→光标飞入点击高亮→轻微推近特写」节奏，把枯燥网页或 App 长截图变成发布会级产品交互演示
适用: AI 工具发布、SaaS 官网演示、App 评测、长文/报告拆解，彻底告别静态贴整张截图（对应工作流 C09 长页巡航，支持直传 `screenshotSrc`）
代码: template/cards/long-page-scroll-tour.tsx
---

## 视觉与动作
1. 精致圆角 macOS 浏览器画框以 `rotateX(7°) rotateY(−6°)` 优雅悬浮入场，先在首屏停稳 `0.75s` 交代产品概览。
2. 长页巡航滚动：画框内部长页丝滑向下滚动进入核心功能区，同时浏览器视角轻微右摆（`rotateY −6° → +4°`）与推近 `1.10×`，制造真实手持摄影棚拍屏感。
3. 交互点击聚焦：矢量鼠标沿平滑曲线飞至目标卡片点击，瞬间触发涟漪反馈、卡片边框点亮与右侧实时开关激活，落定后稳态留白供观众阅读。

## 节拍时序
- `0.00s–0.85s`（0–26f）：3D 悬浮浏览器入场并在首屏停稳。
- `0.85s–2.05s`（26–62f）：长页平滑下滚至中段核心功能卡片区，视角同步轻摆。
- `2.05s–2.85s`（62–86f）：光标沿弧线飞至目标功能卡并触发点击涟漪与高亮激活。
- `2.85s–3.50s`（86–105f）：镜头柔和推近聚焦被激活的功能模块。
- `3.50s–5.20s`（105–156f）：稳态阅读定格。

## 可替换 CONFIG
```ts
{
  url: "app.workspace.ai/studio",
  heroTitle: "Automate Every Creative Flow",
  heroSub: "统一创意工作台 · 实时协作、版本追踪与一键发布",
  featureTitle: "智能工作流引擎",
  highlightCard: "Auto-Sync Pipeline",
  highlightMetric: "3.8× FASTER",
  screenshotSrc: "",
}
```

## AI 点名调用词
> 请用「网页/App 长页视差巡航特写（`long-page-scroll-tour`）」演示 `"app.workspace.ai/studio"` 的长页滚动并让光标点击高亮 `"Auto-Sync Pipeline"`。
