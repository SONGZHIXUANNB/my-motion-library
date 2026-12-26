---
name: live-floating-social-toast
标题: 实景悬浮爆款口碑通知胶囊群
项目: 通用商业
类别: 实景贴片
输入: 场 + 文
语义: 口碑, 市场反响, 热点爆发, 社交证明
能量: 中高
时长: 5.4s (162 frames)
创建时间: 2026-12-25 16:54
一句话: 柔和实拍底景上方，4 枚 VisionOS 流体磨砂通知与口碑热议胶囊错峰弹性浮现并伴随互动计数实时跃升与 3D 微漂，直观呈现市场爆火反响
适用: 展现新品全网刷屏口碑、用户真实好评汇总、行业热点爆发与社媒增长证明
代码: template/cards/live-floating-social-toast.tsx
---

## 视觉与动作
1. **实拍活底景 + 错峰弹性弹出**：底层实拍画面保持柔焦呼吸微推，4 枚错落分布于画面四象限的半透磨砂口碑/消息胶囊依次以轻快 `easeOutBack` 弹性弹出，零堆叠遮挡。
2. **动态互动指标同频跃升**：每枚胶囊内嵌色彩标识头像圈、来源标签、真实感短评与实时上跳的点赞/热议数字，底部汇总栏亮出总曝光/好评率印证。
3. **独立 3D 微漂与持续生命力**：4 枚胶囊各自带独立相位轻微悬浮漂移，全程保持灵动空气感不僵死。

## 节拍时序（按总时长归一化自适应）
- `0%–14%`：实拍底景缓推淡入，顶栏热点脉冲标签亮起。
- `14%–66%`：4 枚口碑/热点胶囊按 `01 → 02 → 03 → 04` 错峰弹入，互动计数同步跳升。
- `66%–100%`：四枚胶囊与底部总览条全景悬浮呼吸，保持轻柔微漂直至镜尾。

## 可替换 CONFIG
```ts
{
  eyebrow: "LIVE BUZZ · 全网真实反响实时汇总",
  summaryMetric: "98.6% 正向好评 · 24h 全网刷屏",
  image: "",
  toasts: [
    { id: "01", badge: "D", author: "设计总监 · Lin", platform: "DESIGN HUB", text: "这质感完全不像 AI 做的，直接电影成片标准！", likes: 2840 },
    { id: "02", badge: "K", author: "科技评测 · Ken", platform: "TECH DAILY", text: "15 分钟出一条 4K 商业大片，效率直接拉满", likes: 5120 },
    { id: "03", badge: "M", author: "品牌主理 · Mia", platform: "BRAND LAB", text: "音效和 3D 运镜严丝合缝，甲方一遍就过稿", likes: 3690 },
    { id: "04", badge: "V", author: "视频制片 · Leo", platform: "STUDIO PRO", text: "横竖屏一键切换太香了，团队全员已换装", likes: 4410 },
  ],
}
```

## AI 点名调用词
> 请用「实景悬浮爆款口碑通知胶囊群（`live-floating-social-toast`）」在实拍背景上错峰弹出 4 条真实用户好评与热点反馈，并显示汇总指标 `"98.6% 正向好评 · 24h 全网刷屏"`。

## 复用指引
- 复制 `template/cards/live-floating-social-toast.tsx` 与 `template/skins.ts`，替换 `image` 与 `toasts` 即可直接叠放于任何实拍背景。
