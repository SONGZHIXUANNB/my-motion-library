---
name: optical-magnifier-detail
标题: 光学玻璃放大镜局部特写
项目: 视频工作流
类别: 实景贴片
输入: 图 + 截图
语义: 强调, 细节特写, 证据指出
能量: 中
时长: 4.2s (126 frames)
创建时间: 2026-12-24 11:34
一句话: 目标原位弹出一枚 1.85× 光学圆形放大镜滑向旁边留白区，底图同步压暗留出强调细框，随后引线由出处描回镜心并在停留期柔和扫视
适用: 评测截图、产品参数表、旗舰硬件微距细节等高密度画面中精准指出“看这里是什么细节”
代码: template/cards/optical-magnifier-detail.tsx
---

## 视觉与动作
1. 截图/规格面板先静置 `0.45s`，让观众先建立整体认知。
2. 弹出与压暗同帧启动（`0.30s easeOut`）：圆形光学放大镜从目标坐标原位 `scale 0.3 → 1.0` 弹跳滑至右侧空白区，内部克隆图层用精确坐标锁 `offset = R − zoom × target` 保证逐像素对应无错位；同帧底图平滑压暗让位，原位亮起强调色精准方框。
3. 因果引线接力：镜子将落定前 `0.05s`，SVG 指示线用 `stroke-dasharray` 从目标框边缘描向放大镜边缘（**先有镜再有线**）；Hold 阶段镜内画面做 `±7px` 轻柔水平扫视，模拟肉眼细看质感。

## 节拍时序
- `0.00s–0.45s`（0–14f）：全局面板静置展示，建立语境。
- `0.45s–0.75s`（14–23f）：放大镜原位起跳并飞向留白区，底图同步压暗，目标方框淡入。
- `0.70s–0.95s`（21–29f）：SVG 指示连接线从目标出处描向镜缘，建立精准对应。
- `0.95s–4.20s`（29–126f）：光学镜稳态停驻，镜内画面做温和正弦水平扫视。

## 可替换 CONFIG
```ts
{
  sheetTitle: "STUDIO QA REPORT · SPEC VERIFICATION",
  sheetId: "BATCH #2026-S9",
  rows: [
    { code: "01", item: "主轴最高转速", spec: "230 r/min", status: "OK" },
    { code: "02", item: "定位重复精度", spec: "±0.02 mm", status: "TARGET" },
    { code: "03", item: "卡盘夹持范围", spec: "Ø10 – Ø350 mm", status: "OK" },
    { code: "04", item: "切面粗糙度 Ra", spec: "≤ 1.6 μm", status: "OK" },
  ],
  calloutLabel: "1.85× OPTICAL ZOOM · ZERO BURR",
}
```

## AI 点名调用词
> 请用「光学玻璃放大镜局部特写（`optical-magnifier-detail`）」把参数表中的 `"±0.02 mm"` 局部放大 1.85 倍并连线指向原位。
