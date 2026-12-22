---
name: impact-keyword-slam
标题: 冲击词锤标题
项目: 旧动效
类别: 字幕花字
输入: 文
语义: 钩子, 标题
能量: 高
时长: 2.5s (75 frames)
一句话: 高能大字从前景重砸落定并触发发光冲击环，副标题随后滑出锁定记忆点
适用: 开场前 3 秒抢注意力、抛出颠覆性结论或大数字标题
代码: template/cards/impact-keyword-slam.tsx
---

## 视觉与动作
1. 背景网格中心亮起径向高光与准星四角框，主关键词从 `scale(1.85)` + `blur(10px)` 快速重砸回 `scale(1)`。
2. 重砸落定瞬间触发向外扩散的发光冲击环（Shockwave Ring）与微幅相机震动衰减。
3. 下方副标题胶囊条在落定后 `0.25s` 从左向右揭幕滑出，形成强对比视觉锚点。

## 节拍时序
- `0.00s–0.33s`（0–10f）：主关键词重砸缩放入场 + 冲击波环扩散。
- `0.33s–0.80s`（10–24f）：顶部标签与副标题胶囊弹入。
- `0.80s–2.50s`（24–75f）：稳态呼吸 Hold（准星框保持微弱呼吸脉冲）。

## 可替换 CONFIG
```ts
{
  kicker: "CORE BREAKTHROUGH",
  keyword: "从零开始 0",
  subline: "问题不在提示词，而在于每次都让 AI 重新写一遍",
}
```

## AI 点名调用词
> 请用「冲击词锤标题（`impact-keyword-slam`）」把 `"从零开始 0"` 作为主关键词重砸入场，副标题写 `"问题不在提示词，而在于每次都让 AI 重新写一遍"`。

## 复用指引
- 复制 `template/cards/impact-keyword-slam.tsx` 与 `template/skins.ts`，通过 `config` 传入任意 `keyword` 与 `subline`。
- `keyword` 建议控制在 2–8 个汉字或 1 个核心数字内，避免换行削弱冲击感。
