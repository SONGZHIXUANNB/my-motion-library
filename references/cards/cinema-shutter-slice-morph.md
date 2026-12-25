---
name: cinema-shutter-slice-morph
标题: 3D 电影百叶切片空间重构转场
项目: 通用商业
类别: 转场结构
输入: 图 + 场
语义: 转场, 章节切换, 电影级重构, 多图演绎
能量: 高
时长: 8.4s (252 frames)
创建时间: 2026-12-25 11:20
一句话: 将 16:9 商业大片无痕剖分为 12 条 3D 光学玻璃百叶柱，伴随摄像机微撤景深与钢琴波浪式错峰 180° 空间翻转 + Z 轴起伏，正面爆发折射高光、背面无缝重塑出全新大片
适用: 汽车/建筑/旗舰产品大章节切换、多场景情绪跃迁、品牌大片视觉高潮衔接等高质感「转场结构 / 视觉重构」口播段落
代码: template/cards/cinema-shutter-slice-morph.tsx
---

## 视觉与动作
1. 整幅宽银幕实拍画面被无缝切分为 12 条独立 3D 百叶切片，静止态严丝合缝如同一块 4K 巨幕；触发转场时 12 条切片从左到右按精密相位差依次绕 Y 轴翻转 180° 并沿 Z 轴涌出正弦空间波浪。
2. 每条切片在翻越 90° 临界角的瞬间点亮锐利折射高光，背面无缝承接下一幅全新大片（支持 3 幅大片连续两轮重构）；同时摄像机动态微撤并略微侧倾拉出立体透视。
3. 顶部宽银幕徽标与左下电影章节大字通过连续 `smoothstep` 交叉过渡，绝无 1 帧硬跳；全片叠加柔和缓慢推镜呼吸，按 `durationInFrames` 自适应任意口播时长。

## 节拍时序
- `0.00s–2.10s`（0–63f）：第一幕（流光超跑画廊）在柔和 3D 俯仰推镜中开场建立氛围。
- `2.10s–4.10s`（63–123f）：第一轮 12 切片波浪 180° 空间翻转，正面折射光掠过，无缝重塑为第二幕（包豪斯光影建筑）。
- `4.10s–5.40s`（123–162f）：第二幕呼吸赏析，镜头持续缓推。
- `5.40s–8.40s`（162–252f）：第二轮 12 切片 360° 空间回旋重构为第三幕（航空钛金空间雕塑），落定后永动推镜呼吸。

## 可替换 CONFIG
```ts
{
  eyebrow: "ANAMORPHIC SHUTTER · 3D SLICE MORPH",
  slices: 12,
  scenes: [
    { index: "ACT 01", title: "空气动力学雕塑", tag: "CONCEPT GT · GALLERY", image: "./assets/05_supercar.jpg" },
    { index: "ACT 02", title: "几何光影建筑", tag: "BAUHAUS · CONCRETE", image: "./assets/01_arch.jpg" },
    { index: "ACT 03", title: "精密钛金美学", tag: "TITANIUM · OPTICS", image: "./assets/06_hardware.jpg" },
  ],
}
```

## AI 点名调用词
> 请用「3D 电影百叶切片空间重构转场（`cinema-shutter-slice-morph`）」串联我的 3 张场景大片，把 `scenes` 中的标题与图片路径替换成我的素材。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/cinema-shutter-slice-morph.tsx`，将 `CONFIG.scenes` 中的 3 张图片路径替换为你的高清实拍素材即可直接用于任意大章节转场。
