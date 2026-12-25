---
name: popout-letterbox-crush
标题: AI 抠像 3D 破框黑场挤压
项目: 视频工作流
类别: 实景贴片
输入: 人 + 场 + 文
语义: 高潮, 金句, 强调, 破框
能量: 高
时长: 3.0s (90 frames)
创建时间: 2026-12-23 17:29
一句话: 上下深黑电影遮幅从顶底猛烈压缩至人物胸口形成高对比光学窄缝，AI 抠像人物头肩 3D 破框而出，黑场区炸出高张力金句
适用: 关键金句收束、品牌核心优势宣告、高张力节奏反转，需要用真人与黑场强对比制造电影预告片级冲击感时
代码: template/cards/popout-letterbox-crush.tsx
---

## 视觉与动作
1. 底层为原始实拍背景，随遮幅压缩同步做极微幅推进（`1.00 → 1.035`），两侧加暗角聚焦主体。
2. 中层上下两道深黑电影遮幅以强加减速曲线猛烈向中央挤压至胸口高度，留下约 `170px` 高对比光影描边窄缝；黑场区依次弹出眉标、主标题与高亮冲击末词。
3. 最顶层叠加 1:1 同轴缩放的 AI 精抠人像透明层（建议 `rembg` + 边缘消色溢 Color Decontamination + 3 帧时域平滑），头肩与手势直接冲破上下黑场形成裸眼 3D 破框感。

## 节拍时序
- `0.00s–0.15s`（0–4f）：全屏实拍铺垫。
- `0.15s–0.68s`（4–20f）：上下黑场猛烈向胸口压缩，人像层同步浮现破框。
- `0.62s–0.95s`（18–29f）：黑场内主标与高亮末词依次砸落定格。
- `0.95s–2.65s`（29–80f）：高张力稳态呼吸保持（Hold）。
- `2.65s–3.00s`（80–90f）：黑场迅速回弹展开，顺滑衔接下一幕。

## 可替换 CONFIG
```ts
{
  eyebrow: "A6P // PROCESS BREAKTHROUGH",
  leftTag: "02 // A6P SCANNING",
  headlineTop: "REAL",
  headlineMid: "COMPETITIVE",
  accentWord: "EDGE",
  slitTopPct: 46.8,
  slitBottomPct: 37.5,
  cutoutSrc: "", // 实际项目传入 AI 抠像透明 PNG / 序列帧路径，留空显示内置矢量人像示意
}
```

## AI 点名调用词
> 请用「AI 抠像 3D 破框黑场挤压（`popout-letterbox-crush`）」做高潮金句镜，主标写 `"REAL COMPETITIVE"`，高亮末词写 `"EDGE"`，黑场压到人物胸口并让人物破框浮出。

## 复用指引
- 复制 `template/cards/popout-letterbox-crush.tsx` 与 `template/skins.ts`。
- 实际项目务必保证**底层实拍视频与顶层 AI 抠像共享完全一致的 `scale` 缩放值**，避免缝隙边缘出现双影；在 Windows 中文路径导出 PNG 序列时请使用 `PIL.Image.save()` 替代 `cv2.imwrite()`。
