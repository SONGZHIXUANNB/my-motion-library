---
name: carousel-3d-fan
标题: 3D 扇形卡片阵
项目: 旧动效
类别: 素材呈现
输入: 图 + 文
语义: 列举, 例证
能量: 中
时长: 3.6s (108 frames)
一句话: 五张卡片在透视空间里呈扇面弧形展开，中央主卡发光悬浮并支持多图/指标陈列
适用: 同时展示多组功能模块、多张对比截图或产品多视角集锦
代码: template/cards/carousel-3d-fan.tsx
---

## 视觉与动作
1. 五张卡片以中间主卡为锚点，左右对称向外做 `translateX` + `rotateY` 透视扇形展开，自带景深层叠顺序。
2. 中央卡片保持高对比边框与光晕，所有卡片做极轻的悬浮呼吸，避免静止僵硬。

## 节拍时序
- `0.00s–0.70s`（0–21f）：标题入场，五张 3D 卡片从中央向两侧依次扇形展开。
- `0.70s–3.60s`（21–108f）：微幅呼吸浮动 Hold。

## 可替换 CONFIG
```ts
{
  headline: "五大口播场景 · 一套 3D 卡片阵",
  subline: "空间景深与透视倾角已锁定，可替换为任意截图或指标",
  items: [
    { code: "01", category: "SPATIAL", metric: "3D", title: "空间与运镜" },
    // ... 共 5 项
  ],
}
```

## AI 点名调用词
> 请用「3D 扇形卡片阵（`carousel-3d-fan`）」把这 5 个卖点呈扇形展示出来。

## 复用指引
- 复制 `template/cards/carousel-3d-fan.tsx` 与 `template/skins.ts`，搭配 `iris-skin-swap` 可直观展示“同骨架换肤”。
