---
name: ar-spec-hud
标题: 实景微倾 AR 规格铭牌
项目: 视频工作流
类别: 实景贴片
输入: 人(可选) + 文
语义: 开场, 亮相, 产品介绍
能量: 中
时长: 3.5s (105 frames)
创建时间: 2026-12-22 14:08
一句话: 避开主体人物安全区，在画面右侧暗区浮现 10° 透视透明玻璃 AR 铭牌，配四角对焦框、扫描光带与错峰特性胶囊
适用: 展会探展、硬件开箱、实拍口播中首次亮出产品名称与核心规格参数
代码: template/cards/ar-spec-hud.tsx
---

## 视觉与动作
1. 左上角轻量呼吸状态胶囊率先淡入，锚定现场氛围。
2. 说到产品名拍点时，右侧 10° 微倾透视 AR 玻璃铭牌平滑滑入，自带四角对焦框与呼吸微浮。
3. 一道主题色扫描光带自上而下扫过铭牌，底部 3 枚特性胶囊错峰弹入高亮。

## 节拍时序
- `0.00s–0.40s`（0–12f）：左上状态标签淡入，右侧留白铺垫。
- `0.40s–1.10s`（12–33f）：AR 铭牌弹簧滑入 + 四角对焦框定型。
- `0.55s–1.60s`（16–48f）：水平扫描光带扫过面板，3 枚特性胶囊每 `0.2s` 错峰点亮。
- `1.60s–3.50s`（48–105f）：轻微呼吸漂浮稳态展示。

## 可替换 CONFIG
```ts
{
  liveBadge: "NOVA · PRO SERIES",
  topTag: "NEWLY UPGRADED",
  metaRight: "FLAGSHIP SERIES",
  heroTitle: "P-SERIES",
  specs: ["HIGH-SPEED", "NEXT ERA", "PRECISION"],
}
```

## AI 点名调用词
> 请用「实景微倾 AR 规格铭牌（`ar-spec-hud`）」在右侧实景暗区亮相，主标题写 `"P-SERIES"`，特性标签写 `"HIGH-SPEED"`、`"NEXT ERA"`、`"PRECISION"`。

## 复用指引
- 复制 `template/cards/ar-spec-hud.tsx` 与 `template/skins.ts`，直接叠在实拍视频上方即可，默认严格避开左侧/中央人物安全区。
