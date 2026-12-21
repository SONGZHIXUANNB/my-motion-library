#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function run(cmd, args, opts = {}) {
  return execFileSync(cmd, args, {
    cwd: root,
    encoding: 'utf8',
    stdio: opts.capture ? 'pipe' : 'inherit',
  });
}

function parsePagesUrl(remoteUrl) {
  const clean = remoteUrl.trim().replace(/\.git$/, '');
  const m = clean.match(/github\.com[:/]([^/]+)\/([^/]+)$/);
  if (!m) return null;
  const [, owner, repo] = m;
  const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
  return {
    owner,
    repo,
    repoUrl: `https://github.com/${owner}/${repo}`,
    actionsUrl: `https://github.com/${owner}/${repo}/actions`,
    pagesUrl: isUserSite ? `https://${owner.toLowerCase()}.github.io/` : `https://${owner.toLowerCase()}.github.io/${repo}/`,
  };
}

console.log('1/4 正在校验并构建静态画廊 (dist/)...');
run(process.execPath, ['scripts/build-index.mjs']);
run(process.execPath, ['gallery/build.mjs', '--site']);

const indexDoc = JSON.parse(readFileSync(resolve(root, 'references', 'cards-index.json'), 'utf8'));
const cardCount = indexDoc.count || (indexDoc.cards ? indexDoc.cards.length : 0);

console.log('2/4 检查 Git 远程仓库配置...');
let remoteUrl = '';
try {
  remoteUrl = run('git', ['remote', 'get-url', 'origin'], { capture: true }).trim();
} catch {
  console.error('\n❌ 尚未绑定 GitHub 远程仓库（origin）。请先完成一次首次绑定：\n');
  console.error('  1) 在 https://github.com/new 创建一个空仓库（不要勾选 README）');
  console.error('  2) 执行下面两行命令：');
  console.error('     git remote add origin https://github.com/<你的用户名>/<仓库名>.git');
  console.error('     git push -u origin main');
  console.error('  3) 到仓库 Settings -> Pages -> Source 选择 GitHub Actions\n');
  process.exit(1);
}

console.log('3/4 暂存并提交变更...');
run('git', ['add', '-A']);
const status = run('git', ['status', '--porcelain'], { capture: true }).trim();

if (status) {
  const customMsg = process.argv.slice(2).join(' ').trim();
  const commitMsg = customMsg || `update gallery (${cardCount} cards)`;
  run('git', ['commit', '-m', commitMsg]);
} else {
  let ahead = 0;
  try {
    ahead = Number(run('git', ['rev-list', '--count', '@{u}..HEAD'], { capture: true }).trim()) || 0;
  } catch {
    ahead = 1;
  }
  if (ahead === 0) {
    console.log('✅ 没有新改动需要发布，线上画廊已是最新。');
    const info = parsePagesUrl(remoteUrl);
    if (info) console.log(`🌐 线上地址：${info.pagesUrl}`);
    process.exit(0);
  }
}

console.log('4/4 推送到 GitHub 触发自动部署...');
run('git', ['push']);

const info = parsePagesUrl(remoteUrl);
console.log('\n✅ 已推送到 GitHub！GitHub Actions 正在自动部署线上画廊。');
if (info) {
  console.log(`   - 构建进度：${info.actionsUrl}`);
  console.log(`   - 线上访问：${info.pagesUrl}`);
}
