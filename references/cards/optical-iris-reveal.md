---
name: optical-iris-reveal
标题: 光学圆孔光圈平滑展开
项目: 视频工作流
类别: 转场结构
输入: 场 + 文
语义: 转场, 聚焦, 高潮切入
能量: 中高
时长: 2.6s (78 frames)
创建时间: 2026-12-24 10:51
一句话: 以画面中心为圆心平滑展开圆形光学光圈（`clip-path: circle()`），外缘伴随一圈极细暖白光学描边，优雅切换进微距或内部细节世界
适用: 进入产品微观特写、高反光工艺展示或需要克制高级光学感的转场切入，零科幻 HUD 廉价感
代码: template/cards/optical-iris-reveal.tsx
---

## 视觉与动作
1. 旧场景微推铺垫，`0.25s` 起圆形光学光圈从画面正中心以 `bezier(0.22,1,0.36,1)` 平滑张开至 `84%` 覆盖全屏四角。
2. 张开过程中沿光圈外缘同步绘制一圈极细暖白光学细环，抵达满屏前自然消隐不留残影。
3. 画面落定后右上角弹出哑光编辑部角标，配缓慢推镜呼吸。

## 节拍时序
- `0.00s–0.25s`（0–7f）：前镜铺垫蓄势。
- `0.25s–0.80s`（7–24f）：圆形光学光圈丝滑展开接管全屏，内景同步微收稳定（`1.14 → 1.00`）。
- `0.78s–1.25s`（23–38f）：右上角哑光角标轻弹落位。
- `1.25s–2.60s`（38–78f）：稳态展示与极缓微推。

## 可替换 CONFIG
```ts
{
  badgeTag: "ANTI-REFLECTION SCANNING",
  badgeTitle: "HIGH-REFLECTIVE BREAKTHROUGH",
  centerCaption: "OPTICAL MACRO DETAIL VIEW",
}
```

## AI 点名调用词
> 请用「光学圆孔光圈平滑展开（`optical-iris-reveal`）」切入微距画面，角标副题写 `"ANTI-REFLECTION SCANNING"`，主标写 `"HIGH-REFLECTIVE BREAKTHROUGH"`。

## 复用指引
- 复制 `template/cards/optical-iris-reveal.tsx` 与 `template/skins.ts`，将圆形遮罩内部舞台替换为你的微距视频或高清细节图即可。
