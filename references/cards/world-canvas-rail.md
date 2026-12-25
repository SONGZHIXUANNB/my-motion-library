---
name: world-canvas-rail
标题: 3D 世界画布分站滑移与光丝引路
项目: 通用商业
类别: 素材呈现
输入: 图 + 文
语义: 世界画布, 多图巡览, 流程推进, 零硬切转场
能量: 中高
时长: 5.0s (150 frames)
创建时间: 2026-12-25 10:02
一句话: 四张实拍素材在统一 3D 透视世界画布中带倾角分站排布，镜头平滑横移推近（上一站留残影、下一站露半身），发光贝塞尔光丝跨站牵引视线彻底消除 PPT 拼接感
适用: 多案例串联、产品四大亮点巡览、工作流分步演进、章节一镜到底过渡等「流程与时序 / 多图演绎」口播段落（对应工作流 3D 世界画布铁律）
代码: template/cards/world-canvas-rail.tsx
---

## 视觉与动作
1. 四张高质感视觉卡以交替 3D 透视倾角（`+10° / -8°`）排布在宽幅 3D 世界画布上，避免死板的平面平铺。
2. 镜头沿轨道平滑横移推近，切站时不硬切黑场——上一站自然退至画面左边缘保留空间残影，下一站提前在右边缘露半个身位建立空间连续性。
3. 一条发光贝塞尔光丝随镜头超前生长，光点沿曲线领跑牵引观众视线逐站停靠，焦点站自动放大、提亮描边并展示底部半透明玻璃铭牌。

## 节拍时序
- `0.00s–1.25s`（0–37f）：焦点锁定 01 站（包豪斯几何光影），光丝自 01 站启程向右延伸。
- `1.25s–2.50s`（37–75f）：镜头滑向 02 站（电影级光学镀膜），01 站留左侧残影、03 站右侧露半身。
- `2.50s–3.75s`（75–112f）：镜头滑向 03 站（未来导演工作台），光丝曲线翻越波峰牵引视线。
- `3.75s–5.00s`（112–150f）：镜头稳态落位 04 站（水晶棱镜焦散场）完成全轨巡航。

## 可替换 CONFIG
```ts
{
  eyebrow: "3D WORLD CANVAS · GUIDING BEAM",
  stations: [
    { index: "01", title: "包豪斯几何光影", tag: "BAUHAUS · FORM", image: "./assets/01_arch.jpg" },
    { index: "02", title: "电影级光学镀膜", tag: "OPTICS · MACRO", image: "./assets/02_optics.jpg" },
    { index: "03", title: "未来导演工作台", tag: "STUDIO · SPACE", image: "./assets/03_studio.jpg" },
    { index: "04", title: "水晶棱镜焦散场", tag: "PRISM · CAUSTICS", image: "./assets/04_prism.jpg" },
  ],
}
```

## AI 点名调用词
> 请用「3D 世界画布分站滑移与光丝引路（`world-canvas-rail`）」串联我的 4 张素材图，把 4 站标题与 `image` 路径替换成我的案例内容。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/world-canvas-rail.tsx`，把 `CONFIG.stations` 中的 `image` 替换为你的本地素材（Remotion 中可配合 `staticFile()` 使用）。
