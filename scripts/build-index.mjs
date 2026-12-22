#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cardsDir = resolve(root, 'references', 'cards');
const tsxDir = resolve(root, 'template', 'cards');
const demosDir = resolve(root, 'demos');

function parseCard(file) {
  const raw = readFileSync(resolve(cardsDir, file), 'utf8').replace(/\r\n?/g, '\n');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`Invalid frontmatter in ${file}`);
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([^:：]+)[:：]\s*(.*)$/);
    if (kv) meta[kv[1].trim()] = kv[2].trim();
  }
  return { meta, body: m[2].trim() };
}

function extractSection(body, title) {
  const rx = new RegExp(`##\\s*${title}\\s*\\n([\\s\\S]*?)(?=\\n##\\s|$)`);
  const m = body.match(rx);
  return m ? m[1].trim() : '';
}

const files = readdirSync(cardsDir).filter((f) => f.endsWith('.md')).sort();
const cards = [];
const errors = [];

for (const file of files) {
  const slug = file.replace(/\.md$/, '');
  const { meta, body } = parseCard(file);
  const tsxPath = resolve(tsxDir, `${slug}.tsx`);
  const demoPath = resolve(demosDir, slug, 'index.html');

  if (!existsSync(tsxPath)) errors.push(`Missing TSX: template/cards/${slug}.tsx`);
  if (!existsSync(demoPath)) errors.push(`Missing HTML Demo: demos/${slug}/index.html`);

  const semantics = (meta['语义'] || '')
    .split(/[,，]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const aiPrompt = extractSection(body, 'AI 点名调用词').replace(/^>\s*/gm, '').trim();
  const configSnippet = extractSection(body, '可替换 CONFIG');

  cards.push({
    slug,
    title: meta['标题'] || slug,
    project: meta['项目'] || '未分组',
    category: meta['类别'] || '未分类',
    input: meta['输入'] || '文',
    semantics,
    energy: meta['能量'] || '中',
    duration: meta['时长'] || '3.0s',
    summary: meta['一句话'] || '',
    usage: meta['适用'] || '',
    codePath: `template/cards/${slug}.tsx`,
    demoPath: `demos/${slug}/index.html`,
    recipePath: `references/cards/${slug}.md`,
    aiPrompt,
    configSnippet,
  });
}

if (errors.length > 0) {
  console.error('❌ 校验失败：\n' + errors.join('\n'));
  process.exit(1);
}

// 1. 输出 cards-index.json
const projects = [...new Set(cards.map((c) => c.project))];
const indexDoc = {
  generatedAt: new Date().toISOString(),
  count: cards.length,
  projects,
  skins: ['deep-orange', 'neon', 'tactical-lime', 'royal-blue'],
  cards,
};
writeFileSync(resolve(root, 'references', 'cards-index.json'), JSON.stringify(indexDoc, null, 2) + '\n', 'utf8');

// 2. 生成 taxonomy.md
const byProject = new Map();
const byCategory = new Map();
const byInput = new Map();
const bySemantic = new Map();

for (const c of cards) {
  if (!byProject.has(c.project)) byProject.set(c.project, []);
  byProject.get(c.project).push(c);

  if (!byCategory.has(c.category)) byCategory.set(c.category, []);
  byCategory.get(c.category).push(c);

  if (!byInput.has(c.input)) byInput.set(c.input, []);
  byInput.get(c.input).push(c);

  for (const sem of c.semantics) {
    if (!bySemantic.has(sem)) bySemantic.set(sem, []);
    bySemantic.get(sem).push(c);
  }
}

const lines = [
  '# 个人动效库分类体系与总索引（Taxonomy）',
  '',
  `> 自动生成自 \`references/cards/*.md\`，当前共收录 **${cards.length} 张** 动效卡，覆盖 **${projects.length} 个项目**（全部配套配方卡 \`.md\` + 自包含 Remotion \`.tsx\` + 离线 \`HTML Demo\`，支持 4 套皮肤）。`,
  '',
  '## 0. 按项目总览',
  '',
  '| 项目 | 数量 | 卡片列表（中文名 · slug） |',
  '| --- | --- | --- |',
  ...[...byProject.entries()].map(
    ([proj, list]) => `| **${proj}** | ${list.length} | ${list.map((c) => `${c.title} (\`${c.slug}\`)`).join(' · ')} |`
  ),
  '',
  '## 1. 按类别总览',
  '',
  '| 类别 | 卡片列表（中文名 · slug） |',
  '| --- | --- |',
  ...[...byCategory.entries()].map(
    ([cat, list]) => `| **${cat}** | ${list.map((c) => `${c.title} (\`${c.slug}\`)`).join(' · ')} |`
  ),
  '',
  '## 2. 按输入类型索引（先查素材条件）',
  '',
  '| 输入组合 | 可用卡片 |',
  '| --- | --- |',
  ...[...byInput.entries()].map(
    ([inp, list]) => `| **${inp}** | ${list.map((c) => `${c.title} (\`${c.slug}\`)`).join(' · ')} |`
  ),
  '',
  '## 3. 按语义索引（再查这句在讲什么）',
  '',
  '| 语义标签 | 推荐卡片（能量） |',
  '| --- | --- |',
  ...[...bySemantic.entries()].map(
    ([sem, list]) => `| **${sem}** | ${list.map((c) => `${c.title}(\`${c.slug}\`·${c.energy})`).join(' · ')} |`
  ),
  '',
];

writeFileSync(resolve(root, 'references', 'taxonomy.md'), lines.join('\n'), 'utf8');
console.log(`✅ Indexed ${cards.length}/${cards.length} cards -> references/cards-index.json & references/taxonomy.md`);
