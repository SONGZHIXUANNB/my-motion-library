---
name: dual-metric-scorecard
标题: 双栏 3D 多维评测进度卡
项目: 通用商业
类别: 数据信息图
输入: 文
语义: 对比, A/B 评测, 跑分复盘
能量: 中高
时长: 4.8s (144 frames)
创建时间: 2026-12-24 15:14
一句话: 左右两张微倾 3D 玻璃评测卡同屏展开，三条维度进度条错峰推进并与底部双轨耗时竞速条联动，最终高亮锁定综合胜出者
适用: 模型盲测、旗舰芯片/硬件横评、双方案 KPI 复盘、A/B 商业实验结论等「对比与数量」口播段落（对应工作流 M06/D01）
代码: template/cards/dual-metric-scorecard.tsx
---

## 视觉与动作
1. 左右两张带对称 3D 透视倾角（`±6deg`）的玻璃评测卡弹性入场，中间浮现极简 `VS` 发光徽标。
2. 三项维度进度条（如能效比 / 图形渲染 / 端侧 AI）按 `0.22s` 错峰推进，百分比数字同源同步滚动，领先项自动点亮强调色。
3. 底部双轨竞速耗时条同步推进并揭晓最终成本/耗时差，胜出卡边框发光并弹出 `WINNER` 徽章。

## 节拍时序
- `0.00s–0.55s`（0–16f）：顶部标题与左右 3D 倾角评测卡弹性入场。
- `0.55s–2.50s`（16–75f）：三组多维进度条错峰填充，数字同步递增。
- `2.50s–3.60s`（75–108f）：底部双轨耗时/成本竞速条推进并定格差值。
- `3.60s–4.80s`（108–144f）：胜出侧描边高亮 + 结论徽章弹出稳态呼吸。

## 可替换 CONFIG
```ts
{
  eyebrow: "BENCHMARK LAB · HEAD-TO-HEAD REVIEW",
  headline: "旗舰端侧芯片实测：三维度盲测复盘",
  left: {
    badge: "MODEL A · WINNER",
    name: "A19 Pro 旗舰架构",
    subtitle: "高能效 · 强表现力",
    metrics: [
      { label: "能效表现", value: 94 },
      { label: "图形渲染", value: 89 },
      { label: "端侧推理", value: 92 },
    ],
    timeLabel: "单轮实测耗时",
    timeText: "25 分钟",
    timePct: 68,
  },
  right: {
    badge: "MODEL B",
    name: "X-Gen Ultra 平台",
    subtitle: "稳健 · 工程向",
    metrics: [
      { label: "能效表现", value: 81 },
      { label: "图形渲染", value: 86 },
      { label: "端侧推理", value: 78 },
    ],
    timeLabel: "单轮实测耗时",
    timeText: "35 分钟",
    timePct: 95,
  },
}
```

## AI 点名调用词
> 请用「双栏 3D 多维评测进度卡（`dual-metric-scorecard`）」对比 `"方案 A"` 和 `"方案 B"` 的三项实测维度与底部耗时差。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/dual-metric-scorecard.tsx`，替换 `CONFIG.left` 与 `CONFIG.right` 即可。
