---
name: tier-scan-winner
标题: 三档扫描择优领跑卡
项目: 视频工作流
类别: 强调标注
输入: 人(可选) + 文
语义: 判断, 择优, 结论
能量: 中
时长: 2.8s (84 frames)
创建时间: 2026-12-22 14:10
一句话: 并排展示三档相对性能进度条（无虚构分数），一道光带横向扫过后，优胜档打勾放大移至前景并亮出核心卖点胶囊
适用: 产品“行业领先”结论、多方案比选定案、左侧保留真人右侧出评测结论
代码: template/cards/tier-scan-winner.tsx
---

## 视觉与动作
1. 右侧面板滑入并排出三档相对性能进度条（常规 / 行业基准 / 本品领跑），绝不编造无出处分数。
2. 一道主题色竖向扫描光带从左到右扫过三张卡片。
3. 扫过瞬间，优胜项亮起成功绿勾 `✓`、微微前移放大并弹出 2 枚真实卖点标签，其余两档自然压暗退后。

## 节拍时序
- `0.00s–0.45s`（0–14f）：三档卡片错峰滑入、进度条拉出。
- `0.45s–1.15s`（14–35f）：横向扫描光带扫过比选。
- `0.95s–1.45s`（28–44f）：优胜项打勾放大突出、非选项压暗退后。
- `1.45s–2.80s`（44–84f）：稳态展示 Hold。

## 可替换 CONFIG
```ts
{
  kicker: "PERFORMANCE TIER",
  headline: "INDUSTRY-LEADING",
  topBadge: "✓ TOP TIER",
  tiers: [
    { label: "CONVENTIONAL", tag: "STANDARD", barPct: 58, winner: false },
    { label: "INDUSTRY AVG", tag: "BASELINE", barPct: 74, winner: false },
    { label: "NOVA PRO SERIES", tag: "LEADING", barPct: 98, winner: true },
  ],
  winnerClaims: ["+15% MAX SPEED", "1s MULTI-PART"],
}
```

## AI 点名调用词
> 请用「三档扫描择优领跑卡（`tier-scan-winner`）」展示 `"INDUSTRY-LEADING"` 领跑结论，优胜项写 `"NOVA PRO SERIES"`，卖点标签写 `"+15% MAX SPEED"` 和 `"1s MULTI-PART"`。

## 复用指引
- 复制 `template/cards/tier-scan-winner.tsx` 与 `template/skins.ts`，默认右侧排布可直接叠在实拍口播人物右侧。
