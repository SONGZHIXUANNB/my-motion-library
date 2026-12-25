---
name: behind-text-parallax
标题: AI 抠像人后大字 3D 视差
项目: 视频工作流
类别: 人物互动
输入: 人(必需) + 文
语义: 钩子, 标题, 产品亮相
能量: 中高
时长: 3.2s (96 frames)
创建时间: 2026-12-24 10:50
一句话: 超大建筑感型号标题从 ROI 高精抠像人物头肩身后缓缓升起并伴随轻微横向视差漂移，人像层与底片 1:1 锁缩零重影，营造 Apple 发布会与时尚大片纵深
适用: 新章节开启、核心产品型号亮相或高质感人物开场，彻底替代廉价扫描线与文字压脸
代码: template/cards/behind-text-parallax.tsx
---

## 视觉与动作
1. 背景层为完整实拍视频（缓推 `1.00 → 1.03`），上方铺柔和顶部暗化渐变托出建筑感氛围。
2. 中间层 350px 超大标题从人物头肩背后沿 `translateY(220 → 0)` 升起，字距优雅收拢，驻留期与人物反向缓慢横向漂移读出真实 3D 纵深。
3. 前景层叠放经 ROI 紧裁切 AI 抠像（`ai_matte_roi.py`）生成的透明人物序列，与底片 **1:1 锁定同一缩放曲线**，确保人物稳居大字前方零遮挡、零重影。

## 节拍时序
- `0.00s–0.75s`（0–22f）：超大标题从人物身后升起、字距收拢，左上极简章节眉题同步浮现。
- `0.75s–2.65s`（22–80f）：标题与人物反向微漂，保持纯空间纵深呼吸。
- `2.65s–3.20s`（80–96f）：平滑收束淡出。

## 可替换 CONFIG
```ts
{
  giantTitle: "A6P",
  eyebrow: "02 · NEXT-GEN ARCHITECTURE",
  subtitle: "SPATIAL VISION ARCHITECTURE",
}
```

## AI 点名调用词
> 请用「AI 抠像人后大字 3D 视差（`behind-text-parallax`）」做第二幕开场，人后大字写 `"A6P"`，眉题写 `"02 · NEXT-GEN ARCHITECTURE"`。

## 复用指引
- 复制 `template/cards/behind-text-parallax.tsx` 与 `template/skins.ts`，将中间演示剪影替换为真实实拍底片与 `ai_matte_roi.py` 生成的透明人像 `<Img>` 序列，并锁死两层同一 `scale` 变量即可。
