---
name: host-glass-telemetry-cockpit
标题: 人物置身 3D 弧形全息数据驾驶舱
项目: 通用商业
类别: 人物互动
输入: 人(必需) + 文
语义: 数据, 科技感, 深度解析, 空间座舱
能量: 高
时长: 6.4s (192 frames)
创建时间: 2026-12-25 16:42
一句话: 主讲人置身 VisionOS 风格 3D 弧形半透数据座舱中央，左右凹面微倾面板实时绘制增长曲线与精度圆环，下方悬浮多轨实时声谱条，面部零遮挡且随微幅头部视差呼吸
适用: 科技硬核解析、AI/芯片性能评测、财经增长数据拆解与高端技术发布会
代码: template/cards/host-glass-telemetry-cockpit.tsx
---

## 视觉与动作
1. **面部零遮挡 3D 弧形座舱布局（Curved Spatial HUD）**：主讲人置于中景偏前（`zIndex: 12`），左翼（`rotateY(+20°)`）、右翼（`rotateY(-20°)`）与底部悬浮频谱坞（`zIndex: 24`）沿四周黄金边缘呈凹面弧形环绕，视觉仿佛凌空悬浮于主讲人身前 60cm 处，绝不遮挡面部表情。
2. **三组实时动效仪表同拍生长**：
   - 左翼增长舱：平滑贝塞尔增长曲线由左至右实时绘制，顶部大数字同源递增至 `+248%`；
   - 右翼精准舱：发光环形进度表平滑蓄满至 `99.4%`，下方三条实时系统状态依次点亮；
   - 底部声谱时间轴坞：24 根律动声谱柱 + 实时走动时间码与播放进度游标。
3. **空间微视差与零死帧呼吸**：左右弧面仪随轻柔正弦微摆与整体极缓推镜产生真实空间景深视差，支持深/浅 4 套皮肤。

## 节拍时序（按总时长归一化自适应）
- `0%–18%`：影棚柔焦底景与主讲人淡入，左右 3D 弧形仪表舱顺滑滑开入位。
- `18%–62%`：左翼曲线生长与大数字递增、右翼环形仪表蓄满与 3 项状态逐一点亮同拍推进。
- `62%–100%`：全舱进入活态遥测呼吸状态（声谱律动、时间轴游标推进、座舱微幅空间摆动与相机缓推）。

## 可替换 CONFIG
```ts
{
  cockpitTag: "SPATIAL HUD · 实时全息数据驾驶舱",
  leftTitle: "核心性能增长曲线",
  leftValuePrefix: "+",
  leftValueNum: 248,
  leftValueSuffix: "%",
  leftCaption: "跨代际吞吐量连续实测",
  rightTitle: "系统综合准确率",
  rightPercent: 99.4,
  rightStats: [
    { label: "实时帧率锁定", val: "60.0 FPS" },
    { label: "渲染延迟", val: "4.2 ms" },
    { label: "响度母带基准", val: "-15.4 LUFS" },
  ],
  hostCutoutImage: "",
  studioBackdropImage: "",
}
```

## AI 点名调用词
> 请用「人物置身 3D 弧形全息数据驾驶舱（`host-glass-telemetry-cockpit`）」环绕主讲人展示增长指标 `"+248%"` 与精度圆环 `"99.4%"`，并配底部实时声谱条。

## 复用指引
- 复制 `template/cards/host-glass-telemetry-cockpit.tsx` 与 `template/skins.ts`，将主讲人抠像填入 `hostCutoutImage`（若直接用带背景口播视频，可把底景换成实拍 `<OffthreadVideo>` 并保持三块 3D 玻璃座舱浮在最前层）。
