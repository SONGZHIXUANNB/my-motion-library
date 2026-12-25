#!/usr/bin/env node
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const indexDoc = JSON.parse(readFileSync(resolve(root, 'references', 'cards-index.json'), 'utf8'));

const enrichedCards = indexDoc.cards.map((c) => {
  const tsxSource = readFileSync(resolve(root, c.codePath), 'utf8');
  const recipeSource = readFileSync(resolve(root, c.recipePath), 'utf8').replace(/\r\n?/g, '\n');
  return { ...c, tsxSource, recipeSource };
});

const payloadJson = JSON.stringify(enrichedCards).replace(/</g, '\\u003c');

const buildDate = (indexDoc.generatedAt || new Date().toISOString()).slice(0, 10);
const buildVer = Date.now().toString(36);

function renderGalleryHtml({ assetPrefix, buildDate, buildVer }) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="My Motion Library · 个人动效图鉴画廊，支持 4 套皮肤实时切换、单卡直达分享与 Remotion TSX 源码复制" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230B0E14'/%3E%3Crect x='6' y='6' width='52' height='52' rx='10' fill='none' stroke='%23F59E0B' stroke-width='4'/%3E%3Cpath d='M25 20l22 12-22 12z' fill='%23F59E0B'/%3E%3C/svg%3E" />
  <title>My Motion Library · 个人动效图鉴画廊 (${enrichedCards.length} Cards)</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: #0B0E14;
      --surface: #121722;
      --surface-2: #181F2D;
      --border: rgba(255, 255, 255, 0.10);
      --border-strong: rgba(245, 158, 11, 0.55);
      --accent: #F59E0B;
      --accent-bright: #FFB84D;
      --accent-soft: rgba(245, 158, 11, 0.15);
      --accent-ink: #0B0E14;
      --text: #F8FAFC;
      --text-2: #CBD5E1;
      --muted: #64748B;
    }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: "Microsoft YaHei", "PingFang SC", "Segoe UI", sans-serif;
      min-height: 100vh;
    }
    body.modal-open { overflow: hidden; }
    .mono { font-family: "JetBrains Mono", "Cascadia Code", Consolas, monospace; }

    /* 顶部导航 */
    header {
      position: sticky; top: 0; z-index: 50;
      background: rgba(11, 14, 20, 0.86);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
      padding: 14px 28px;
      display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap;
    }
    body.light header { background: rgba(244, 247, 251, 0.9); }
    .brand { display: flex; align-items: center; gap: 12px; }
    .brand-badge {
      padding: 5px 12px; border-radius: 8px; background: var(--accent); color: var(--accent-ink);
      font-weight: 900; font-size: 13px; letter-spacing: 0.04em;
    }
    .brand-title { font-size: 19px; font-weight: 900; }

    .skin-bar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .skin-btn {
      display: inline-flex; align-items: center; gap: 7px;
      padding: 6px 13px; border-radius: 999px;
      background: var(--surface); border: 1px solid var(--border);
      color: var(--text-2); font-size: 13px; font-weight: 700; cursor: pointer;
    }
    .skin-btn.active { border-color: var(--accent); background: var(--accent-soft); color: var(--accent-bright); }
    .swatch { width: 10px; height: 10px; border-radius: 50%; }

    .main { max-width: 1420px; margin: 0 auto; padding: 20px 28px 64px; }

    /* 原地放大沉浸预览弹窗（Lightbox Modal） */
    .lightbox-backdrop {
      position: fixed; inset: 0; z-index: 120;
      display: flex; align-items: center; justify-content: center;
      padding: 20px;
      background: rgba(7, 10, 16, 0.78);
      backdrop-filter: blur(14px);
      opacity: 0; visibility: hidden; pointer-events: none;
      transition: opacity 0.2s ease, visibility 0.2s ease;
    }
    body.light .lightbox-backdrop { background: rgba(15, 23, 42, 0.56); }
    .lightbox-backdrop.open {
      opacity: 1; visibility: visible; pointer-events: auto;
    }
    .stage-modal {
      width: min(1380px, 96vw);
      max-height: 92vh;
      overflow-y: auto;
      background: var(--surface);
      border: 1.5px solid var(--border-strong);
      border-radius: 22px;
      box-shadow: 0 32px 96px rgba(0, 0, 0, 0.58);
      transform: scale(0.93) translateY(14px);
      transition: transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex; flex-direction: column;
    }
    .lightbox-backdrop.open .stage-modal {
      transform: scale(1) translateY(0);
    }
    .modal-topbar {
      position: sticky; top: 0; z-index: 10;
      display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
      padding: 13px 20px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
    }
    .modal-nav { display: flex; align-items: center; gap: 8px; }
    .modal-counter {
      padding: 4px 10px; border-radius: 999px;
      background: var(--surface-2); border: 1px solid var(--border);
      font-size: 12px; font-weight: 800; color: var(--text-2);
    }
    .modal-close {
      display: inline-flex; align-items: center; justify-content: center;
      width: 34px; height: 34px; border-radius: 10px;
      background: var(--surface-2); border: 1px solid var(--border);
      color: var(--text); font-size: 18px; font-weight: 800; cursor: pointer;
    }
    .modal-close:hover { border-color: var(--accent); color: var(--accent-bright); background: var(--accent-soft); }

    /* 主舞台：左大预览 + 右配方面板 */
    .stage-panel {
      display: grid; grid-template-columns: 1.65fr 1fr; gap: 22px;
      padding: 20px;
    }
    @media (max-width: 1040px) { .stage-panel { grid-template-columns: 1fr; } }

    .player-wrap { display: flex; flex-direction: column; gap: 12px; }
    .iframe-box {
      position: relative; width: 100%; aspect-ratio: 16 / 9;
      border-radius: 14px; overflow: hidden; border: 1px solid var(--border); background: #000;
    }
    .iframe-box iframe { width: 100%; height: 100%; border: none; display: block; }
    .player-controls { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
    .btn {
      padding: 7px 14px; border-radius: 10px; background: var(--surface-2); border: 1px solid var(--border);
      color: var(--text); font-size: 13px; font-weight: 700; cursor: pointer;
    }
    .btn:hover { border-color: var(--accent); color: var(--accent-bright); }
    .btn.primary { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
    .btn.primary:hover { opacity: 0.92; color: var(--accent-ink); }

    .inspector { display: flex; flex-direction: column; justify-content: space-between; gap: 14px; }
    .ins-tags { display: flex; gap: 8px; flex-wrap: wrap; }
    .pill {
      padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;
      background: var(--surface-2); border: 1px solid var(--border); color: var(--text-2);
    }
    .pill.ac { background: var(--accent-soft); border-color: var(--border-strong); color: var(--accent-bright); }
    .prompt-box {
      padding: 12px 14px; border-radius: 12px; background: var(--bg); border: 1px solid var(--border);
      font-size: 13px; color: var(--text-2); line-height: 1.55;
    }
    .sfx-panel {
      margin-top: 12px; padding: 11px 13px; border-radius: 12px;
      background: var(--bg); border: 1px solid var(--border);
    }
    .sfx-sum { font-size: 12px; color: var(--text-2); margin-bottom: 8px; line-height: 1.45; }
    .sfx-chips { display: flex; gap: 6px; flex-wrap: wrap; }
    .sfx-chip {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 10px; border-radius: 999px;
      background: var(--surface-2); border: 1px solid var(--border);
      color: var(--text-2); font-size: 11px; font-weight: 700; cursor: pointer;
      transition: border-color 0.16s, color 0.16s, background 0.16s, transform 0.12s;
    }
    .sfx-chip:hover { border-color: var(--accent); color: var(--accent-bright); }
    .sfx-chip.firing {
      background: var(--accent); color: var(--accent-ink); border-color: var(--accent);
      transform: scale(1.05);
    }
    .btn.sfx-on {
      background: var(--accent-soft); border-color: var(--accent); color: var(--accent-bright);
    }
    .sfx-vol {
      width: 68px; accent-color: var(--accent); cursor: pointer; vertical-align: middle;
    }
    .sfx-live {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 5px 11px; border-radius: 999px;
      background: var(--surface-2); border: 1px solid var(--border);
      font-size: 11.5px; font-weight: 700; color: var(--muted);
      transition: all 0.18s;
    }
    .sfx-live.active {
      background: var(--accent-soft); border-color: var(--accent); color: var(--accent-bright);
    }
    .code-drawer {
      margin-top: 10px; padding: 14px; border-radius: 12px; background: var(--bg); border: 1px solid var(--border);
      font-size: 12px; color: var(--text-2); max-height: 220px; overflow: auto; white-space: pre-wrap; display: none;
    }
    .code-drawer.open { display: block; }

    /* 项目切换栏 */
    .project-bar {
      display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
      margin-bottom: 16px; padding: 12px 16px;
      border-radius: 14px; background: var(--surface); border: 1px solid var(--border);
    }
    .project-label {
      font-size: 12px; font-weight: 800; color: var(--muted); letter-spacing: 0.04em;
      margin-right: 4px;
    }
    .proj-tabs { display: flex; gap: 8px; flex-wrap: wrap; }
    .proj-tab {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 7px 14px; border-radius: 10px;
      background: var(--surface-2); border: 1px solid var(--border);
      color: var(--text-2); font-size: 13px; font-weight: 800; cursor: pointer;
    }
    .proj-tab:hover { border-color: var(--border-strong); color: var(--text); }
    .proj-tab.active { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
    .proj-count {
      font-size: 11px; padding: 1px 6px; border-radius: 999px;
      background: rgba(0, 0, 0, 0.22); color: inherit;
    }

    /* 筛选栏 */
    .filters {
      display: flex; align-items: center; justify-content: space-between; gap: 14px;
      margin-bottom: 18px; flex-wrap: wrap;
    }
    .cat-pills { display: flex; gap: 8px; flex-wrap: wrap; }
    .cat-pill {
      padding: 7px 14px; border-radius: 999px; background: var(--surface); border: 1px solid var(--border);
      color: var(--text-2); font-size: 13px; font-weight: 700; cursor: pointer;
    }
    .cat-pill.active { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
    .search-box {
      display: flex; gap: 10px; align-items: center;
    }
    .search-box input, .search-box select {
      padding: 8px 14px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border);
      color: var(--text); font-size: 13px; outline: none;
    }
    .search-box input:focus { border-color: var(--accent); }

    /* 卡片网格 */
    .grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 18px;
    }
    .g-card {
      border-radius: 16px; background: var(--surface); border: 1.5px solid var(--border);
      overflow: hidden; cursor: pointer; transition: transform 0.16s, border-color 0.16s;
      display: flex; flex-direction: column;
    }
    .g-card:hover { transform: translateY(-3px); border-color: var(--border-strong); }
    .g-card.selected { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-soft); }
    .g-thumb {
      width: 100%; aspect-ratio: 16 / 9; background: #000; position: relative; overflow: hidden;
      pointer-events: none;
    }
    .g-thumb iframe { width: 100%; height: 100%; border: none; display: block; }
    .zoom-hint {
      position: absolute; bottom: 8px; left: 8px; z-index: 4;
      padding: 3px 9px; border-radius: 999px;
      background: rgba(11, 14, 20, 0.82); border: 1px solid var(--border-strong);
      color: var(--accent-bright); font-size: 10.5px; font-weight: 800;
      opacity: 0; transform: translateY(4px);
      transition: opacity 0.16s ease, transform 0.16s ease;
      backdrop-filter: blur(6px);
    }
    .g-card:hover .zoom-hint { opacity: 1; transform: translateY(0); }
    .new-badge {
      position: absolute; top: 10px; left: 10px; z-index: 4;
      padding: 3px 9px; border-radius: 999px;
      background: var(--accent); color: var(--accent-ink);
      font-size: 10px; font-weight: 900; letter-spacing: 0.08em;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
    }
    .date-badge {
      position: absolute; bottom: 8px; right: 8px; z-index: 4;
      padding: 2px 8px; border-radius: 6px;
      background: rgba(11, 14, 20, 0.78); border: 1px solid rgba(255, 255, 255, 0.14);
      color: #E2E8F0; font-size: 10px; font-weight: 700;
      backdrop-filter: blur(6px);
    }
    .pill.new-pill {
      background: var(--accent); color: var(--accent-ink); border-color: var(--accent); font-weight: 900;
    }
    .g-body { padding: 14px 16px; display: flex; flex-direction: column; gap: 8px; }
    .g-title-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .g-title { font-size: 16px; font-weight: 800; }
    .g-slug { font-size: 11px; color: var(--muted); }
    .g-sum { font-size: 12px; color: var(--text-2); line-height: 1.45; }

    #toast {
      position: fixed; bottom: 24px; right: 24px; padding: 10px 18px; border-radius: 10px;
      background: var(--accent); color: var(--accent-ink); font-weight: 800; font-size: 13px;
      opacity: 0; transform: translateY(10px); transition: all 0.2s; pointer-events: none; z-index: 99;
    }
    #toast.show { opacity: 1; transform: translateY(0); }

    @media (max-width: 720px) {
      header { padding: 12px 14px; gap: 10px; }
      .brand-title { font-size: 16px; }
      .skin-bar { width: 100%; overflow-x: auto; flex-wrap: nowrap; padding-bottom: 2px; }
      .skin-btn { flex: 0 0 auto; padding: 5px 11px; font-size: 12px; }
      .main { padding: 14px 14px 48px; }
      .lightbox-backdrop { padding: 10px; }
      .stage-modal { width: 100%; max-height: 94vh; border-radius: 16px; }
      .modal-topbar { padding: 10px 14px; }
      .stage-panel { padding: 14px; gap: 16px; }
      .search-box { width: 100%; }
      .search-box input { flex: 1; min-width: 0; }
      .grid { grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 14px; }
    }
    @media (max-width: 480px) {
      .grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <header>
    <div class="brand">
      <span class="brand-badge mono">${enrichedCards.length} CARDS</span>
      <div>
        <div class="brand-title">My Motion Library · 个人动效图鉴</div>
        <div class="mono" style="font-size:11px;color:var(--muted);">1:1 video-talkcraft 架构 · 配方卡 + TSX + HTML Demo · 更新 ${buildDate}</div>
      </div>
    </div>
    <div class="skin-bar" id="skinBar">
      <button class="skin-btn active" data-skin="deep-orange"><span class="swatch" style="background:#F59E0B"></span>深橙</button>
      <button class="skin-btn" data-skin="neon"><span class="swatch" style="background:#22D3EE"></span>霓虹</button>
      <button class="skin-btn" data-skin="tactical-lime"><span class="swatch" style="background:#B8E92D"></span>黑绿</button>
      <button class="skin-btn" data-skin="royal-blue"><span class="swatch" style="background:#2563EB"></span>宝蓝</button>
    </div>
  </header>

  <main class="main">
    <section class="project-bar">
      <span class="project-label mono">PROJECT · 项目</span>
      <div class="proj-tabs" id="projTabs"></div>
    </section>

    <section class="filters">
      <div class="cat-pills" id="catPills"></div>
      <div class="search-box">
        <select id="sortSelect" title="排序方式">
          <option value="newest">最新入库 ↓</option>
          <option value="oldest">最早入库 ↑</option>
          <option value="name">名称 A→Z</option>
          <option value="category">按类别分组</option>
        </select>
        <select id="semFilter"><option value="">全部语义</option></select>
        <input id="searchInput" type="search" placeholder="搜索卡名 / slug / 用途..." />
      </div>
    </section>

    <section class="grid" id="cardGrid"></section>
  </main>

  <div class="lightbox-backdrop" id="lightboxBackdrop" role="dialog" aria-modal="true" aria-labelledby="insTitle">
    <div class="stage-modal" id="stageModal">
      <div class="modal-topbar">
        <div class="modal-nav">
          <button class="btn" id="btnPrevCard" title="上一张动效 (←)">← 上一张</button>
          <span class="modal-counter mono" id="modalCounter">1 / ${enrichedCards.length}</span>
          <button class="btn" id="btnNextCard" title="下一张动效 (→)">下一张 →</button>
        </div>
        <div class="skin-bar">
          <button class="skin-btn active" data-skin="deep-orange"><span class="swatch" style="background:#F59E0B"></span>深橙</button>
          <button class="skin-btn" data-skin="neon"><span class="swatch" style="background:#22D3EE"></span>霓虹</button>
          <button class="skin-btn" data-skin="tactical-lime"><span class="swatch" style="background:#B8E92D"></span>黑绿</button>
          <button class="skin-btn" data-skin="royal-blue"><span class="swatch" style="background:#2563EB"></span>宝蓝</button>
        </div>
        <button class="modal-close" id="btnCloseModal" title="关闭预览 (ESC)">×</button>
      </div>

      <section class="stage-panel">
        <div class="player-wrap">
          <div class="iframe-box">
            <iframe id="masterFrame" title="Master Stage"></iframe>
          </div>
          <div class="player-controls">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <button class="btn" id="btnReplay">↻ 重播</button>
              <button class="btn" id="btnPause">暂停</button>
              <button class="btn" id="btnSpeed">1× 速度</button>
              <button class="btn" id="btnSfxToggle" title="点击开启或关闭画廊实时电影音效试听">🔇 开启电影音效</button>
              <input type="range" id="sfxVol" class="sfx-vol" min="0" max="100" value="45" title="调节试听音量（正式成片可在 Studio/母带脚本自由精调）" />
              <span class="sfx-live mono" id="sfxLiveBadge">音效静音中</span>
            </div>
            <a id="btnOpenStandalone" class="btn mono" target="_blank" rel="noreferrer" style="text-decoration:none;">独立窗口打开 ↗</a>
          </div>
        </div>

        <div class="inspector">
          <div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:8px;">
              <h2 id="insTitle" style="font-size:24px;font-weight:900;"></h2>
              <span id="insSlug" class="mono" style="font-size:12px;color:var(--muted);"></span>
            </div>
            <div class="ins-tags" id="insTags" style="margin-bottom:12px;"></div>
            <p id="insSummary" style="font-size:14px;color:var(--text-2);line-height:1.55;margin-bottom:10px;"></p>
            <p id="insUsage" style="font-size:13px;color:var(--muted);line-height:1.45;margin-bottom:14px;"></p>

            <div style="font-size:11px;color:var(--accent-bright);font-weight:800;margin-bottom:6px;" class="mono">AI 点名调用词</div>
            <div class="prompt-box" id="insPrompt"></div>

            <div class="sfx-panel" id="sfxPanel">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
                <span style="font-size:11px;color:var(--accent-bright);font-weight:800;" class="mono">🎬 配套通用电影音效配方（点击单个可试听）</span>
                <span style="font-size:10.5px;color:var(--muted);" class="mono" id="sfxCount"></span>
              </div>
              <div class="sfx-sum" id="sfxSummary"></div>
              <div class="sfx-chips" id="sfxChips"></div>
            </div>

            <pre class="code-drawer mono" id="codeDrawer"></pre>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;">
            <button class="btn primary" id="copyPrompt">复制 AI 调用词</button>
            <button class="btn" id="copyConfig">复制 CONFIG</button>
            <button class="btn" id="copyLink">复制卡片链接</button>
            <button class="btn" id="toggleTsx">查看 / 复制 TSX 源码</button>
          </div>
        </div>
      </section>
    </div>
  </div>

  <div id="toast">已复制到剪贴板</div>

  <script src="${assetPrefix}demos/_lib/skins.js?v=${buildVer}"></script>
  <script src="${assetPrefix}demos/_lib/sound-recipes.js?v=${buildVer}"></script>
  <script>
    const CARDS = ${payloadJson};
    const ASSET_PREFIX = ${JSON.stringify(assetPrefix)};
    const BUILD_VER = ${JSON.stringify(buildVer)};
    const VALID_SKINS = ["deep-orange", "neon", "tactical-lime", "royal-blue"];
    const VALID_SORTS = ["newest", "oldest", "name", "category"];
    const urlParams = new URLSearchParams(window.location.search);
    const paramSkin = urlParams.get("skin");
    const paramCard = urlParams.get("card");
    const paramProject = urlParams.get("project");
    const paramSort = urlParams.get("sort");
    const initialSkin = VALID_SKINS.includes(paramSkin) ? paramSkin : "deep-orange";
    const initialSort = VALID_SORTS.includes(paramSort) ? paramSort : "newest";
    const allProjects = [...new Set(CARDS.map((c) => c.project || "未分组"))];
    const initialProject = paramProject && allProjects.includes(paramProject) ? paramProject : "全部";

    let currentSkin = initialSkin;
    let activeSort = initialSort;
    let activeProject = initialProject;
    let activeCat = "全部";
    let activeSem = "";
    let searchQ = "";
    let paused = false;
    let speed = 1;
    let sfxEnabled = false;
    let sfxMasterVol = 0.45;
    let audioCtx = null;
    const sfxBufferCache = new Map();
    let sfxFlashTimer = null;

    function ensureGalleryAudio() {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
    }

    async function playGallerySfx(cue, playSpeed = 1, forceAudition = false) {
      if (!forceAudition && !sfxEnabled) return;
      ensureGalleryAudio();
      if (!audioCtx) return;
      const url = ASSET_PREFIX + "demos/_lib/sfx/" + cue.file + "?v=" + BUILD_VER;
      try {
        let buf = sfxBufferCache.get(url);
        if (!buf) {
          const res = await fetch(url);
          if (!res.ok) return;
          const ab = await res.arrayBuffer();
          buf = await audioCtx.decodeAudioData(ab);
          sfxBufferCache.set(url, buf);
        }
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = (cue.rate || 1.0) * Math.max(0.75, Math.min(1.25, playSpeed));

        const g = audioCtx.createGain();
        g.gain.value = (cue.gain != null ? cue.gain : 0.72) * 0.65 * sfxMasterVol;

        if (typeof audioCtx.createStereoPanner === "function") {
          const p = audioCtx.createStereoPanner();
          p.pan.value = Math.max(-1, Math.min(1, cue.pan || 0));
          src.connect(g);
          g.connect(p);
          p.connect(audioCtx.destination);
        } else {
          src.connect(g);
          g.connect(audioCtx.destination);
        }
        src.start(0);

        // Live firing indicator on player bar & recipe chip
        const cat = (window.MOTION_SFX_CATALOG || {})[cue.file];
        const label = cat ? cat.name : cue.file;
        const badge = document.getElementById("sfxLiveBadge");
        if (badge) {
          badge.textContent = "🔊 " + label;
          badge.classList.add("active");
          clearTimeout(sfxFlashTimer);
          sfxFlashTimer = setTimeout(() => {
            badge.classList.remove("active");
            badge.textContent = sfxEnabled ? "🔊 电影音效待命" : "音效静音中";
          }, 850);
        }
        document.querySelectorAll(".sfx-chip").forEach((ch) => {
          if (ch.dataset.file === cue.file && Number(ch.dataset.at) === cue.at) {
            ch.classList.add("firing");
            setTimeout(() => ch.classList.remove("firing"), 420);
          }
        });
      } catch {}
    }

    function renderSfxRecipe(slug) {
      const rec = (window.MOTION_SFX_RECIPES || {})[slug];
      const catalog = window.MOTION_SFX_CATALOG || {};
      const sumEl = document.getElementById("sfxSummary");
      const chipsEl = document.getElementById("sfxChips");
      const cntEl = document.getElementById("sfxCount");
      if (!rec || !rec.cues || !rec.cues.length) {
        sumEl.textContent = "通用电影级空气转场与微触感配声";
        chipsEl.innerHTML = "";
        cntEl.textContent = "";
        return;
      }
      sumEl.textContent = rec.summary || "";
      cntEl.textContent = rec.cues.length + " CUES";
      chipsEl.innerHTML = rec.cues
        .map((cue, idx) => {
          const meta = catalog[cue.file] || { name: cue.file, layer: "SFX" };
          const pct = Math.round(cue.at * 100) + "%";
          return \`<button class="sfx-chip" data-idx="\${idx}" data-file="\${cue.file}" data-at="\${cue.at}" title="\${meta.layer} · 点击单独试听此音色"><span class="mono" style="opacity:.7;">\${pct}</span>\${meta.name}</button>\`;
        })
        .join("");
      chipsEl.querySelectorAll(".sfx-chip").forEach((btn) => {
        btn.onclick = () => {
          const cue = rec.cues[Number(btn.dataset.idx)];
          if (cue) playGallerySfx(cue, 1, true);
        };
      });
    }

    window.addEventListener("message", (ev) => {
      const d = ev.data || {};
      if (modalOpen && d.type === "motion-sfx-cue" && d.slug === selectedSlug && d.cue) {
        playGallerySfx(d.cue, d.speed || speed, false);
      }
    });

    function sortCards(list) {
      return [...list].sort((a, b) => {
        const ta = a.createdAt || "";
        const tb = b.createdAt || "";
        if (activeSort === "oldest") return ta.localeCompare(tb) || a.slug.localeCompare(b.slug);
        if (activeSort === "name") return a.slug.localeCompare(b.slug);
        if (activeSort === "category") {
          return (a.category || "").localeCompare(b.category || "", "zh-CN") || tb.localeCompare(ta) || a.slug.localeCompare(b.slug);
        }
        return tb.localeCompare(ta) || a.slug.localeCompare(b.slug);
      });
    }

    const initialCardParam = CARDS.some((c) => c.slug === paramCard) ? paramCard : "";
    let selectedSlug = initialCardParam;
    let modalOpen = false;
    let visibleList = [];

    const lightboxBackdrop = document.getElementById("lightboxBackdrop");
    const stageModal = document.getElementById("stageModal");
    const modalCounter = document.getElementById("modalCounter");
    const masterFrame = document.getElementById("masterFrame");
    const gridEl = document.getElementById("cardGrid");
    const projTabs = document.getElementById("projTabs");
    const catPills = document.getElementById("catPills");
    const sortSelect = document.getElementById("sortSelect");
    const semFilter = document.getElementById("semFilter");
    const codeDrawer = document.getElementById("codeDrawer");
    sortSelect.value = activeSort;

    function buildShareUrl(forceSlug) {
      const url = new URL(window.location.href);
      const cardForUrl = forceSlug !== undefined ? forceSlug : (modalOpen ? selectedSlug : "");
      if (cardForUrl) {
        url.searchParams.set("card", cardForUrl);
      } else {
        url.searchParams.delete("card");
      }
      if (activeProject && activeProject !== "全部") {
        url.searchParams.set("project", activeProject);
      } else {
        url.searchParams.delete("project");
      }
      if (activeSort && activeSort !== "newest") {
        url.searchParams.set("sort", activeSort);
      } else {
        url.searchParams.delete("sort");
      }
      url.searchParams.set("skin", currentSkin);
      return url.toString();
    }

    function syncUrl() {
      try {
        history.replaceState(null, "", buildShareUrl());
      } catch {}
    }

    function applyGalleryTheme(skinId, opts = {}) {
      currentSkin = VALID_SKINS.includes(skinId) ? skinId : "deep-orange";
      const s = window.applyMotionSkin(currentSkin);
      document.body.classList.toggle("light", !!s.isLight);
      document.querySelectorAll(".skin-btn").forEach((b) =>
        b.classList.toggle("active", b.dataset.skin === currentSkin)
      );
      // 同步所有已挂载 iframe 的皮肤
      document.querySelectorAll("iframe").forEach((fr) => {
        try { fr.contentWindow.postMessage({ type: "set-skin", skin: currentSkin }, "*"); } catch {}
      });
      const sel = CARDS.find((c) => c.slug === selectedSlug);
      if (sel) {
        document.getElementById("btnOpenStandalone").href = ASSET_PREFIX + sel.demoPath + "?skin=" + currentSkin + "&v=" + BUILD_VER;
      }
      if (opts.syncUrl !== false) syncUrl();
    }

    function showToast(msg) {
      const t = document.getElementById("toast");
      t.textContent = msg;
      t.classList.add("show");
      setTimeout(() => t.classList.remove("show"), 1600);
    }

    async function copyText(text, label) {
      try {
        await navigator.clipboard.writeText(text);
        showToast("已复制：" + label);
      } catch {
        showToast("复制失败，请手动展开复制");
      }
    }

    function updateModalCounter() {
      const pool = visibleList.length ? visibleList : CARDS;
      const idx = pool.findIndex((item) => item.slug === selectedSlug);
      modalCounter.textContent = idx >= 0 ? (idx + 1) + " / " + pool.length : "— / " + pool.length;
    }

    function openCardModal(slug, opts = {}) {
      const c = CARDS.find((item) => item.slug === slug);
      if (!c) return;
      selectedSlug = slug;
      modalOpen = true;
      paused = false;
      document.getElementById("btnPause").textContent = "暂停";
      codeDrawer.classList.remove("open");

      masterFrame.src = ASSET_PREFIX + c.demoPath + "?embed=1&skin=" + currentSkin + "&v=" + BUILD_VER;
      document.getElementById("btnOpenStandalone").href = ASSET_PREFIX + c.demoPath + "?skin=" + currentSkin + "&v=" + BUILD_VER;
      document.getElementById("insTitle").textContent = c.title;
      document.getElementById("insSlug").textContent = c.slug;
      document.getElementById("insSummary").textContent = c.summary;
      document.getElementById("insUsage").textContent = "适用：" + c.usage;
      document.getElementById("insPrompt").textContent = c.aiPrompt;
      renderSfxRecipe(slug);

      const tags = [
        ...(c.isLatest ? [{ label: "NEW 最新", cls: "new-pill mono" }] : []),
        { label: "项目: " + (c.project || "未分组"), cls: "ac" },
        { label: c.category, cls: "ac" },
        ...(c.createdAt ? [{ label: "入库: " + c.createdAt, cls: "mono" }] : []),
        { label: "输入: " + c.input, cls: "" },
        { label: "能量: " + c.energy, cls: "" },
        { label: c.duration, cls: "" },
        ...c.semantics.map((s) => ({ label: s, cls: "" })),
      ];
      document.getElementById("insTags").innerHTML = tags
        .map((t) => \`<span class="pill \${t.cls}">\${t.label}</span>\`)
        .join("");

      codeDrawer.textContent = c.tsxSource;
      updateModalCounter();
      lightboxBackdrop.classList.add("open");
      document.body.classList.add("modal-open");
      stageModal.scrollTop = 0;

      document.querySelectorAll(".g-card").forEach((el) =>
        el.classList.toggle("selected", el.dataset.slug === slug)
      );
      if (opts.syncUrl !== false) syncUrl();
    }

    function closeCardModal() {
      if (!modalOpen) return;
      modalOpen = false;
      lightboxBackdrop.classList.remove("open");
      document.body.classList.remove("modal-open");
      masterFrame.src = "about:blank";
      const badge = document.getElementById("sfxLiveBadge");
      if (badge) {
        badge.classList.remove("active");
        badge.textContent = sfxEnabled ? "🔊 电影音效待命" : "音效静音中";
      }
      syncUrl();
    }

    function stepCard(delta) {
      const pool = visibleList.length ? visibleList : CARDS;
      if (!pool.length) return;
      const idx = pool.findIndex((item) => item.slug === selectedSlug);
      const nextIdx = idx < 0 ? 0 : (idx + delta + pool.length) % pool.length;
      openCardModal(pool[nextIdx].slug);
    }

    masterFrame.addEventListener("load", () => {
      if (modalOpen && speed !== 1) {
        try { masterFrame.contentWindow.postMessage({ type: "set-speed", speed }, "*"); } catch {}
      }
    });

    function getProjectCards() {
      return activeProject === "全部"
        ? CARDS
        : CARDS.filter((c) => (c.project || "未分组") === activeProject);
    }

    function renderFilters() {
      const projList = ["全部", ...new Set(CARDS.map((c) => c.project || "未分组"))];
      projTabs.innerHTML = projList
        .map((proj) => {
          const cnt = proj === "全部"
            ? CARDS.length
            : CARDS.filter((c) => (c.project || "未分组") === proj).length;
          const label = proj === "全部" ? "全部项目" : proj;
          return \`<button class="proj-tab \${proj === activeProject ? 'active' : ''}" data-proj="\${proj}">\${label}<span class="proj-count mono">\${cnt}</span></button>\`;
        })
        .join("");
      projTabs.querySelectorAll(".proj-tab").forEach((btn) => {
        btn.onclick = () => {
          activeProject = btn.dataset.proj;
          activeCat = "全部";
          activeSem = "";
          renderFilters();
          renderGrid();
          syncUrl();
        };
      });

      const scopedCards = getProjectCards();
      const cats = ["全部", ...new Set(scopedCards.map((c) => c.category))];
      if (!cats.includes(activeCat)) activeCat = "全部";
      catPills.innerHTML = cats
        .map((cat) => \`<button class="cat-pill \${cat === activeCat ? 'active' : ''}" data-cat="\${cat}">\${cat}</button>\`)
        .join("");
      catPills.querySelectorAll(".cat-pill").forEach((btn) => {
        btn.onclick = () => {
          activeCat = btn.dataset.cat;
          renderFilters();
          renderGrid();
        };
      });

      const sems = [...new Set(scopedCards.flatMap((c) => c.semantics))];
      if (activeSem && !sems.includes(activeSem)) activeSem = "";
      semFilter.innerHTML = '<option value="">全部语义</option>' + sems.map((s) => \`<option value="\${s}">\${s}</option>\`).join("");
      semFilter.value = activeSem;
    }

    function renderGrid() {
      const list = sortCards(
        getProjectCards().filter((c) => {
          if (activeCat !== "全部" && c.category !== activeCat) return false;
          if (activeSem && !c.semantics.includes(activeSem)) return false;
          if (searchQ) {
            const hay = ((c.project || "") + " " + c.title + " " + c.slug + " " + c.summary + " " + c.usage + " " + (c.createdDate || "")).toLowerCase();
            if (!hay.includes(searchQ.toLowerCase())) return false;
          }
          return true;
        })
      );

      visibleList = list;
      gridEl.innerHTML = list
        .map((c) => \`
          <article class="g-card \${c.slug === selectedSlug ? 'selected' : ''}" data-slug="\${c.slug}">
            <div class="g-thumb">
              \${c.isLatest ? '<span class="new-badge mono">NEW</span>' : ''}
              <span class="zoom-hint">放大预览 ↗</span>
              \${c.createdDate ? \`<span class="date-badge mono">\${c.createdDate}</span>\` : ''}
              <iframe loading="lazy" src="\${ASSET_PREFIX}\${c.demoPath}?embed=1&mini=1&skin=\${currentSkin}&v=\${BUILD_VER}" title="\${c.title}"></iframe>
            </div>
            <div class="g-body">
              <div class="g-title-row">
                <span class="g-title">\${c.title}</span>
                <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
                  <span class="pill">\${c.project || "未分组"}</span>
                  <span class="pill ac">\${c.category}</span>
                </div>
              </div>
              <div class="g-slug mono">\${c.slug} · \${c.input} · \${c.duration}\${c.createdDate ? ' · ' + c.createdDate : ''}</div>
              <div class="g-sum">\${c.summary}</div>
            </div>
          </article>\`)
        .join("");

      gridEl.querySelectorAll(".g-card").forEach((el) => {
        el.onclick = () => {
          openCardModal(el.dataset.slug);
        };
      });
      if (modalOpen) updateModalCounter();
    }

    document.getElementById("btnCloseModal").onclick = closeCardModal;
    document.getElementById("btnPrevCard").onclick = () => stepCard(-1);
    document.getElementById("btnNextCard").onclick = () => stepCard(1);
    lightboxBackdrop.addEventListener("click", (e) => {
      if (e.target === lightboxBackdrop) closeCardModal();
    });
    window.addEventListener("keydown", (e) => {
      if (!modalOpen) return;
      if (e.key === "Escape") {
        closeCardModal();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepCard(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepCard(1);
      } else if (e.key === " " && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement?.tagName || "")) {
        e.preventDefault();
        document.getElementById("btnPause").click();
      }
    });

    document.querySelectorAll(".skin-btn").forEach((btn) => {
      btn.onclick = () => applyGalleryTheme(btn.dataset.skin);
    });
    document.getElementById("btnReplay").onclick = () => {
      paused = false;
      document.getElementById("btnPause").textContent = "暂停";
      masterFrame.contentWindow.postMessage({ type: "replay" }, "*");
    };
    document.getElementById("btnPause").onclick = () => {
      paused = !paused;
      document.getElementById("btnPause").textContent = paused ? "播放" : "暂停";
      masterFrame.contentWindow.postMessage({ type: "toggle-play", paused }, "*");
    };
    document.getElementById("btnSpeed").onclick = () => {
      speed = speed === 1 ? 0.5 : speed === 0.5 ? 1.5 : 1;
      document.getElementById("btnSpeed").textContent = speed + "× 速度";
      masterFrame.contentWindow.postMessage({ type: "set-speed", speed }, "*");
    };
    document.getElementById("sfxVol").oninput = (e) => {
      sfxMasterVol = Math.max(0, Math.min(1, Number(e.target.value) / 100));
    };
    document.getElementById("btnSfxToggle").onclick = () => {
      sfxEnabled = !sfxEnabled;
      const btn = document.getElementById("btnSfxToggle");
      const badge = document.getElementById("sfxLiveBadge");
      btn.classList.toggle("sfx-on", sfxEnabled);
      btn.textContent = sfxEnabled ? "🔊 电影音效已开" : "🔇 开启电影音效";
      badge.textContent = sfxEnabled ? "🔊 电影音效待命" : "音效静音中";
      if (sfxEnabled) {
        ensureGalleryAudio();
        paused = false;
        document.getElementById("btnPause").textContent = "暂停";
        masterFrame.contentWindow.postMessage({ type: "replay" }, "*");
        showToast("已开启电影级实时音效，点击右侧胶囊可单点试听音色");
      }
    };
    document.getElementById("copyPrompt").onclick = () => {
      const c = CARDS.find((x) => x.slug === selectedSlug);
      if (c) copyText(c.aiPrompt, "AI 点名调用词");
    };
    document.getElementById("copyConfig").onclick = () => {
      const c = CARDS.find((x) => x.slug === selectedSlug);
      if (c) copyText(c.configSnippet, "CONFIG 配置");
    };
    document.getElementById("copyLink").onclick = () => {
      copyText(buildShareUrl(selectedSlug), "单卡直达链接");
    };
    document.getElementById("toggleTsx").onclick = () => {
      codeDrawer.classList.toggle("open");
      if (codeDrawer.classList.contains("open")) {
        const c = CARDS.find((x) => x.slug === selectedSlug);
        if (c) copyText(c.tsxSource, "Remotion TSX 源码");
      }
    };
    sortSelect.onchange = (e) => { activeSort = e.target.value; renderGrid(); syncUrl(); };
    semFilter.onchange = (e) => { activeSem = e.target.value; renderGrid(); };
    document.getElementById("searchInput").oninput = (e) => { searchQ = e.target.value; renderGrid(); };

    applyGalleryTheme(initialSkin, { syncUrl: false });
    renderFilters();
    renderGrid();
    if (initialCardParam) {
      openCardModal(initialCardParam, { syncUrl: true });
    } else {
      syncUrl();
    }
  </script>
</body>
</html>
`;
}

const galleryHtml = renderGalleryHtml({ assetPrefix: '../', buildDate, buildVer });
writeFileSync(resolve(root, 'gallery', 'index.html'), galleryHtml, 'utf8');
console.log(`✅ Built gallery/index.html (${enrichedCards.length} cards embedded, v=${buildVer})`);

if (process.argv.includes('--site')) {
  const distDir = resolve(root, 'dist');
  rmSync(distDir, { recursive: true, force: true });
  mkdirSync(distDir, { recursive: true });

  const siteHtml = renderGalleryHtml({ assetPrefix: './', buildDate, buildVer });
  writeFileSync(resolve(distDir, 'index.html'), siteHtml, 'utf8');
  cpSync(resolve(root, 'demos'), resolve(distDir, 'demos'), { recursive: true });
  // 给 dist 中所有 Demo 的 _lib 资源自动追加版本号，避免 GitHub Pages / 浏览器缓存旧脚本
  const distDemosDir = resolve(distDir, 'demos');
  for (const entry of readdirSync(distDemosDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === '_lib') continue;
    const htmlPath = resolve(distDemosDir, entry.name, 'index.html');
    const raw = readFileSync(htmlPath, 'utf8');
    const busted = raw.replace(/\.\.\/_lib\/(demo-shell\.css|demo-shell\.js|skins\.js)(?!\?)/g, `../_lib/$1?v=${buildVer}`);
    writeFileSync(htmlPath, busted, 'utf8');
  }
  cpSync(resolve(root, 'references', 'cards-index.json'), resolve(distDir, 'cards-index.json'));
  writeFileSync(resolve(distDir, '.nojekyll'), '', 'utf8');
  console.log(`✅ Built static site dist/ (${enrichedCards.length} cards, v=${buildVer}, GitHub Pages ready)`);
}
