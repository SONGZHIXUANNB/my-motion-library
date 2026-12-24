---
name: semantic-card-flip-3d
标题: 3D 180° 深转白语义翻牌
项目: 视频工作流
类别: 素材呈现
输入: 文
语义: 列举, 对比, 结论
能量: 中高
时长: 4.0s (120 frames)
创建时间: 2026-12-24 10:50
一句话: 3 张深炭黑功能/行业卡片立于暗色舞台，随口播逐张执行 4f 反向蓄力 → 180° Y 轴加速翻转 → 弹簧回稳，正面翻成高反差瓷白结论卡并掠过物理受光
适用: “行业/功能 → 核心成果”成对连报叙事，替代平铺卡片扇形，极高视觉对比与发布会质感
代码: template/cards/semantic-card-flip-3d.tsx
---

## 视觉与动作
1. 3 张深色哑光正面卡依次轻弹入场，下方配随角度动态缩放的真实地面投影。
2. 到达各自触发拍点时，卡片先反向后仰 `-10°` 蓄力（4 帧），随即前移 `translateZ(62px)` 沿 Y 轴加速翻至 `192°` 并由物理弹簧回落至 `180°`。
3. 翻过 `90°` 侧棱瞬间掠过角度联动高光，正面无缝反相为高反差**瓷白结论卡**，揭出大号结论词与收益说明（严禁在 `preserve-3d` 节点挂 `filter` 或半透明以保真 3D 透视）。

## 节拍时序
- `0.00s–0.45s`（0–14f）：3 张深炭黑正面卡片错峰入场站稳。
- `0.65s / 1.55s / 2.45s`：3 张卡片依次执行 180° 语义翻牌，逐张亮出瓷白成果面。
- `3.10s–4.00s`（93–120f）：全排瓷白成果卡稳态呼吸驻留。

## 可替换 CONFIG
```ts
{
  eyebrow: "IDEAL INDUSTRIES · PERFORMANCE REVEAL",
  cards: [
    { index: "01", frontTitle: "FURNITURE", frontSub: "Tubular frames", backHeadline: "ZERO BURR", backSub: "Ready-to-weld joints" },
    { index: "02", frontTitle: "LEISURE GOODS", frontSub: "Fitness & outdoor", backHeadline: "HIGH SPEED", backSub: "230 r/min agile batch" },
    { index: "03", frontTitle: "JOB SHOPS", frontSub: "Custom orders", backHeadline: "FAST SWITCH", backSub: "1.0s centering · zero scrap" },
  ],
}
```

## AI 点名调用词
> 请用「3D 180° 深转白语义翻牌（`semantic-card-flip-3d`）」展示 3 个应用场景与对应收益。

## 复用指引
- 复制 `template/cards/semantic-card-flip-3d.tsx` 与 `template/skins.ts`，修改 `CONFIG.cards` 的正反面文案即可直接跨片复用。
