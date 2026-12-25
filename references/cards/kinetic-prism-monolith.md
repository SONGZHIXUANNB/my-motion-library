---
name: kinetic-prism-monolith
标题: 3D 巨型棱柱四面翻转空间雕塑
项目: 通用商业
类别: 素材呈现
输入: 图 + 文
语义: 产品矩阵, 空间雕塑, 多图巡览, 发布会焦点
能量: 高
时长: 8.8s (264 frames)
创建时间: 2026-12-25 11:18
一句话: 舞台中央悬浮带真实顶盖倒角与镜面扫光的 3D 四面巨型棱柱，镜头在广角俯仰中随沉稳惯性连续翻面展示四张商业大片，外围双环星轨差速护航、零硬跳且全程保持呼吸推镜
适用: 旗舰新品四大核心卖点发布、品牌年度四篇章巡礼、多案例高端立体展示、发布会压轴视觉秀等重磅「结构与列举 / 产品亮相」口播段落
代码: template/cards/kinetic-prism-monolith.tsx
---

## 视觉与动作
1. 舞台中央以真实 CSS 3D 正四棱柱结构承载 4 幅高质感商业视觉，附带金属拉丝顶盖封板、地面体积光投影以及两层倾斜差速旋转的外围轨道环，营造雕塑级空间重量感。
2. 镜头在每次 90° 翻面时同步顺滑后撤拉出景深，翻面到位再温柔推近，同时一道锐利镜面高光横掠新正面，配合 `smoothstep` 余弦连续权重驱动画面亮度与底栏毛玻璃标题，彻底杜绝生硬切换。
3. 棱柱四面全程叠加极缓 Ken Burns 画面推镜与低频 3D 悬浮呼吸，停留期绝不静止成死帧；在 Remotion 中完全按 `durationInFrames` 归一化自适应任意口播时长。

## 节拍时序
- `0.00s–0.70s`（0–21f）：巨型棱柱从深空焦外柔缓推入落位，外环刻度轨启动绕行。
- `0.70s–2.20s`（21–66f）：01 面（空气动力学曲面）聚光停驻，镜头呼吸缓推。
- `2.20s–4.40s`（66–132f）：沉稳惯性旋转 90° 至 02 面（航空钛金精雕），旋转瞬间镜面扫光掠过。
- `4.40s–6.60s`（132–198f）：惯性翻转至 03 面（包豪斯光影秩序），外围双环同步差速护航。
- `6.60s–8.80s`（198–264f）：翻转落定 04 面（棱镜焦散光学场），进入宏大永动呼吸推镜收束。

## 可替换 CONFIG
```ts
{
  eyebrow: "MONOLITH SERIES · 3D SPATIAL SHOWCASE",
  faces: [
    { index: "01", title: "空气动力学曲面", subtitle: "AERO SCULPTURE · FORM", metric: "0.19 Cd", image: "./assets/05_supercar.jpg" },
    { index: "02", title: "航空钛金精雕", subtitle: "TITANIUM · SAPPHIRE", metric: "5-AXIS CNC", image: "./assets/06_hardware.jpg" },
    { index: "03", title: "包豪斯空间秩序", subtitle: "ARCHITECTURAL · LIGHT", metric: "16:9 RATIO", image: "./assets/01_arch.jpg" },
    { index: "04", title: "光学棱镜焦散场", subtitle: "OPTICAL · CAUSTICS", metric: "99.4% T%", image: "./assets/04_prism.jpg" },
  ],
}
```

## AI 点名调用词
> 请用「3D 巨型棱柱四面翻转空间雕塑（`kinetic-prism-monolith`）」展示我的 4 个核心卖点，把 `faces` 的 4 组标题、指标与实拍 `image` 路径替换成我的素材。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/kinetic-prism-monolith.tsx`，把 `CONFIG.faces` 中的 4 张实拍 `image` 替换为你的产品/案例图（Remotion 中配合 `staticFile()` 使用）；自由调整 Composition 时长即可自动匹配翻面节奏。
