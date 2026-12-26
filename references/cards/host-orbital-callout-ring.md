---
name: host-orbital-callout-ring
标题: 人物居中 3D 环绕浮卡互动台
项目: 通用商业
类别: 人物互动
输入: 人(必需) + 文
语义: 列举, 互动, 卖点总览, 空间环绕
能量: 中高
时长: 7.2s (216 frames)
创建时间: 2026-12-25 16:10
一句话: AI 抠像主讲人稳居前景 C 位，4 张磨砂 3D 浮卡沿空间椭圆轨道绕身前后穿插旋转，转至前景肩侧自动提亮放大并射出动态光丝锚定，营造 Apple 空间交互大片感
适用: 口播讲者站 C 位一口气串讲 3–4 个核心卖点、产品亮点总览、科技与商业发布会高能口播段落
代码: template/cards/host-orbital-callout-ring.tsx
---

## 视觉与动作
1. **真·前后 Z 轴穿插轨道（Real Foreground/Background Depth Orbit）**：AI 抠像人物固定于 `zIndex: 15` 景深层并自带呼吸轮廓光环与极缓推镜；4 张半透 3D 特性卡沿真实椭圆轨道（`x = R_x * sin(θ)`, `z = R_z * cos(θ)`）环绕主讲人旋转——绕到人物背后时自动落入 `zIndex: 5` 缩小压暗，转至前景肩侧瞬间跃升至 `zIndex: 25` 放大回正并掠过镜面高光。
2. **动态贝塞尔光丝与肩侧焦点锚点**：每当焦点卡落入前景 C 位肩侧时，从卡片边缘伸出一条发光曲线光丝轻点主讲人肩侧呼吸锚点，强化“人物控场”的空间互动默契。
3. **零死帧持续轨道微旋 + 4 皮肤自适应**：全程由 `u = frame / durationInFrames` 归一化驱动，支持深色大片风与宝蓝浅色发布会风无缝切换，镜尾保持缓慢微旋呼吸绝不僵死。

## 节拍时序（按总时长归一化自适应）
- `0%–14%`：主讲人轮廓光晕亮起，4 张 3D 轨道卡优雅展开入轨。
- `14%–84%`：轨道依次以 `easeInOutQuart` 丝滑旋转 3 次 90°，将 `01 → 02 → 03 → 04` 依次送入主讲人右前肩焦点位，伴随光丝锚定与底栏提示联动。
- `84%–100%`：保持丝滑慢速轨道飘移与人物极缓推镜呼吸直至镜尾。

## 可替换 CONFIG
```ts
{
  eyebrow: "SPATIAL KEYNOTE · 3D ORBITAL CALLOUT",
  speakerName: "主讲人 · 旗舰视角",
  hostCutoutImage: "",
  cards: [
    { index: "01", tag: "ARCHITECTURE", title: "空间级视效架构", metric: "4K 60fps", detail: "纯 GPU 合成管线 · 丝滑零顿挫" },
    { index: "02", tag: "INTELLIGENCE", title: "全链路语义驱动", metric: "10× 提效", detail: "字级时间戳精准踩拍 · 零返工" },
    { index: "03", tag: "ACOUSTICS", title: "影院级声场母带", metric: "-15.4 LUFS", detail: "人声智能闪避 · 立体声像联动" },
    { index: "04", tag: "DELIVERY", title: "全平台一键直出", metric: "16:9 / 9:16", detail: "横竖屏安全区校准 · 商业即发" },
  ],
}
```

## AI 点名调用词
> 请用「人物居中 3D 环绕浮卡互动台（`host-orbital-callout-ring`）」让主讲人居中，4 张 3D 卡片环绕人物前后穿插展示 `"空间级视效架构"`、`"全链路语义驱动"`、`"影院级声场母带"` 和 `"全平台一键直出"`。

## 复用指引
- 复制 `template/cards/host-orbital-callout-ring.tsx` 与 `template/skins.ts`，用内置 `scripts/ai_matte_roi.py` 抠出主讲人透明通道序列或静帧填入 `hostCutoutImage`（或替换为 `<Video>` / 抠像图层组件）即可实现人物前后真穿插。
