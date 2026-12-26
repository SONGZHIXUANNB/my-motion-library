---
name: host-dual-wing-versus-panel
标题: 人物居中双翼对称展开 PK 裁决台
项目: 通用商业
类别: 人物互动
输入: 人(必需) + 文
语义: 对比, 裁决, 优劣分析, 避坑指南
能量: 中高
时长: 6.4s (192 frames)
创建时间: 2026-12-25 16:40
一句话: AI 抠像主讲人坐镇居中掌控全场，身后左右对称展开两翼 3D 凹面透明对比面板，三项指标同步对比拉满后优胜翼前倾加冕、劣势翼退暗，极具仲裁权威感
适用: 真人口播 A/B 深度对比、新旧方案优劣裁决、产品选购避坑指南与两派观点对撞
代码: template/cards/host-dual-wing-versus-panel.tsx
---

## 视觉与动作
1. **主讲人坐镇 C 位 + 3D 双翼对称展开**：AI 抠像主讲人稳居前景中央（`zIndex: 20`），左右两片呈凹面环抱角度（`rotateY(+16°)` / `rotateY(-16°)`）的玻璃对比翼板从主讲人左右肩后对称舒展滑开。
2. **三项核心维度同步对撞拉条**：左翼（`OPTION A · 传统方案`）与右翼（`OPTION B · 新一代架构`）同步逐行拉出 3 组核心对比指标进度条与实测结论，视觉对称一目了然。
3. **高潮裁决倾斜加冕（零死帧呼吸）**：三项比拼完毕后，优胜侧（默认右翼，可通过 `winnerSide` 自由切换 `'left' | 'right'`）平滑向前展平并亮起边框光晕与 `✓ 优胜推荐` 勋章，败方翼板自动倾退压暗；末段双翼与人物保持轻柔呼吸微推直至镜尾。

## 节拍时序（按总时长归一化自适应）
- `0%–20%`：主讲人亮相，左右两翼 3D 玻璃板从肩后对称滑出展开。
- `20%–56%`：三项对比维度自上而下依次错峰拉条与高亮指标。
- `56%–74%`：裁决瞬间，优胜翼前移提亮并盖下推荐徽标，另一翼退后压暗。
- `74%–100%`：优胜翼掠过镜面高光并持续轻柔浮摇与推镜呼吸。

## 可替换 CONFIG
```ts
{
  eyebrow: "BILATERAL VERDICT · 真人双翼裁决台",
  hostCutoutImage: "",
  winnerSide: "right",
  leftTitle: "传统人工流程",
  leftTag: "OPTION A · LEGACY",
  rightTitle: "新一代智能引擎",
  rightTag: "OPTION B · NEXT-GEN",
  verdictBadge: "✓ 优胜推荐",
  rows: [
    { name: "交付周期", leftVal: "3–5 天", leftPct: 38, rightVal: "15 分钟", rightPct: 96 },
    { name: "画质一致性", leftVal: "人工波动", leftPct: 52, rightVal: "广播级锁定", rightPct: 98 },
    { name: "单条边际成本", leftVal: "高昂外包", leftPct: 34, rightVal: "近乎为零", rightPct: 94 },
  ],
}
```

## AI 点名调用词
> 请用「人物居中双翼对称展开 PK 裁决台（`host-dual-wing-versus-panel`）」让主讲人居中，左右双翼对比 `"传统人工流程"` 与 `"新一代智能引擎"` 的交付周期、画质一致性与成本，最终右翼胜出。

## 复用指引
- 复制 `template/cards/host-dual-wing-versus-panel.tsx` 与 `template/skins.ts`，填入 `hostCutoutImage` 与对比项 `rows`，可设 `winnerSide: 'left' | 'right'` 控制哪一侧最终加冕。
