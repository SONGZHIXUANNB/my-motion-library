---
name: liquid-glass-refraction-cards
标题: VisionOS 流体玻璃折射悬浮卡阵
项目: 通用商业
类别: 素材呈现
输入: 图 + 文
语义: 空间玻璃, 卖点展示, 产品矩阵, 焦点放大让位
能量: 高
时长: 8.4s (252 frames)
创建时间: 2026-12-25 12:04
一句话: 三块带光谱折射高光边的 3D 空间液态玻璃面板错落悬浮于流光焦散景深场中，虚拟摄像机沿左→中→右丝滑视差漫游推近，焦点面板自动向前浮起并掠过斜角镜面高光，全程纯 GPU 合成 60fps 呼吸
适用: 消费电子/空间计算/AI SaaS 产品卖点组合呈现、高端交互界面概念展示、核心特性三联立体巡览
代码: template/cards/liquid-glass-refraction-cards.tsx
---

## 视觉与动作
1. 舞台后方铺设缓慢游动的双色光学焦散光场，前方 3D 空间悬浮三块非对称液态玻璃面板（左侧：实时环形效能仪表；中央：旗舰实拍大图与品牌主宣言；右侧：三项核心规格进度条），每块面板配备双色光学折射描边与独立动态镜面扫光带。
2. 镜头开场以 `easeOutCubic` 轻盈推入，随后按连续分段 S 曲线依次向左侧仪表板 → 中央旗舰实拍主卡 → 右侧规格矩阵温柔视差漫游，末段优雅回正全景保持低频呼吸漂浮。
3. 所有焦点提亮、边光增强与扫光位移均采用纯 GPU 合成层（`transform` + `opacity`）实现，无多层模糊重绘卡顿，并按 `durationInFrames` 自适应任意口播时长。

## 节拍时序
- `0.00s–1.10s`（0–33f）：三块空间玻璃面板从微倾焦深中柔和滑入，焦散光斑启动游动。
- `1.10s–3.00s`（33–90f）：镜头微倾聚焦左侧空间效能环卡，环形进度顺滑生长至 `96%`。
- `3.00s–5.30s`（90–159f）：镜头滑移聚焦中央旗舰实拍主卡，镜面光谱斜扫，实拍大片缓推呼吸。
- `5.30s–7.10s`（159–213f）：镜头平滑右移聚焦右侧三项指标条，逐项点亮拉满。
- `7.10s–8.40s`（213–252f）：镜头回正全景收束，三面板持续微幅 3D 空间悬浮呼吸。

## 可替换 CONFIG
```ts
{
  eyebrow: "SPATIAL LIQUID GLASS · OPTICAL REFRACTION",
  leftCard: { tag: "NEURAL ENGINE", score: "96%", caption: "空间感知算力利用率" },
  centerCard: { tag: "FLAGSHIP EDITION", title: "空间计算新纪元", sub: "航空钛金与蓝宝石一体成型", image: "./assets/06_hardware.jpg" },
  rightCard: {
    tag: "CORE METRICS",
    items: [
      { label: "光学透光率", value: "99.4%", pct: 95 },
      { label: "帧间低延迟", value: "11 ms", pct: 88 },
      { label: "色域覆盖率", value: "P3 100%", pct: 100 },
    ],
  },
}
```

## AI 点名调用词
> 请用「VisionOS 流体玻璃折射悬浮卡阵（`liquid-glass-refraction-cards`）」展示我的产品三联特性，把 `leftCard`、`centerCard`（含实拍图）与 `rightCard` 替换成我的数据。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/liquid-glass-refraction-cards.tsx`，按需替换 `CONFIG` 中的图文数据与 `centerCard.image` 即可在 Remotion 中直接渲染。
