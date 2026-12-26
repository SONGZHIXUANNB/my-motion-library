---
name: metric-callout-magnify-ribbon
标题: 核心战绩数字破屏放大缎带
项目: 通用商业
类别: 强调标注
输入: 文
语义: 数据高潮, 战绩宣告, 核心指标, 发布会王炸
能量: 高
时长: 4.4s (132 frames)
创建时间: 2026-12-25 17:06
一句话: 宽银幕发光玻璃缎带自中心向左右优雅展开，超巨型核心战绩数字伴随同源跃升与背后光晕破界放大，左右翼对称托出基线对比与权威来源，发布会数字高潮神器
适用: 财报核心营收增速、旗舰产品王炸倍率（如 3.8× / 99.9%）、里程碑用户数重磅宣告
代码: template/cards/metric-callout-magnify-ribbon.tsx
---

## 视觉与动作
1. **宽银幕横向缎带展卷**：一条带上下发光细边的通屏磨砂缎带从中央向两侧丝滑展开，迅速收束观众全部视线。
2. **超大核心战绩破界放大**：中心 `210px` 建筑级数字由 `0` 平滑跃升至终值并伴随微过冲缩放与背后径向辉光，视觉张力直逼 Apple 发布会关键参数定格。
3. **双翼基线背书 + 永动呼吸**：左右两翼错峰滑入“旧基线参照”与“实测来源背书”，落定后数字光晕与整体镜头持续极缓推进呼吸，绝不僵死。

## 节拍时序（按总时长归一化自适应）
- `0%–24%`：通屏玻璃缎带由中心向两侧横向展开。
- `18%–56%`：中心超大核心数字同源跃升并冲顶落定，镜面光斑轻掠。
- `44%–68%`：左右翼对比基线与权威来源标签错峰滑入。
- `68%–100%`：整体保持极缓推镜与辉光脉动呼吸直至镜尾。

## 可替换 CONFIG
```ts
{
  eyebrow: "KEYNOTE MILESTONE · 旗舰实测战绩",
  metricPrefix: "",
  metricTarget: 3.8,
  metricDecimals: 1,
  metricSuffix: "×",
  metricLabel: "综合视频产出效率跃升",
  leftKicker: "PREVIOUS BASELINE",
  leftText: "传统单条 1.0× 基准",
  rightKicker: "VERIFIED SOURCE",
  rightText: "2026 全链路实测均值",
}
```

## AI 点名调用词
> 请用「核心战绩数字破屏放大缎带（`metric-callout-magnify-ribbon`）」重磅宣告 `"3.8×"` 效率跃升，左翼写 `"传统单条 1.0× 基准"`，右翼写 `"2026 全链路实测均值"`。

## 复用指引
- 复制 `template/cards/metric-callout-magnify-ribbon.tsx` 与 `template/skins.ts`，修改 `metricTarget`、`metricDecimals`、`metricSuffix` 与左右背书文案即可。
