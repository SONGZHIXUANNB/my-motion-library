---
name: text-as-mask-portal
标题: 巨型字形镂空窗透视穿屏
项目: 视频工作流
类别: 转场结构
输入: 场 + 文
语义: 转场, 高潮切入, 品牌亮相
能量: 高
时长: 2.8s (84 frames)
一句话: 巨型粗体字母作为 SVG 遮罩窗口透出流动的 3D/产品实景，短暂吸气后沿实心笔画中心对数加速 44× 穿屏接管全屏，全程无激光扫屏套路
适用: 替代老套的激光扫屏或闪白转场，把品牌型号字母与高潮产品画面合二为一，从字形直接“走进”产品世界
代码: template/cards/text-as-mask-portal.tsx
---

## 视觉与动作
1. 暗调编辑部舞台展开，顶部眉题与底部副题淡入，正中央巨型粗体字母作为 SVG `mask-image` 窗口透出内部缓慢横移的高对比产品/3D 画面。
2. 短暂驻留看清字母与窗内画面后，字形执行 4 帧轻吸气蓄力（`1.0 → 0.955`），眉题同步退场。
3. 字形以对数曲线 `S = 0.955 × (44/0.955)^(u^1.8)` 沿**实心笔画中心**极速放大穿屏，内部画面同步反缩放 `1/S` 保证零拉伸畸变；笔画撑满视口后全屏层无缝叠盖接管（外层铺不透明封底板防半透明漏底闪白）。

## 节拍时序
- `0.00s–0.30s`（0–9f）：舞台展开，巨型字母窗落位，窗内画面开始缓慢漂移。
- `0.30s–1.10s`（9–33f）：窗内画面流动展示，字母轮廓清晰可读。
- `1.10s–1.25s`（33–38f）：4 帧轻吸气蓄力，眉题/副题退场。
- `1.25s–1.80s`（38–54f）：44× 对数穿屏接管全屏，无闪白无缝交接。
- `1.80s–2.80s`（54–84f）：全屏主画面稳态微推与标题落定呼吸。

## 可替换 CONFIG
```ts
{
  letter: "S",
  eyebrow: "INSIDE THE ARCHITECTURE",
  subline: "DUAL-CHUCK PASS · PRECISION CUTTING",
  revealTitle: "FULL-SCREEN 3D WORLD",
  revealTag: "SEAMLESS PORTAL ENTRY",
}
```

## AI 点名调用词
> 请用「巨型字形镂空窗透视穿屏（`text-as-mask-portal`）」切入产品高潮画面，镂空字母改成 `"S"`，眉题写 `"INSIDE THE ARCHITECTURE"`。

## 复用指引
- 复制 `template/cards/text-as-mask-portal.tsx` 与 `template/skins.ts`，将窗内与接管层的演示内容替换为你的 `<OffthreadVideo>` 或产品截图即可；换字母时确保 `transformOrigin` 落在实心笔画上。
