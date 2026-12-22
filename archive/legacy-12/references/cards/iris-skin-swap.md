---
name: iris-skin-swap
标题: 调色盘虹膜换肤
项目: 旧动效
类别: 转场结构
输入: 场
语义: 转场, 对比
能量: 高
时长: 2.5s (75 frames)
一句话: 右上角四色调色盘旋转触发圆形虹膜由角及全屏扫过，同一套组件瞬间换肤
适用: 演示皮肤系统/风格切换、从浅色教程风切换至深色硬核风
代码: template/cards/iris-skin-swap.tsx
---

## 视觉与动作
1. 右上角圆形四色调色盘按 `240°` 顺时针旋转。
2. 随着调色盘转动，以右上角为圆心展开一道不断扩大的圆形 `clip-path`（Iris Wipe），把同一套卡片结构从当前皮肤无缝切换到目标皮肤。

## 节拍时序
- `0.00s–0.40s`（0–12f）：原皮肤展示。
- `0.40s–1.60s`（12–48f）：调色盘旋转 + 虹膜圆弧扩散换肤。
- `1.60s–2.50s`（48–75f）：新皮肤稳态展示。

## 可替换 CONFIG
```ts
{
  fromSkin: "deep-orange",
  toSkin: "neon",
  headline: "动作做骨架 · 颜色当外皮",
  metric: "4 SKINS",
}
```

## AI 点名调用词
> 请用「调色盘虹膜换肤（`iris-skin-swap`）」演示把画面从 `"deep-orange"` 切换到 `"neon"`。

## 复用指引
- 复制 `template/cards/iris-skin-swap.tsx` 与 `template/skins.ts`，可在任意 `SkinId` 组合间做无缝虹膜切换。
