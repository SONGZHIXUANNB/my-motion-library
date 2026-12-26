---
name: my-motion-library
description: 个人专属口播与产品展示动效技能库（配方卡 + 自包含 Remotion TSX + 离线 HTML Demo + 4 套皮肤切换）。当用户需要按口播语义/产品展示需求挑选现成动效卡、替换内容生成视频画面，或往库里扩充新动效卡时使用。
---

# My Motion Library — 个人动效技能库

> **本地资产库根目录**：`c:\Users\017421\Desktop\my-motion-library`（共 **71 张** 跨行业通用电影商业大片动效卡：实景贴片 8 · 强调标注 8 · 数据信息图 9 · 字幕花字 10 · 转场结构 10 · 人物互动 10 · 素材呈现 16；内置原地放大弹窗画廊、全库 71 套独立音效配方与 `deep-orange / neon / tactical-lime / royal-blue` 4 套全同步换肤引擎）。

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
4. **如果库里没有想要的效果（原语自主创招 → 择优入库）**：
   - 不要硬凑不匹配的卡，也不要退化成生硬的匀速淡入 PPT 动画；
   - 先读 `references/motion-primitives.md`（五大运动公理 + 24 个正交原语 + 4 步合成公式），仅用 `react` + `remotion` + `skins.ts` 现场组合创作高质感原创动效；
   - 若该原创动效跨项目复用价值高，运行 `npm run new-card <slug> "<中文标题>" "<类别>" "[项目名]"` 脚手架，按 `references/demo-spec.md` 补全三件套并执行 `npm run build && npm run typecheck` 收编入库。
5. **跨题材通用示范，不局限于单一行业**：
   - 新增通用动效卡的默认 `CONFIG` 与 Demo 视觉须覆盖多元商业题材（消费电子、AI/SaaS 产品、财经研报、建筑与时尚杂志、汽车出行、生活方式等），**严禁把通用卡全部写成激光/单一工业主题**；通用新卡默认归入 `项目: 通用商业`，并先在本地画廊预览经用户审核后再推送 GitHub。
6. **修改/升级已有动效卡必须先出「修改前 vs 修改后」并排对比页（硬规矩）**：
   - 凡对已有动效卡做视觉重构、曲线优化或版式升级，**必须从 `git show HEAD:...` 提取旧版 Demo，在本地画廊生成实时同步播放的「旧版 vs 新版」左右并排对比页（`gallery/compare.html`）交由用户直观对比选留**；未获用户明确确认前严禁覆盖定稿或推送 GitHub，确认后再清理临时对比目录并同步推送。

## 与「视频工作流」协同

- 当作为 `视频工作流`（`M` 逻辑 + `A` 素材 + `C` 运镜 + `D` 数据/强调）的动效执行底座时：
  1. 先按语义与输入查 `references/taxonomy.md`，有现成匹配卡片直接复用骨架（只换 `CONFIG` 与 `skin`）；
  2. 无现成卡时按 `references/motion-primitives.md` 现场自主创招，配色与景深严格继承当前视频的 `tokens.ts` 或对应 `SkinId`；
  3. 成片交付验收后，按 `视频工作流` 第七阶段将高复用新招回流至本画廊。

## 常用工作流

1. **单卡局部渲染 / 嵌入现有工程**：
   - 首次接入工程：复制 `template/skins.ts` 到工程 `src/skins.ts`（或保持同级相对路径 `../skins`）；
   - 复制所需 `template/cards/<slug>.tsx`；
   - 按新文案修改组件 props 或 `CONFIG`，通过 Remotion 预览或导出透明/带底视频片段。
2. **画廊预览与选卡**：
   - 运行 `npm run serve` 打开 `http://localhost:3200/gallery/`；
   - 在画廊实时切换 `深橙 / 霓虹 / 黑绿 / 宝蓝` 4 套皮肤，一键复制「AI 点名调用词」、「CONFIG」或「TSX 源码」。
