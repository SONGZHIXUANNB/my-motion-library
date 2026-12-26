---
name: cinema-rack-focus-caption
标题: 电影光学推焦动态字幕
项目: 通用商业
类别: 字幕花字
输入: 文 + 场(可选)
语义: 动态字幕, 光学推焦, 电影质感, 高级口播
能量: 低中
时长: 5.2s (156 frames)
创建时间: 2026-12-26 08:55
一句话: Apple Music × 电影镜头拉焦美学的高级动态字幕引擎：彻底摒弃廉价弹跳与胶囊框，随 word-timestamps.json 逐词由 2.2px 柔焦平滑推至锐利纯白，关键词以主题色微光 + 1.5px 极细下划光丝克制强调，上一句柔和上浮虚化退入景深后景，支持透明直叠任意实拍底片
适用: 高端商业宣传片、旗舰发布会、科技评测与人物深度口播主字幕轨或金句段，可直接作为 Remotion Preview / 终版高级字幕组件
代码: template/cards/cinema-rack-focus-caption.tsx
---

## 视觉与动作
1. **电影镜头光学推焦（Optical Rack Focus）**：未读词保持轻柔暗化与 2.2px 浅景深柔焦；随 `word-timestamps.json` 发声帧到来，每个词平滑去模糊至绝对锐利并轻柔归位（零缩放弹跳、零跳帧抖动）。
2. **克制下划光丝强调（Hairline Specular Accent）**：标记 `emphasis: true` 的关键词不加底色胶囊，而是优雅亮起主题微光色、微幅拉开字距（`0 → 0.06em`），并在字底以四次方缓出丝滑扫过一道 1.5px 极细渐变光丝。
3. **双层景深虚化承接（Dual-Depth Recede）**：切句时上一句不生硬消失，而是以 `easeInOutCubic` 轻柔上浮退入浅景深后景（缩放 `0.84` + 2.6px 焦外虚化 + 28% 低透），与下方新锐焦平面构成高级电影层次。
4. **透明层零入侵直叠 + 4 套皮肤自适应**：开启 `transparentBackdrop: true` 后可零底框直接浮叠在任意 Remotion 实拍视频轨顶层；在画廊中深色三套皮肤呈现暗场电影光影，宝蓝浅肤自动切换高调建筑杂志白雾美学。

## 节拍时序（按词级时间戳平滑推进）
- `0.15s–2.50s`：第一句逐词光学推焦变锐，读至 `"克制与呼吸"` 时亮起主题微光与极细底部光丝。
- `2.50s–3.10s`：第一句平滑上浮虚化退居后景焦外，第二句自下方柔和推入主焦平面。
- `2.55s–5.20s`：第二句逐词锐焦展开，读至 `"观众心拍之上"` 时光丝扫亮并随镜头极缓呼吸定格。

## 可替换 CONFIG
```ts
{
  transparentBackdrop: false,
  backdropImage: "",
  onDarkFootage: true,
  bottomOffsetPx: 126,
  lensTag: "f/1.4 · OPTICAL RACK FOCUS",
  lines: [
    {
      startSec: 0.15,
      endSec: 2.50,
      words: [
        { text: "真正高级的画面，", startSec: 0.18, endSec: 0.85 },
        { text: "从不靠堆砌特效，", startSec: 0.85, endSec: 1.52 },
        { text: "而是", startSec: 1.52, endSec: 1.76 },
        { text: "克制与呼吸", startSec: 1.76, endSec: 2.45, emphasis: true },
      ],
    },
    {
      startSec: 2.55,
      endSec: 5.20,
      words: [
        { text: "让每一帧光影，", startSec: 2.60, endSec: 3.25 },
        { text: "精准落在", startSec: 3.25, endSec: 3.68 },
        { text: "观众心拍之上", startSec: 3.68, endSec: 4.68, emphasis: true },
        { text: "。", startSec: 4.68, endSec: 5.10 },
      ],
    },
  ],
}
```

## AI 点名调用词
> 请用「电影光学推焦动态字幕（`cinema-rack-focus-caption`）」对接 `word-timestamps.json` 渲染高级推焦字幕，重点光丝强调 `"克制与呼吸"` 与 `"观众心拍之上"`。

## 复用指引
- 复制 `template/cards/cinema-rack-focus-caption.tsx` 与 `template/skins.ts`，将 `transparentBackdrop: true` 后直接叠放在 `Root.tsx` / `MainFilm.tsx` 主时间线最上层，即可全片启用电影级光学推焦动态字幕。
