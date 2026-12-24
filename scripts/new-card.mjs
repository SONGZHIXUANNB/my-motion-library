#!/usr/bin/env node
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const [slug, title = '新动效卡', category = '数据信息图', project = '视频工作流'] = process.argv.slice(2);

if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('用法: npm run new-card <slug-kebab-case> "<中文标题>" "<类别>" "[项目名]"');
  process.exit(1);
}

const mdPath = resolve(root, 'references', 'cards', `${slug}.md`);
const tsxPath = resolve(root, 'template', 'cards', `${slug}.tsx`);
const demoDir = resolve(root, 'demos', slug);
const demoPath = resolve(demoDir, 'index.html');

if (existsSync(mdPath) || existsSync(tsxPath) || existsSync(demoPath)) {
  console.error(`❌ 卡片 ${slug} 已存在，请更换 slug。`);
  process.exit(1);
}

const pascal = slug
  .split('-')
  .map((s) => s[0].toUpperCase() + s.slice(1))
  .join('');

function formatLocalTimestamp(d = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
const createdAt = formatLocalTimestamp();

writeFileSync(
  mdPath,
  `---
name: ${slug}
标题: ${title}
项目: ${project}
类别: ${category}
输入: 文
语义: 论点
能量: 中
时长: 3.0s (90 frames)
创建时间: ${createdAt}
一句话: TODO 补充一句话视觉动作说明
适用: TODO 说明口播或产品展示适用时机
代码: template/cards/${slug}.tsx
---

## 视觉与动作
1. TODO 描述入场、高亮焦点与退场变化。

## 节拍时序
- \`0.00s–0.45s\`（0–14f）：入场。
- \`0.45s–3.00s\`（14–90f）：稳态展示 Hold。

## 可替换 CONFIG
\`\`\`ts
{
  headline: "${title}",
  subline: "替换成你的核心表达内容",
}
\`\`\`

## AI 点名调用词
> 请用「${title}（\`${slug}\`）」展示 `"替换成你的核心表达内容"`。

## 复用指引
- 复制 \`template/cards/${slug}.tsx\` 与 \`template/skins.ts\` 即可在 Remotion 中调用。
`,
  'utf8'
);

writeFileSync(
  tsxPath,
  `import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { getSkin, SkinId } from '../skins';

export const CONFIG = {
  headline: '${title}',
  subline: '替换成你的核心表达内容',
};

export const meta = {
  width: 1920,
  height: 1080,
  fps: 30,
  durationInFrames: 90,
};

export default function ${pascal}({
  config = CONFIG,
  skin: skinId = 'deep-orange',
}: {
  config?: typeof CONFIG;
  skin?: SkinId;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const skin = getSkin(skinId);
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: skin.bg,
        backgroundImage: \`\${skin.bgRadial}, linear-gradient(to right, \${skin.gridLine} 1px, transparent 1px), linear-gradient(to bottom, \${skin.gridLine} 1px, transparent 1px)\`,
        backgroundSize: '100% 100%, 64px 64px, 64px 64px',
        fontFamily: skin.fontSans,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          padding: '48px 64px',
          borderRadius: 24,
          backgroundColor: skin.surface,
          border: \`2px solid \${skin.borderStrong}\`,
          transform: \`scale(\${interpolate(enter, [0, 1], [0.92, 1])})\`,
          opacity: enter,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 52, fontWeight: 900, color: skin.textPrimary }}>{config.headline}</div>
        <div style={{ fontSize: 24, color: skin.textSecondary, marginTop: 14 }}>{config.subline}</div>
      </div>
    </AbsoluteFill>
  );
}
`,
  'utf8'
);

mkdirSync(demoDir, { recursive: true });
writeFileSync(
  demoPath,
  `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>${title} · ${slug}</title>
  <link rel="stylesheet" href="../_lib/demo-shell.css" />
</head>
<body>
  <div id="viewport">
    <div id="stage" style="display:flex;align-items:center;justify-content:center;">
      <div id="box" style="padding:32px 44px;border-radius:18px;background:var(--surface);border:1.5px solid var(--border-strong);text-align:center;">
        <div style="font-size:28px;font-weight:900;">${title}</div>
        <div style="font-size:14px;color:var(--text-2);margin-top:8px;">替换成你的核心表达内容</div>
      </div>
    </div>
  </div>
  <script src="../_lib/skins.js"></script>
  <script src="../_lib/demo-shell.js"></script>
  <script>
    const box = document.getElementById("box");
    DemoShell.register({
      durationSec: 3.0,
      render(t) {
        const sp = DemoShell.spring(t, 0, 0.45);
        box.style.opacity = sp;
        box.style.transform = \`scale(\${0.92 + 0.08 * sp})\`;
      },
    });
  </script>
</body>
</html>
`,
  'utf8'
);

console.log(`✅ Created 3 files for ${slug}:\n  - references/cards/${slug}.md\n  - template/cards/${slug}.tsx\n  - demos/${slug}/index.html\n下一步: 运行 npm run build && npm run typecheck`);
