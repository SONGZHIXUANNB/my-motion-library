---
name: cinema-bilingual-subtitle-bar
标题: 电影级中英双语高级字幕条
项目: 通用商业
类别: 字幕花字
输入: 文 + 场(可选)
语义: 双语字幕, 电影质感, 高端访谈, 审片字幕
能量: 低中
时长: 5.2s (156 frames)
创建时间: 2026-12-25 17:12
一句话: 国际电影节与旗舰发布会标准双语字幕条：居中精致中文主轨自带重点词高光染色，下方配微字距等宽英文副轨与呼吸暗化底衬，优雅克制绝不抢戏
适用: 高端品牌宣传片、出海双语发布会、人物深度访谈与电影级审片预览版
代码: template/cards/cinema-bilingual-subtitle-bar.tsx
---

## 视觉与动作
1. **电影级双轨比例与克制美感**：中文主字幕字号清晰克制（`48px`，带精细字阴影与重点词高光着色），下方隔 `10px` 紧贴全大写微字距英文副轨（`20px`，柔和银灰），整体居中沉于底部电影安全区。
2. **丝滑淡入淡出换句（零闪切）**：两句字幕之间采用非重叠平滑上浮淡入与轻柔隐退，底部配备羽化宽幅渐变暗衬，确保叠加在任何明暗实拍镜头上均通透易读。
3. **透明直叠支持**：开启 `transparentBackdrop: true` 即可直接作为全局双语字幕轨挂入 Remotion 主时间线。

## 节拍时序（按字幕句时间戳触发）
- `0.15s–2.50s`：第一句双语字幕优雅浮现，核心词 `"每一帧空间呼吸"` 亮起主题色。
- `2.65s–5.05s`：平滑切入第二句双语字幕，核心词 `"真正的电影秩序"` 亮起收尾。

## 可替换 CONFIG
```ts
{
  transparentBackdrop: false,
  backdropImage: "",
  cues: [
    {
      startSec: 0.15,
      endSec: 2.50,
      zhLead: "真正的高级感，藏在",
      zhAccent: "每一帧空间呼吸",
      zhTail: "之中。",
      en: "TRUE LUXURY LIVES IN THE BREATH BETWEEN EVERY SINGLE FRAME.",
    },
    {
      startSec: 2.65,
      endSec: 5.05,
      zhLead: "告别拼贴模板，建立属于你的",
      zhAccent: "电影级视觉秩序",
      zhTail: "。",
      en: "BEYOND TEMPLATES — CRAFTING YOUR OWN CINEMATIC VISUAL ORDER.",
    },
  ],
}
```

## AI 点名调用词
> 请用「电影级中英双语高级字幕条（`cinema-bilingual-subtitle-bar`）」在画面底部叠加中英双语电影字幕，高亮 `"每一帧空间呼吸"` 与 `"电影级视觉秩序"`。

## 复用指引
- 复制 `template/cards/cinema-bilingual-subtitle-bar.tsx` 与 `template/skins.ts`，设置 `transparentBackdrop: true` 并传入 `cues` 即可全片复用。
