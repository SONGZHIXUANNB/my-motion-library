---
name: carousel-3d-showcase
标题: 3D 弧面产品轮转展台
项目: 通用商业
类别: 素材呈现
输入: 图 + 文
语义: 产品矩阵, 轮转展示, 发布会焦点
能量: 中高
时长: 5.2s (156 frames)
创建时间: 2026-12-24 11:50
一句话: 5 款产品/作品卡排布在真实 3D 圆柱弧面上并配展台底光，顺滑分步轮转依次把 3 款主角送入 C 位放大锐化，两侧自然景深后退压暗，底部规格条同步切换
适用: 消费电子、智能硬件、汽车车型、App 功能模块、设计作品集等需要优雅轮转展示多款主打产品的发布会段落（支持直传 `imageSrc`）
代码: template/cards/carousel-3d-showcase.tsx
---

## 视觉与动作
1. 5 张精致圆角产品展卡沿 3D 圆柱弧面（半径 `R = 820px`，夹角步进 `34°`）立在暗调展台椭圆地光上，每张卡自带柔和玻璃边缘与产品光影图槽。
2. 轮转节奏走「停稳 1 号主角 → 平滑转入 2 号主角 → 停稳 → 平滑转入 3 号旗舰主角定格」，每次切位用带轻柔阻尼的非对称缓动，杜绝匀速木马感。
3. 任意时刻仅 C 位主角卡保持 `1.08×` 绝对锐利与高亮边，两侧邻卡按偏角自动压暗（`brightness 0.56`）与景深虚化，底部胶囊规格条同步更新当前主角卖点。

## 节拍时序
- `0.00s–1.10s`（0–33f）：1 号产品居 C 位柔和亮相稳态展示。
- `1.10s–1.90s`（33–57f）：弧面顺滑左转 `34°`，2 号产品移入正中聚焦。
- `1.90s–2.90s`（57–87f）：2 号产品停稳展示，规格条同步更新。
- `2.90s–3.75s`（87–113f）：再次转入 3 号旗舰产品并轻盈落定。
- `3.75s–5.20s`（113–156f）：3 号旗舰产品 C 位呼吸定格。

## 可替换 CONFIG
```ts
{
  eyebrow: "FLAGSHIP LINEUP · 3D SHOWCASE",
  headline: "新一代全场景消费硬件矩阵",
  items: [
    { badge: "AUDIO", name: "Studio Air Pro", spec: "空间音频 · 42h 续航", price: "$349", imageSrc: "" },
    { badge: "WEARABLE", name: "Chrono Watch X", spec: "蓝宝石镜面 · 双频定位", price: "$499", imageSrc: "" },
    { badge: "CAMERA", name: "Leica-Style M1", spec: "全画幅传感器 · 4K120", price: "$1,899", imageSrc: "" },
    { badge: "COMPUTE", name: "Book Air 14", spec: "CNC 阳极铝 · 1.18 kg", price: "$1,299", imageSrc: "" },
    { badge: "MOBILE", name: "Pocket Fold", spec: "超薄铰链 · 6.9 英寸屏", price: "$1,099", imageSrc: "" },
  ],
}
```

## AI 点名调用词
> 请用「3D 弧面产品轮转展台（`carousel-3d-showcase`）」轮转展示 5 款消费电子硬件新品，停靠展示前 3 款并同步底部参数条。
