#!/usr/bin/env node
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '..', '..');
const distMode = process.argv.includes('--dist');
const serveRoot = distMode ? resolve(root, 'dist') : root;
const port = Number(process.env.PORT || (distMode ? 3201 : 3200));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.md': 'text/markdown; charset=utf-8',
  '.tsx': 'text/plain; charset=utf-8',
  '.ts': 'text/plain; charset=utf-8',
};

const server = createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (!distMode && (urlPath === '/' || urlPath === '')) {
    res.writeHead(302, { Location: '/gallery/' });
    res.end();
    return;
  }

  const safeRel = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.(\/|\\|$))+/, '');
  let target = resolve(serveRoot, '.' + safeRel);
  if (existsSync(target) && statSync(target).isDirectory()) {
    target = resolve(target, 'index.html');
  }

  if (!target.startsWith(serveRoot) || !existsSync(target) || !statSync(target).isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  const ext = extname(target);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  res.end(readFileSync(target));
});

server.listen(port, '127.0.0.1', () => {
  if (distMode) {
    console.log(`Site preview ready: http://localhost:${port}/`);
  } else {
    console.log(`Gallery ready: http://localhost:${port}/gallery/`);
  }
});
