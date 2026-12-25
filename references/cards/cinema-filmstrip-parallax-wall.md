---
name: cinema-filmstrip-parallax-wall
标题: IMAX 3D 多轨流光画卷墙与 C 位抽帧聚光
项目: 通用商业
类别: 素材呈现
输入: 图 + 场
语义: 案例展示, 多图巡览, 焦点放大让位, 高潮混剪
能量: 高
时长: 8.6s (258 frames)
创建时间: 2026-12-25 12:06
一句话: 三层错速反向流淌的 3D 巨幕电影画卷墙铺满舞台，镜头斜角俯冲连续两次抽帧锁焦 C 位核心大片（目标画框 Z 轴浮起提亮、其余轨道柔暗继续缓慢漂移），末段拉远回归宏大流光墙呼吸
适用: 品牌年度作品集/高光案例混剪、多产品/多场景影展巡览、电影节式视觉高潮展示等高密度「素材呈现」口播段落
代码: template/cards/cinema-filmstrip-parallax-wall.tsx
---

## 视觉与动作
1. 舞台置于微倾 3D 影院空间中，由上、中、下三条平行巨幕画卷轨构成：上下副轨反向匀速缓慢流淌铺满商业大片，中央主角轨搭载核心视觉帧随节奏丝滑停靠。
2. 摄像机先在广角 3D 斜视角展示宏大流光画墙，随后连续两次俯冲抽帧特写——分别将中轨的 01 号大片（流光超跑）与 02 号大片（航空钛金雕塑）沿 Z 轴向前浮起放大，四周轨道同步柔暗退后但**绝不停止流动**，造就极致的动静景深反差。
3. 底部焦点电影铭牌采用严格无重叠的淡出→淡入窗口切换，全片纯 GPU 合成层 60fps 流畅运行，按 `durationInFrames` 自适应口播时长。

## 节拍时序
- `0.00s–1.30s`（0–39f）：3D 倾斜多轨巨幕画卷墙宏大展开，三轨错速交错流动。
- `1.30s–4.10s`（39–123f）：镜头俯冲推近锁定中轨第 1 主角画框（未来 GT 概念超跑），Z 轴浮起特写。
- `4.10s–6.90s`（123–207f）：中轨丝滑滑行交棒至第 2 主角画框（航空钛金空间雕塑），镜头顺滑跟拍锁焦。
- `6.90s–8.60s`（207–258f）：镜头优雅拉远回归完整三轨流光画卷全景，持续呼吸流动收束。

## 可替换 CONFIG
```ts
{
  eyebrow: "IMAX FILMSTRIP WALL · PARALLAX SPOTLIGHT",
  featured: [
    { index: "FRAME 01", title: "极速流光超跑", tag: "CONCEPT GT · FILM", image: "./assets/05_supercar.jpg" },
    { index: "FRAME 02", title: "航空钛金雕塑", tag: "TITANIUM · MACRO", image: "./assets/06_hardware.jpg" },
  ],
  galleryImages: [
    "./assets/01_arch.jpg",
    "./assets/02_optics.jpg",
    "./assets/03_studio.jpg",
    "./assets/04_prism.jpg",
    "./assets/05_supercar.jpg",
    "./assets/06_hardware.jpg",
  ],
}
```

## AI 点名调用词
> 请用「IMAX 3D 多轨流光画卷墙与 C 位抽帧聚光（`cinema-filmstrip-parallax-wall`）」展示我的案例集，把 `featured` 里的两幅重点大片和 `galleryImages` 素材数组替换成我的图库。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/cinema-filmstrip-parallax-wall.tsx`，把 `CONFIG.featured` 与 `CONFIG.galleryImages` 替换为你的本地图片路径即可在 Remotion 中直接成片。
