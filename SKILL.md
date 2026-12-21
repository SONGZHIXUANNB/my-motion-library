---
name: my-motion-library
description: 个人专属口播与产品展示动效技能库（配方卡 + 自包含 Remotion TSX + 离线 HTML Demo + 4 套皮肤切换）。当用户需要按口播语义/产品展示需求挑选现成动效卡、替换内容生成视频画面，或往库里扩充新动效卡时使用。
---

# My Motion Library — 个人动效技能库

本库采用 **“骨架与外皮分离 + 三件套同步”** 工程范式：每张动效卡包含：
1. `references/cards/<slug>.md` — 配方卡（何时使用、节拍时序、可替换字段、AI 调用词）
2. `template/cards/<slug>.tsx` — 自包含 Remotion 组件源码（导出 `CONFIG`、`meta` 与默认组件）
3. `demos/<slug>/index.html` — 离线可播 HTML Demo（供画廊即时播放、调速与切换 4 套皮肤）

## 核心铁律（AI 调用本库时必须遵守）

1. **动作和节奏一字不改，只替换 `CONFIG` 与 `skin`**：
   - 使用已有动效卡时，**严禁从零重写动画曲线、时间轴或缓动参数**。
   - 仅允许修改顶部的 `CONFIG` 内容字段（文案、数字、步骤、图片路径）与 `skin`（`deep-orange` / `neon` / `tactical-lime` / `royal-blue`）。
2. **先查分类与索引，再点名调用**：
   - 先读 `references/taxonomy.md` 或 `references/cards-index.json`，按「输入类型（人/图/截图/文/场）」与「语义（钩子/对比/数据/步骤/强调/转场等）」选卡。
   - 如果用户已经**点名卡片中文标题或 slug**（例如“用 `A/B 耗时评测板`”），直接定位该卡并用原代码骨架生成。
3. **双引号锁字**：
   - 用户指令中用双引号括起来的文字（例如 `"只改内容"`），必须原样保留进 `CONFIG`，禁止改写或润色。
4. **如果库里没有想要的效果**：
   - 不要硬凑不匹配的卡；运行 `npm run new-card <slug> "<中文标题>" "<类别>"` 脚手架建新卡，按 `references/demo-spec.md` 补全三件套并执行 `npm run build && npm run typecheck` 入库。

## 常用工作流

1. **单卡局部渲染 / 嵌入现有工程**：
   - 首次接入工程：复制 `template/skins.ts` 到工程 `src/skins.ts`（或保持同级相对路径 `../skins`）；
   - 复制所需 `template/cards/<slug>.tsx`；
   - 按新文案修改组件 props 或 `CONFIG`，通过 Remotion 预览或导出透明/带底视频片段。
2. **画廊预览与选卡**：
   - 运行 `npm run serve` 打开 `http://localhost:3200/gallery/`；
   - 在画廊实时切换 `深橙 / 霓虹 / 黑绿 / 宝蓝` 4 套皮肤，一键复制「AI 点名调用词」、「CONFIG」或「TSX 源码」。
