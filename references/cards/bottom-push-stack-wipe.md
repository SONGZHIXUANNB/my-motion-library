---
name: bottom-push-stack-wipe
标题: 刚性底边顶推换幕
项目: 视频工作流
类别: 转场结构
输入: 场 + 文
语义: 转场, 章节, 并行
能量: 中高
时长: 2.6s (78 frames)
创建时间: 2026-12-24 10:51
一句话: 新场景连同底色以重 ease-out 曲线从底边刚性上推 1080px，物理顶出旧画面，上缘配 56px 接触阴影与 2px 受光接缝边，质感扎实利落
适用: 段落大换幕、从实拍/3D 切入工艺流程或并行产能展示，取代平淡淡入淡出
代码: template/cards/bottom-push-stack-wipe.tsx
---

## 视觉与动作
1. 新旧两整屏共用同一条重 ease-out 曲线 `cubic-bezier(0.12, 0.9, 0.2, 1)`，旧屏 `translateY(0 → -1080px)`、新屏 `translateY(+1080px → 0)` 严格刚性贴合零滑差。
2. 推进期间新屏顶缘亮出 `56px` 渐变接触阴影与 `2px` 亮色受光缝，落定瞬间自然隐去，强化真实物理推栈手感。
3. 推入到位后（~95%），新幕内的主标题与双轨并行流动带再顺势抬起展示。

## 节拍时序
- `0.00s–0.32s`（0–10f）：旧屏稳态展示。
- `0.32s–0.85s`（10–26f）：刚性底边顶推换幕完成，接触阴影随动。
- `0.62s–1.10s`（19–33f）：新幕标题与双轨并行流带弹入启动。
- `1.10s–2.60s`（33–78f）：并行流动带匀速运行展示。

## 可替换 CONFIG
```ts
{
  oldLabel: "OUTGOING SCENE · 3D VIEW",
  eyebrow: "ZERO-WAIT SYNCHRONIZED WORKFLOW",
  headlineLead: "CONTINUOUS,",
  headlineAccent: "TIME-SAVING",
  headlineTail: "THROUGHPUT",
  trackALabel: "TRACK A · ACTIVE CUTTING",
  trackBLabel: "TRACK B · PARALLEL LOADING / UNLOADING",
}
```

## AI 点名调用词
> 请用「刚性底边顶推换幕（`bottom-push-stack-wipe`）」把上一镜顶出画外，新幕主标题写 `"CONTINUOUS, TIME-SAVING THROUGHPUT"`。

## 复用指引
- 复制 `template/cards/bottom-push-stack-wipe.tsx` 与 `template/skins.ts`，将旧幕层替换为上一镜头内容、新幕层替换为你自己的目标内容即可。
