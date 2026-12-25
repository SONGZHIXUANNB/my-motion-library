---
name: rack-focus-sector-fan
标题: 柔焦底景四卡放大让位
项目: 视频工作流
类别: 素材呈现
输入: 场 + 文
语义: 结构, 列举, 先总后分
能量: 中
时长: 4.8s (144 frames)
创建时间: 2026-12-22 14:10
一句话: 四张暗磨砂玻璃卡悬浮于柔焦底景前，随口播拍点逐张抬起放大且左右自然让开，底部细节条同步联动，末尾四卡齐亮定格
适用: 四大行业应用、四大核心功能、多模块总分拆解，拒绝切黑屏 PPT 的电影感方案
代码: template/cards/rack-focus-sector-fan.tsx
---

## 视觉与动作
1. 背景实拍柔和虚化压暗做电影级活底景（Rack Focus）。
2. 四张微倾扇形卡片随 4 个关键词依次浮现、抬起并放大，左右相邻卡片平滑往两侧让位（A07 放大让位），其余压暗不撤。
3. 底部宽屏玻璃细节栏同步切换当前焦点卡片的规格说明；末段四卡齐亮总览收尾。

## 节拍时序
- `0.00s–0.45s`（0–14f）：底景柔焦展开、顶栏淡入。
- `0.45s–3.75s`（14–112f）：4 张卡片依次轮流聚焦（每张约 `0.8s`）+ 底部细节栏联动。
- `3.75s–4.80s`（112–144f）：四卡齐亮总览定格 Hold。

## 可替换 CONFIG
```ts
{
  headerTag: "INDUSTRY APPLICATIONS · 行业精切应用",
  brandBadge: "NOVA · PRO SERIES",
  items: [
    { index: "01", en: "FURNITURE", zh: "家具制造", spec: "金属椅架 · 镂空装饰板精切" },
    { index: "02", en: "JOB SHOPS", zh: "钣金加工坊", spec: "多品种小批量 · 极速换产排料" },
    { index: "03", en: "INTERIOR", zh: "现代空间", spec: "轻奢空间美学 · 精密结构设计" },
    { index: "04", en: "ELEVATORS", zh: "电梯制造", spec: "镜面轿厢板 · 零毛刺高光切面" },
  ],
  finaleTitle: "全场景核心应用 · 一站式覆盖",
}
```

## AI 点名调用词
> 请用「柔焦底景四卡放大让位（`rack-focus-sector-fan`）」依次聚焦 `"家具制造"`、`"钣金加工坊"`、`"现代空间"`、`"电梯制造"` 四个行业，末尾四卡齐亮收尾。

## 复用指引
- 复制 `template/cards/rack-focus-sector-fan.tsx` 与 `template/skins.ts`，直接把底层背景改为你的柔焦实拍视频（`blur(10px) brightness(0.36)`）即可实现电影跟焦感。
