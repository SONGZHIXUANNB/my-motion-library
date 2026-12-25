---
name: z-axis-metal-deck
标题: 3D 纵深材质叠片抽换终镜
项目: 视频工作流
类别: 素材呈现
输入: 文
语义: 列举, 归纳, 收尾, 品牌
能量: 高
时长: 4.8s (144 frames)
创建时间: 2026-12-23 17:30
一句话: 3 块带金属扫光的 3D Z 轴斜向叠片依次前推切换，随后高速坍缩爆开一道光峰，轰然展开品牌总结大字与三联家族卡片收尾
适用: 多材质/多工位/多模块快速演绎后的终镜大收束，将零散特性瞬间汇聚为“一台搞定 / 一体化品牌家族”高燃落幕
代码: template/cards/z-axis-metal-deck.tsx
---

## 视觉与动作
1. 前半段（`0.00s–2.65s`）：告别平铺横排 3 卡片，3 块斜倾 `rotateY(-14deg) rotateX(8deg)` 的金属材质叠片沿 3D Z 轴纵深错位排布，依次弹入前推并掠过一道反光扫光。
2. 坍缩爆破（`2.60s–2.95s`）：3 块叠片瞬间向画面中心极速坍缩（`scale 1.0 → 0.28`），在零点爆开一记高能白橙径向光峰。
3. 终镜落幕（`2.85s–4.80s`）：光峰中轰然展开巨幅品牌总结主标、中心双向扩展高光细线与下方 3 枚家族微缩卡片，末尾留足 `≥1.3s` 稳态呼吸。

## 节拍时序
- `0.00s–0.88s`（0–26f）：叠片 01 入场高亮扫光。
- `0.85s–1.75s`（26–52f）：叠片 02 沿 Z 轴前推接棒。
- `1.70s–2.60s`（51–78f）：叠片 03 点亮收尾列举。
- `2.60s–2.95s`（78–89f）：三片高速向中心坍缩 + 光峰爆发。
- `2.85s–4.80s`（86–144f）：巨幅品牌大字与三联家族卡稳态定格。

## 可替换 CONFIG
```ts
{
  deckEyebrow: "MODULAR SERIES // FLAGSHIP EDITION",
  slabs: [
    { code: "STATION 01", title: "TITANIUM CORE", spec: "PRECISION UNIBODY CRAFT" },
    { code: "STATION 02", title: "STAINLESS STEEL", spec: "MIRROR EDGE FINISH" },
    { code: "STATION 03", title: "ALUMINUM ALLOY", spec: "HIGH-SPEED BATCH" },
  ],
  finaleEyebrow: "ALL WITH",
  finalePrefix: "ONE",
  finaleAccent: "MACHINE",
  lineup: [
    { name: "S SERIES", role: "DUAL-CHUCK TUBE" },
    { name: "A6P", role: "SPATIAL ENGINE" },
    { name: "L SERIES", role: "PRO STUDIO EDITION" },
  ],
}
```

## AI 点名调用词
> 请用「3D 纵深材质叠片抽换终镜（`z-axis-metal-deck`）」依次展示 `"TITANIUM CORE"`、`"STAINLESS STEEL"`、`"ALUMINUM ALLOY"`，最后坍缩炸出 `"ALL WITH ONE MACHINE"` 终镜。

## 复用指引
- 复制 `template/cards/z-axis-metal-deck.tsx` 与 `template/skins.ts`，可在终镜的三联 `lineup` 卡中嵌入实际产品的暗调 3D 缩略渲染图，气场更强。
