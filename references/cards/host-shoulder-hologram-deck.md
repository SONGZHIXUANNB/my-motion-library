---
name: host-shoulder-hologram-deck
标题: 人物肩侧 3D 悬浮卡片翻涌剧场
项目: 通用商业
类别: 人物互动
输入: 人 + 图 + 文
语义: 互动, 递进, 案例轮换, 观点拆解
能量: 中高
时长: 6.8s (204 frames)
创建时间: 2026-12-25 16:14
一句话: 主讲人以三分法居左自然侧望右侧，肩侧凌空悬浮一组 3D 微倾实拍玻璃卡堆，随口播节奏优雅抛牌归后、下一张沿 Z 轴前涌聚光并伴随实时声波呼吸
适用: 知识口播、产品三大核心卖点逐条抛卡拆解、财经研报与科技深度评论
代码: template/cards/host-shoulder-hologram-deck.tsx
---

## 视觉与动作
1. **三分法主讲人 × 肩侧 3D 悬浮舞台**：主讲人稳居左侧三分位（支持 AI 抠像或实拍人像），自带温暖轮廓光、底部实时声波条与柔和呼吸微推，视线与手势自然导向右侧悬浮空间。
2. **3D 抛牌归后 + Z 轴前涌聚焦（Smooth Arc-Toss Deck）**：右侧悬浮 3 张带真实商业大图与核心数据的 `-12°` 透视玻璃卡；每到切换拍点，最前排卡片顺着一条柔和抛物弧向左上方轻盈退回牌堆后方，第二张无缝沿 Z 轴向前浮升至 C 位并掠过镜面高光，其余卡片顺势补位。
3. **底部悬浮光影反射与零死帧微浮**：卡堆下方投射微弱桌面/空间反射光晕，落定后卡堆与主讲人各自保持轻柔 3D 悬浮呼吸直至镜尾。

## 节拍时序（按总时长归一化自适应）
- `0%–14%`：主讲人与右侧 3D 悬浮卡堆错峰优雅浮现，Card 01 亮起聚焦。
- `14%–44%`：Card 01 展示后以丝滑 3D 弧线翻抛归后，Card 02 顺势前涌占领 C 位。
- `44%–76%`：Card 02 优雅翻抛归后，Card 03 前涌聚光并触发镜面扫光。
- `76%–100%`：三卡呈立体阶梯悬浮态势，伴随人物微推与柔和上下呼吸浮摇直至镜尾。

## 可替换 CONFIG
```ts
{
  eyebrow: "OVER-THE-SHOULDER · 3D HOLOGRAM DECK",
  hostName: "主讲人视角",
  hostCutoutImage: "",
  deck: [
    { index: "01", tag: "INSIGHT 01", title: "打破扁平 PPT 视觉疲劳", metric: "3D DEPTH", desc: "让核心画面直接悬浮于讲者肩侧空间", image: "" },
    { index: "02", tag: "INSIGHT 02", title: "双层实拍 × 数据同频", metric: "LIVE SYNC", desc: "真实影像承载情绪，精炼指标锁住论点", image: "" },
    { index: "03", tag: "INSIGHT 03", title: "丝滑抛牌零硬切连贯感", metric: "60 FPS", desc: "纯 GPU 合成 3D 翻涌，全程呼吸不僵死", image: "" },
  ],
}
```

## AI 点名调用词
> 请用「人物肩侧 3D 悬浮卡片翻涌剧场（`host-shoulder-hologram-deck`）」让讲者居左三分位，肩侧 3D 悬浮卡堆依次翻涌展示 `"打破扁平 PPT 视觉疲劳"`、`"双层实拍 × 数据同频"` 和 `"丝滑抛牌零硬切连贯感"`。

## 复用指引
- 复制 `template/cards/host-shoulder-hologram-deck.tsx` 与 `template/skins.ts`，将左侧口播人物抠像或视频填入 `hostCutoutImage`，将 3 张配套实拍图填入 `deck[].image` 即可。
