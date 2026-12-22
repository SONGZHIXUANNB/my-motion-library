---
name: metric-roll-telemetry
标题: 大字滚数遥测
项目: 旧动效
类别: 数据信息图
输入: 文
语义: 数据, 钩子
能量: 高
时长: 3.0s (90 frames)
一句话: 超大等宽数字从起始值平滑冲刺定格，搭配右侧聚焦解读框与底部动态频谱波形
适用: 强力抛出核心战绩、百分比、效率倍增或粉丝体量
代码: template/cards/metric-roll-telemetry.tsx
---

## 视觉与动作
1. 遥测大卡缩放弹入，右上角锁定率徽章同步上升。
2. 核心等宽大字（`tabular-nums`）用 `ease-out` 曲线从 `startValue` 快速滚动到 `targetValue` 并发出强光晕。
3. 底部 32 根遥测音频波形条根据滚动进度逐根激活并持续律动。

## 节拍时序
- `0.00s–0.35s`（0–10f）：主卡片缩放落定。
- `0.20s–1.60s`（6–48f）：数字滚数冲刺 + 波形进度激活。
- `0.85s–3.00s`（26–90f）：右侧聚焦框弹入并保持波形律动。

## 可替换 CONFIG
```ts
{
  badge: "DATA TELEMETRY",
  headline: "模板化复用后：单条动效稳定产出率",
  startValue: 1,
  targetValue: 96,
  unit: "张动效卡",
  subLabel: "动作骨架锁死，只换数据与文案字段",
  calloutText: "一句点名即可精准调出，不抽卡、不走样",
}
```

## AI 点名调用词
> 请用「大字滚数遥测（`metric-roll-telemetry`）」让数字从 `1` 滚到 `"96"`，单位写 `"张动效卡"`。

## 复用指引
- 复制 `template/cards/metric-roll-telemetry.tsx` 与 `template/skins.ts`。
- 使用 `tabular-nums` 防止数字滚动过程中宽度抖动。
