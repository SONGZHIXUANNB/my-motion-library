---
name: laser-wipe-reveal
标题: 激光竖向扫屏转场
项目: 视频工作流
类别: 转场结构
输入: 场
语义: 转场, 高潮切入
能量: 高
时长: 1.6s (48 frames)
创建时间: 2026-12-22 14:08
一句话: 一道高能竖直白热光束从左向右切开旧画面，通过 clipPath 实时揭露下一高燃 3D 场景，硬核干脆零硬切
适用: 实拍或分屏切入全屏高能工作台、硬件微观演示、章节硬核切换
代码: template/cards/laser-wipe-reveal.tsx
---

## 视觉与动作
1. 画面左侧先呈现上一幕场景（如实拍/分屏）。
2. `0.20s` 起一道竖向发光激光切痕从左向右以先慢后快再慢的缓动横扫屏幕，`clipPath` 同步将下一幕场景从左侧切开揭露。
3. 扫过 `100%` 后光束优雅熄灭，新场景稳态展开。

## 节拍时序
- `0.00s–0.20s`（0–6f）：旧幕稳态铺垫。
- `0.20s–0.85s`（6–26f）：激光光束横扫屏幕，`clipPath: inset(0 X% 0 0)` 同步揭开新场景。
- `0.85s–1.60s`（26–48f）：光束熄灭，新幕稳态呈现。

## 可替换 CONFIG
```ts
{
  fromLabel: "PREVIOUS SCENE · 40/60 分屏对比",
  toBadge: "INSIDE THE CHAMBER",
  toHeadline: "全屏高燃 3D 工作台已揭露",
}
```

## AI 点名调用词
> 请用「激光竖向扫屏转场（`laser-wipe-reveal`）」从上一幕切开揭露下一幕，新幕标题写 `"全屏高燃 3D 工作台已揭露"`。

## 复用指引
- 复制 `template/cards/laser-wipe-reveal.tsx` 与 `template/skins.ts`，直接把旧幕与新幕组件分别替换进底层与 `clipPath` 揭露层即可。
