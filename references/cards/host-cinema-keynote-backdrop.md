---
name: host-cinema-keynote-backdrop
标题: 人物前景抠像 × 发布会巨幕投影联动
项目: 通用商业
类别: 人物互动
输入: 人(必需) + 场 + 文
语义: 发布会, 宏观叙事, 章节推进, 视觉升维
能量: 高
时长: 7.2s (216 frames)
创建时间: 2026-12-25 16:16
一句话: 将普通单机位口播瞬间升维为百万级发布会现场：AI 抠像主讲人立于前景舞台，身后曲面巨幕 LED 屏连换三幕电影大片与巨幅宣言，伴随顶部追光与反向 3D 视差
适用: 创始人年度演讲、品牌重磅发布、大主题定调与高燃观点输出，把普通口播拍出 Apple 发布会排面
代码: template/cards/host-cinema-keynote-backdrop.tsx
---

## 视觉与动作
1. **百万级发布会曲面巨幕舞台**：底层构建微拱曲面宽银幕 LED 墙 + 顶部双束体积舞台追光 + 深邃反光舞台地面，把单一单机位口播瞬间置入旗舰发布会主舞台。
2. **三篇章巨幕连换（视觉 + 建筑巨字双重冲击）**：巨幕随主讲人口播节拍平滑切换三幕主题（`ACT I · DESIGN 建筑美学` → `ACT II · 10× 速度代差` → `ACT III · NEXT ERA 旗舰新境`），每幕巨字都在主讲人头肩后方宏伟升起，形成强烈人物与巨幕尺度反差。
3. **前景人物 × 巨幕反向 3D 视差 + 动态环境光反打**：相机持续缓慢前推时，前景抠像主讲人与远景 LED 巨幕以相反方向做细腻水平视差漂移（真实 3D 空间距离感），且舞台环境轮廓光随篇章切换轻柔反打在主讲人肩线周围，全程呼吸零死帧。

## 节拍时序（按总时长归一化自适应）
- `0%–32%`：发布会舞台追光点亮，Act I 建筑大片与巨幅宣言 `DESIGN` 在人物身后缓缓升起。
- `32%–66%`：巨幕丝滑切换至 Act II 超跑大片与巨幅核心倍率 `10×`，舞台光束微移呼应。
- `66%–100%`：巨幕切入 Act III 旗舰雕塑大片与终章宣言 `NEXT ERA`，前景人物与背景巨幕保持持续推镜视差呼吸至镜尾。

## 可替换 CONFIG
```ts
{
  stageTag: "KEYNOTE LIVE · 旗舰发布会主舞台",
  hostCutoutImage: "",
  acts: [
    { index: "01", kicker: "ACT I · 空间秩序", giantText: "DESIGN", caption: "重构电影级视觉表达", image: "" },
    { index: "02", kicker: "ACT II · 性能代差", giantText: "10×", caption: "全链路自动化制作提效", image: "" },
    { index: "03", kicker: "ACT III · 旗舰新境", giantText: "NEXT ERA", caption: "迈向商业大片新纪元", image: "" },
  ],
}
```

## AI 点名调用词
> 请用「人物前景抠像 × 发布会巨幕投影联动（`host-cinema-keynote-backdrop`）」把主讲人置入发布会巨幕前景，身后巨幕依次切换 `"DESIGN"`、`"10×"` 和 `"NEXT ERA"` 三个篇章。

## 复用指引
- 复制 `template/cards/host-cinema-keynote-backdrop.tsx` 与 `template/skins.ts`，用内置 `scripts/ai_matte_roi.py` 抠出主讲人前景填入 `hostCutoutImage`，再填入 3 幕实拍背景图/视频 `acts[].image` 即可。
