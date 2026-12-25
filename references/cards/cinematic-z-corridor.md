---
name: cinematic-z-corridor
标题: 3D 纵深画廊实景高速穿梭
项目: 通用商业
类别: 素材呈现
输入: 图 + 文
语义: 纵深穿梭, 案例展示, 多图巡览
能量: 重
时长: 4.8s (144 frames)
创建时间: 2026-12-25 10:18
一句话: 四张商业视觉大片沿 Z 轴左右交错排布在深邃 3D 空间走廊中，镜头高速前推贴身穿越前三张，最终稳态定格在第四张主视觉大片上
适用: 品牌形象开场、多场景案例快速巡礼、视觉高潮推进与收束定格等「纵深穿梭 / 案例展示」口播段落
代码: template/cards/cinematic-z-corridor.tsx
---

## 视觉与动作
1. 四张 16:9 高质感实拍大图按交替左右偏置与 `±22°` 纵深夹角依次悬挂在 Z 轴走廊深处。
2. 镜头沿 Z 轴高速平滑前推，前三张卡片依次贴身掠过视野两侧淡出，带来强烈电影空间穿越感。
3. 终镜卡片从深处迎面放大、自动摆正角度并点亮发光边框，在画面正中稳态定格收束。

## 节拍时序
- `0.00s–1.20s`（0–36f）：穿越 01 · 建筑结构纵深（左翼掠过）。
- `1.20s–2.40s`（36–72f）：穿越 02 · 精密光学微距（右翼掠过）。
- `2.40s–3.50s`（72–105f）：穿越 03 · 沉浸创作空间（左翼掠过）。
- `3.50s–4.80s`（105–144f）：04 · 棱镜光影收束迎面定格居中。

## 可替换 CONFIG
```ts
{
  eyebrow: "3D Z-CORRIDOR · CINEMATIC FLYTHROUGH",
  shots: [
    { label: "01 · 建筑结构纵深", image: "./assets/01_arch.jpg" },
    { label: "02 · 精密光学微距", image: "./assets/02_optics.jpg" },
    { label: "03 · 沉浸创作空间", image: "./assets/03_studio.jpg" },
    { label: "04 · 棱镜光影收束", image: "./assets/04_prism.jpg" },
  ],
}
```

## AI 点名调用词
> 请用「3D 纵深画廊实景高速穿梭（`cinematic-z-corridor`）」串起我的 4 张视觉大片，替换 `shots` 的图片与标题。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/cinematic-z-corridor.tsx`，替换 `CONFIG.shots` 即可。
