---
name: bentogrid-spotlight-cinema
标题: Apple 级 3D 便当盒矩阵俯冲巡航
项目: 通用商业
类别: 素材呈现
输入: 图 + 文
语义: 卖点全景, 产品矩阵, 发布会焦点, 焦点放大让位
能量: 高
时长: 8.8s (264 frames)
创建时间: 2026-12-25 11:22
一句话: 6 格非对称黄金分割 Bento Grid 以 3D 俯视斜角宏大亮相，虚拟摄像机随后在立体空间连续俯冲推近、逐格特写实拍大片与核心数据指标（焦点卡浮起提亮、其余柔暗拉开景深），末段拉远回归全景呼吸
适用: 旗舰新品发布会能力全景图、产品核心参数与实拍综合展示、SaaS/硬件六大亮点总览收束等王牌「结构拆解 / 卖点收口」口播段落
代码: template/cards/bentogrid-spotlight-cinema.tsx
---

## 视觉与动作
1. 舞台构建 6 格模块化 Bento Grid 矩阵，混合编排实拍硬件/超跑/光学大片、超大号核心性能指标（`3.8×`、`0.4 ms`、`48 HR`）及动态实时波形/能量环微图，视觉层次丰富且无任何废话堆砌。
2. 虚拟摄像机全程以连续分段 S 曲线在 3D 空间平滑运镜：俯视全景开场 → 俯冲推近左上旗舰工艺大片 → 横移聚焦核心效能指标 → 俯冲巡航流光超跑特写 → 优雅拉远回归全貌，零 1 帧硬切。
3. 被聚焦卡片基于连续光滑权重（`smoothstep`）沿 Z 轴浮起、点亮高亮边框与内光晕，其余卡片同步柔暗拉出电影级浅景深；全片无静止死帧，按 `durationInFrames` 自适应口播时长。

## 节拍时序
- `0.00s–1.60s`（0–48f）：3D 俯视斜角（`rotateX 16° / rotateY -10°`）全景展开 6 格便当盒矩阵。
- `1.60s–3.80s`（48–114f）：摄像机俯冲推近左上 01 焦点卡（钛金蓝宝石工艺大片），卡片 Z 轴浮起。
- `3.80s–5.70s`（114–171f）：平滑横移至中上 02 焦点卡（`3.8×` 性能跃迁 + 实时动态频谱柱）。
- `5.70s–7.40s`（171–222f）：滑移俯冲至中下 03 焦点卡（未来超跑流光美学大片）。
- `7.40s–8.80s`（222–264f）：优雅拉远（Pull-Back）回到宏大 6 格全景，保持柔和 3D 悬浮呼吸。

## 可替换 CONFIG
```ts
{
  eyebrow: "KEYNOTE BENTO MATRIX · 3D CAMERA TOUR",
  tiles: {
    hero: { tag: "5-AXIS TITANIUM", title: "一体精雕钛金", image: "./assets/06_hardware.jpg" },
    perf: { tag: "COMPUTE BOOST", value: "3.8×", sub: "神经引擎吞吐实测" },
    optics: { tag: "f/1.2 OPTICS", title: "镀膜光圈", image: "./assets/02_optics.jpg" },
    latency: { tag: "ULTRA LOW LATENCY", value: "0.4 ms", sub: "全链路零感同步响应" },
    aero: { tag: "AERO DYNAMICS", title: "雕塑级流光曲面", image: "./assets/05_supercar.jpg" },
    endurance: { tag: "ENDURANCE", value: "48 HR", sub: "全天候持久续航" },
  },
}
```

## AI 点名调用词
> 请用「Apple 级 3D 便当盒矩阵俯冲巡航（`bentogrid-spotlight-cinema`）」总结产品 6 大卖点，把 `tiles` 里的文案、数字和 3 张实拍图替换成我的产品素材。

## 复用指引
- 复制 `template/skins.ts` 与 `template/cards/bentogrid-spotlight-cinema.tsx`，按需替换 `CONFIG.tiles` 中的 3 张实拍 `image` 与 3 组核心数据指标即可用于发布会与产品宣传片。
