---
name: editorial-fan-spotlight
标题: 商业大片扇形发牌聚光轮播
项目: 通用商业
类别: 素材呈现
输入: 图 + 文
语义: 多图发牌, 扇形精选, 焦点放大让位
能量: 高
时长: 4.8s (144 frames)
创建时间: 2026-12-25 10:16
一句话: 四张 16:9 实拍商业视觉图斜飞展开为立体扇形卡阵，聚光灯按节拍轮流抽出一张放大居中并同步切换底部说明，其余卡片退后压暗营造景深
适用: 作品集精选、多场景方案轮播、四大核心卖点实拍展示、品牌视觉大片巡礼等「并列展示/精选聚焦」口播段落
代码: template/cards/editorial-fan-spotlight.tsx
---

## 视觉与动作
1. `0.0s–0.8s` 四张横屏实拍视觉卡从中心弹性斜飞展开为对称 3D 扇形卡阵。
2. `0.8s–4.8s` 聚光灯依次轮流抽中第 1–4 张卡：当前焦点卡自动回正倾角、放大至 `1.18×` 居于前景并点亮描边，其余卡片退回扇形背景并压暗亮度，底部居中胶囊同步切换说明文案。

## 节拍时序
- `0.00s–0.80s`（0–24f）：四张实拍图弹性斜飞发牌展开。
- `0.80s–1.80s`（24–54f）：聚光 01 · 包豪斯几何光影建筑切面。
- `1.80s–2.80s`（54–84f）：聚光 02 · 电影级全画幅光学镀膜微距。
- `2.80s–3.80s`（84–114f）：聚光 03 · 未来极简导演数字工作空间。
- `3.80s–4.80s`（114–144f）：聚光 04 · 水晶棱镜折射焦散光影静物。

## 可替换 CONFIG
```ts
{
  eyebrow: "EDITORIAL FAN DECK · SPOTLIGHT",
  cards: [
    { tag: "01 · ARCHITECTURE", caption: "聚光 01 · 包豪斯几何光影建筑切面", image: "./assets/01_arch.jpg" },
    { tag: "02 · OPTICS LAB", caption: "聚光 02 · 电影级全画幅光学镀膜微距", image: "./assets/02_optics.jpg" },
    { tag: "03 · DIRECTOR STUDIO", caption: "聚光 03 · 未来极简导演数字工作空间", image: "./assets/03_studio.jpg" },
    { tag: "04 · LIGHT PRISM", caption: "聚光 04 · 水晶棱镜折射焦散光影静物", image: "./assets/04_prism.jpg" },
  ],
}
```

## AI 点名调用词
> 请用「商业大片扇形发牌聚光轮播（`editorial-fan-spotlight`）」展示我的 4 张实拍素材图，替换 4 张图的 `image` 与 `caption`。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/editorial-fan-spotlight.tsx`，替换 `CONFIG.cards` 即可。
