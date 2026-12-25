---
name: multi-blade-shutter-wipe
标题: 5 叶片哑光光闸错峰揭幕
项目: 视频工作流
类别: 转场结构
输入: 场 + 文
语义: 转场, 高潮切入, 并行
能量: 高
时长: 2.4s (72 frames)
创建时间: 2026-12-23 17:30
一句话: 5 条带交替主题色锐利高光边的垂直哑光光闸以 0.05s 密错峰向上急速切开，瞬间揭露高燃全屏 3D 场景与双区同步状态标牌
适用: 替代重复使用的单线扫屏，用于大幅面建筑/产品全景、双区并行舞台或电影感大场景的强节奏利落切入
代码: template/cards/multi-blade-shutter-wipe.tsx
---

## 视觉与动作
1. 画面由 5 条等宽垂直深色哑光光闸严密闭合覆盖，底缘分别点亮交替主题色与对照色细锐高光刃。
2. `0.15s` 起 5 条光闸以 `0.05s` 密错峰向上疾速抽离（配立体声百叶波浪声），瞬间揭露背后全屏 3D 高燃场景。
3. 光闸撤空后，左右双区同步状态胶囊从顶部轻弹落位，并通过带脉冲光点的空间折线直接锚定下方双展示区。

## 节拍时序
- `0.00s–0.15s`（0–4f）：5 叶片光闸闭合蓄势。
- `0.15s–0.75s`（4–23f）：5 条光闸错峰急速向上切开揭幕。
- `0.65s–1.15s`（20–35f）：左右双区同步状态标牌与 AR 折线引线同步落位。
- `1.15s–2.40s`（35–72f）：稳态呼吸展示与脉冲锚点闪烁。

## 可替换 CONFIG
```ts
{
  zoneALabel: "ZONE A · PRIMARY",
  zoneATitle: "SPATIAL DESIGN ENGINE",
  zoneBLabel: "ZONE B · REALTIME",
  zoneBTitle: "CINEMA RENDER CORE",
  centerCaption: "DUAL-STAGE FLAGSHIP ARCHITECTURE",
}
```

## AI 点名调用词
> 请用「5 叶片哑光光闸错峰揭幕（`multi-blade-shutter-wipe`）」切入全屏双区场景，左区写 `"SPATIAL DESIGN ENGINE"`，右区写 `"CINEMA RENDER CORE"`。

## 复用指引
- 复制 `template/cards/multi-blade-shutter-wipe.tsx` 与 `template/skins.ts`，将底层的演示舞台直接替换为你的全屏 3D 视频或主画面即可。
