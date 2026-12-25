---
name: architectural-depth-portal
标题: 无限 3D 建筑光廊变速穿梭揭幕
项目: 通用商业
类别: 转场结构
输入: 图 + 文
语义: 钩子开场, 高潮切入, 品牌亮相, 纵深穿梭
能量: 高
时长: 8.2s (246 frames)
创建时间: 2026-12-25 11:24
一句话: 8 层嵌套 3D 建筑几何光门构筑无限纵深隧道，摄像机以电影级 Speed Ramp 变速曲线带动态滚转高速冲破光门后戏剧化慢放减速，门后旗舰实拍大片与巨型品牌宣言从景深焦外清晰对焦揭幕
适用: 商业宣传片前 3 秒吸睛王炸开场、发布会重磅压轴新品揭晓、核心高潮章节空间穿越转场
代码: template/cards/architectural-depth-portal.tsx
---

## 视觉与动作
1. 沿 Z 轴纵深排布 8 道建筑比例金属发光门框（带四角光学刻度与渐变景深雾化），外加 24 颗空间微尘光斑纵深飞掠，营造极致沉浸式穿越张力。
2. 镜头严格采用电影感 **Speed Ramp（快冲 → 戏剧化慢放 → 永动呼吸）** 速度曲线：前段带微幅斯坦尼康滚转（`rotateZ`）高速连续穿破 6 道光门，中段如拉慢镜头般顺滑减速进入终极空间。
3. 冲破最后一道光门时，焦点从轻柔光学焦外（`blur`）清脆合焦到核心旗舰实拍大片与巨型金属质感标题，同时绽放柔和扩散光环并转入永动缓慢推镜呼吸。

## 节拍时序
- `0.00s–3.40s`（0–102f）：高速穿梭冲破前 6 道 3D 建筑光门，伴随微幅动态滚转与两侧星尘光斑高速飞掠。
- `3.40s–5.40s`（102–162f）：Speed Ramp 电影级丝滑慢放，穿过最后一道主门框，核心大片由景深焦外平滑合焦浮现。
- `5.40s–8.20s`（162–246f）：品牌主副标题与光环稳步落定，镜头持续极缓推近与微幅呼吸浮摇，零死帧。

## 可替换 CONFIG
```ts
{
  eyebrow: "ARCHITECTURAL DEPTH PORTAL · SPEED RAMP",
  kicker: "INTRODUCING THE NEXT GENERATION",
  headline: "重塑空间秩序",
  subline: "电影级光影雕塑 · 为极致体验而生",
  heroImage: "./assets/05_supercar.jpg",
}
```

## AI 点名调用词
> 请用「无限 3D 建筑光廊变速穿梭揭幕（`architectural-depth-portal`）」做开场/压轴揭幕，把 `headline`、`subline` 和 `heroImage` 替换成我的品牌标语与核心大片。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/architectural-depth-portal.tsx`，把 `CONFIG.heroImage` 替换成你的核心产品或场景图，调整标题文案即可用于任意宣传片开场与高潮揭晓。
