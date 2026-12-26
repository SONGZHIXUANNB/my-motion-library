---
name: cinema-viewfinder-lock-hud
标题: 电影监视器自动追焦锁定框
项目: 通用商业
类别: 实景贴片
输入: 图 + 场
语义: 实测, 纪录片感, 开场聚焦, 电影监视器
能量: 中
时长: 5.0s (150 frames)
创建时间: 2026-12-25 16:52
一句话: ARRI/RED 电影机监视器级取景 HUD 叠加于高清实拍画面，自动追焦框先微幅搜寻再精准合焦锁绿，配实时曝光直方图、时间码与持续呼吸推镜
适用: 科技评测实测开场、汽车/硬件实拍近景特写、高级纪录片与幕后花絮视角
代码: template/cards/cinema-viewfinder-lock-hud.tsx
---

## 视觉与动作
1. **电影监视器真实视觉语言**：画面四角配置细腻 2.39:1 画幅安全角标，顶部悬浮专业摄影机参数条（`REC ● | 4K RAW | 24.000 FPS | T1.4 | ISO 800 | 5600K`），底部配备实时律动曝光直方图与声平表。
2. **动态自动追焦合焦锁定（AF-C SEEK → LOCKED）**：中央自动对焦框先以轻微阻尼微搜主体轮廓，合焦刹那瞬收变色为确认绿/高光主题色并弹出 `AF-C LOCKED` 标签，同时背景实拍同步由轻柔失焦微锐化至清晰峰值并保持持续推镜呼吸。
3. **100% 通用实拍贴片**：支持任何图片或 `<OffthreadVideo>` 叠放，无需改动底片素材即可瞬间拉升成片“真机实测 / 电影幕后”质感。

## 节拍时序（按总时长归一化自适应）
- `0%–34%`：监视器 HUD 淡入，追焦框微幅搜寻（`SEEKING`）逼近主体。
- `34%–48%`：合焦框瞬收锁定（`AF-C LOCKED`），中心十字星亮起。
- `48%–100%`：稳态跟踪主体并随实拍持续 Ken Burns 推镜呼吸，实时时间码与曝光直方图活态跳动。

## 可替换 CONFIG
```ts
{
  cameraModel: "ARRI ALEXA 35 · 4.6K RAW",
  lensSpec: "50mm T1.4 · ISO 800 · 5600K",
  subjectLabel: "SUBJECT LOCK · 旗舰实拍真机",
  image: "",
}
```

## AI 点名调用词
> 请用「电影监视器自动追焦锁定框（`cinema-viewfinder-lock-hud`）」在实拍画面上叠加电影机追焦锁框与实时参数条，锁定标签写 `"SUBJECT LOCK · 旗舰实拍真机"`。

## 复用指引
- 复制 `template/cards/cinema-viewfinder-lock-hud.tsx` 与 `template/skins.ts`，将底层 `<Img>` 换为你的实拍图或 `<OffthreadVideo>` 即可。
