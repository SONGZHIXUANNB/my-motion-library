---
name: beat-burst-counter
标题: 持续累格发牌计时阵
项目: 视频工作流
类别: 数据信息图
输入: 文
语义: 时序, 产能, 速度证明
能量: 高
时长: 4.0s (120 frames)
一句话: 顶部等宽大计时器同步飙升，下方 6 枚竖格像发牌般沿弧线逐拍点亮落定，结束后一道能量光带从左到右全幅横扫
适用: 演示“1 秒完成多件加工”“1 分钟生成 6 条方案”等单位时间高速产能爆发
代码: template/cards/beat-burst-counter.tsx
---

## 视觉与动作
1. 面板呈现 6 枚待命竖格与 `0.00s` 计时器。
2. 爆发拍点触发后，计时器平滑飙升至 `1.00s`；6 枚成品图标以 `0.13s` 错开像发牌一样沿左上弧线旋转落格点亮（亮过不熄），底栏同步累计 `1/6 → 6/6`。
3. 全部落定后，一道发光能量带自左向右横扫整片格子并点亮总结徽章。

## 节拍时序
- `0.00s–0.45s`（0–14f）：面板入场待命。
- `0.45s–1.85s`（14–56f）：计时器从 `0.00s → 1.00s` 狂飙，6 枚卡片弧线发牌逐格点亮。
- `1.85s–2.60s`（56–78f）：整片格子自左向右光带横扫并点亮完成徽章。
- `2.60s–4.00s`（78–120f）：高光定格 Hold。

## 可替换 CONFIG
```ts
{
  kicker: "ONE-SECOND BURST · 一秒极速出件",
  headline: "MULTI-PART OUTPUT",
  durationTargetSec: 1.0,
  count: 6,
  itemLabel: "PART",
  summaryBadge: "1.00s · 6+ PARTS FINISHED",
}
```

## AI 点名调用词
> 请用「持续累格发牌计时阵（`beat-burst-counter`）」展示 `"1.00s"` 内完成 `6` 个零件的极速产能，底部总结写 `"1.00s · 6+ PARTS FINISHED"`。

## 复用指引
- 复制 `template/cards/beat-burst-counter.tsx` 与 `template/skins.ts`，替换 `CONFIG` 的数量、目标秒数和卡片内部图形即可通吃各行业效率演示。
