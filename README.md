# My Motion Library — 个人专属动效库

1:1 复刻 `video-talkcraft` 工程架构打造的个人动效资产库：**配方卡 `.md` + Remotion `.tsx` + 离线可播 `HTML Demo`** 三件套同步，支持 **深橙 / 霓虹 / 黑绿 / 宝蓝** 4 套皮肤一键切换。

---

## 1. 启动可视化画廊

```powershell
npm run serve
```
启动后在浏览器打开 `http://localhost:3200/gallery/` 即可：
- 按**类别 / 语义 / 关键词**筛选动效卡
- 顶部一键切换 **深橙（默认）/ 霓虹 / 黑绿 / 宝蓝** 4 套皮肤（舞台 Demo 与画廊同步换肤）
- 一键复制 **AI 点名调用词**、**CONFIG 配置** 或 **Remotion TSX 源码**

---

## 2. 怎么给你的视频用？

- **喂给 AI 智能体**：把 `SKILL.md` 和 `references/cards-index.json` 给到 Agent，对话时直接点名（例如：`用 A/B 耗时评测板，把左边的“从零写 14分22秒”和右边的“模板卡 0分08秒”做成深橙风格画面`）。
- **手动放进 Remotion 工程**：把 `template/skins.ts` 和需要的 `template/cards/<slug>.tsx` 复制进你的 Remotion 项目即可直接调用。

---

## 3. 如何像攒图鉴一样往里扩充新卡？

```powershell
# 1. 一键生成三件套骨架（.md + .tsx + HTML demo）
npm run new-card my-new-card "我的新动效" "数据信息图"

# 2. 编辑对应 .md / .tsx / demos/<slug>/index.html

# 3. 自动校验并重建索引与画廊（必须通过）
npm run build
npm run typecheck
```

---

## 4. 线上网站与一键更新（GitHub Pages）

项目已内置静态网站导出（`dist/`）和 GitHub Actions 自动部署工作流（`.github/workflows/deploy-pages.yml`）。

### 首次上线绑定（只需做 1 次）

1. 在 GitHub 新建空仓库（例如 `my-motion-library`，不要勾选 README / `.gitignore`）。
2. 在本目录执行：
   ```powershell
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
3. 打开 GitHub 仓库的 **Settings -> Pages -> Build and deployment -> Source**，选择 **GitHub Actions**，等待约 30 秒即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问。

### 日常更新（1 条命令自动上线）

以后新增或修改任意卡片后，只需运行：

```powershell
npm run deploy
# 或者带自定义提交说明：
npm run deploy -- "新增 xxx 卡片"
```

会自动完成：校验并构建 `dist/` -> `git commit` -> `git push` -> GitHub Actions 自动重新部署线上画廊。

### 链接直达分享参数

线上与本地画廊均支持通过 URL 参数直达指定动效卡与皮肤，也可以点击画廊中的 **「复制卡片链接」** 一键生成：

```text
?card=metric-roll-telemetry&skin=neon
```
