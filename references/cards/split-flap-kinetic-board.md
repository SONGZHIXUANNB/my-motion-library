---
name: split-flap-kinetic-board
标题: 奢华机械翻页屏 3D 字符矩阵
项目: 通用商业
类别: 字幕花字
输入: 文
语义: 品牌宣言, 钩子开场, 里程碑数字, 机械工艺
能量: 高
时长: 7.8s (234 frames)
创建时间: 2026-12-25 11:23
一句话: 致敬欧洲航空枢纽与奢华腕表发布的 3D 实体机械翻页字符矩阵，20 枚带真实中轴铰链与动态阴影的金属翻页槽沿波浪节拍连续两轮翻落，定格震撼品牌宣言与里程碑数字
适用: 品牌大片高质感开场钩子、年度突破数字宣言、核心卖点双段反转翻牌、高端奢侈品/科技发布会金句压轴
代码: template/cards/split-flap-kinetic-board.tsx
---

## 视觉与动作
1. 舞台构建 2 行 × 10 列共 20 枚高精度金属机械翻页单元，每个单元严格还原真实物理结构：上半定片、下半定片、中轴机械折痕缝、实时绕 X 轴 `-180°` 翻落的动态折叶以及翻落瞬间在下半片投射的渐变阴影。
2. 全片执行两轮错峰波浪机械翻页：首轮字符瀑布式高速翻落并依次精准锁止为第一组重磅宣言（`NEXT ERA` / `10X FASTER`）；短暂呼吸赏析后，第二轮波浪再起，丝滑演变为第二组压轴金句（`PURE CRAFT` / `ZERO LIMIT`）。
3. 整块机械背板置于微倾 3D 舞台中，随波浪翻转微微侧倾并掠过一道柔和斜向镜面高光；末段永动微距推镜呼吸，按 `durationInFrames` 自适应口播时长。

## 节拍时序
- `0.00s–0.65s`（0–20f）：精密机械面板从 3D 微俯角推入落位，指示灯点亮。
- `0.65s–3.15s`（20–95f）：第一轮 20 枚字符槽呈波浪瀑布翻落，依次清脆锁止第一组宣言。
- `3.15s–4.35s`（95–130f）：第一组宣言稳态呼吸赏析，柔和金属光泽掠过面板。
- `4.35s–6.70s`（130–201f）：第二轮波浪机械翻页启动，丝滑翻转定格第二组压轴宣言。
- `6.70s–7.80s`（201–234f）：底部三项指标标牌同步点亮，镜头持续缓推呼吸。

## 可替换 CONFIG
```ts
{
  eyebrow: "KINETIC SPLIT-FLAP · MECHANICAL DISPLAY",
  phaseA: ["NEXT  ERA ", "10X FASTER"],
  phaseB: ["PURE CRAFT", "ZERO LIMIT"],
  footer: [
    { label: "PRECISION", value: "0.01 MM" },
    { label: "DEPLOYMENT", value: "240+ CITIES" },
    { label: "STATUS", value: "ONLINE" },
  ],
}
```

## AI 点名调用词
> 请用「奢华机械翻页屏 3D 字符矩阵（`split-flap-kinetic-board`）」制作两段翻转金句，把 `phaseA` 和 `phaseB`（每行最多 10 个大写英文/数字字符）替换成我的核心标语。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/split-flap-kinetic-board.tsx`，直接修改 `CONFIG.phaseA`、`CONFIG.phaseB`（自动居中补齐至 10 槽）与底部 `footer` 三组状态标签即可。
