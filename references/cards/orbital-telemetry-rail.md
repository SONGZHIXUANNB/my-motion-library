---
name: orbital-telemetry-rail
标题: 3D 弧形光轨纵列微图节点
项目: 视频工作流
类别: 数据信息图
输入: 人(可选) + 文
语义: 列举, 数据, 结构, 对比
能量: 中
时长: 4.5s (135 frames)
创建时间: 2026-12-23 17:29
一句话: 左侧保留清晰实拍人物呼吸区，右侧绘出 3D 发光弧形光轨并沿弧线纵列 3 组无框动态微图节点，以连续 spring 弹性依次聚焦
适用: 替代千篇一律的“柔焦黑底横排三卡片”，用于三大技术优势、三项性能指标或三阶段能力拆解且需保留清晰真人互动时
代码: template/cards/orbital-telemetry-rail.tsx
---

## 视觉与动作
1. 画面左侧保持清晰人物主体区，右半区叠加柔和深色过渡遮罩形成无边界科技舞台。
2. `0.15s–0.90s` 一条渐变发光 3D 弧形光轨自上而下描绘成形，3 组无框极简微图节点沿弧线错位停靠（上：速度攀升折线、中：稳态锁定示波线、下：成本下探柱图）。
3. 随着口播节拍，3 个节点按连续 `spring()` 物理缓动依次放大点亮、底线切换主题高亮色，其余节点柔和让位，零生硬阶跃跳变。

## 节拍时序
- `0.00s–0.90s`（0–27f）：弧形主光轨平滑绘出，3 节点错峰滑入。
- `0.95s–2.10s`（29–63f）：节点 01 聚焦点亮，上升速度曲线实时绘制。
- `2.10s–3.25s`（63–98f）：节点 02 接力点亮，振荡波形收敛锁死为平直稳态线。
- `3.25s–4.50s`（98–135f）：节点 03 点亮，降本阶梯柱图升起并稳态留白。

## 可替换 CONFIG
```ts
{
  headerTag: "COPPER CUTTING // THREE BREAKTHROUGHS",
  nodes: [
    { num: "01", title: "EFFICIENT", sub: "Faster copper throughput", kind: "efficient" },
    { num: "02", title: "STABLE", sub: "Zero back-reflection halt", kind: "stable" },
    { num: "03", title: "ECONOMICAL", sub: "Lower cost per part", kind: "economical" },
  ],
}
```

## AI 点名调用词
> 请用「3D 弧形光轨纵列微图节点（`orbital-telemetry-rail`）」展示三大突破点 `"EFFICIENT"`、`"STABLE"`、`"ECONOMICAL"`，左侧留出清晰主持人空间。

## 复用指引
- 复制 `template/cards/orbital-telemetry-rail.tsx` 与 `template/skins.ts`，可直接作为透明前景叠层盖在左置实拍视频之上。
