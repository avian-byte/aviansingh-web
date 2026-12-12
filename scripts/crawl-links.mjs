// Broken-link crawl: starts at / on BASE_URL (default: starts `next start` on 3400), follows every internal link and
// checks every internal href, src and download target. External links are listed; Westridge links are checked too
// (CHECK_EXTERNAL=1 checks all external links). Exits 1 on any broken internal link.
import { spawn } from 'node:child_process';
let base = process.env.BASE_URL;
let server;
if (!base) {
  base = 'http://localhost:3400';
  server = spawn('npx', ['next', 'start', '-p', '3400'], { stdio: 'ignore', detached: true });
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(base)).ok) break; } catch { /* waiting */ }
    await new Promise((r) => setTimeout(r, 500));
  }
}
const seen = new Map();
const external = new Set();
const queue = ['/'];
const pages = new Set();
const norm = (u) => { const x = new URL(u, base); x.hash = ''; return x.pathname + x.search; };
while (queue.length) {
  const p = queue.shift();
  if (pages.has(p)) continue;
  pages.add(p);
  const res = await fetch(base + p, { redirect: 'manual' });
  seen.set(p, res.status);
  if (!(res.headers.get('content-type') ?? '').includes('text/html')) continue;
  const html = await res.text();
  for (const m of html.matchAll(/(?:href|src)="([^"#][^"]*)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (raw.startsWith('mailto:') || raw.startsWith('data:')) continue;
    if (/^https?:/.test(raw)) {
      if (!raw.startsWith(base)) { external.add(raw); continue; }
    }
    const n = norm(raw);
    if (n.startsWith('/_next/') || n.startsWith('/api/')) { if (!seen.has(n) && n.startsWith('/_next/static')) { const r = await fetch(base + n); seen.set(n, r.status); } continue; }
    if (!pages.has(n) && !queue.includes(n)) queue.push(n);
  }
}
const broken = [...seen].filter(([, s]) => s >= 400 && s !== 405);
const checkAll = process.env.CHECK_EXTERNAL === '1';
const extBroken = [];
for (const u of external) {
  if (!checkAll && !/westridge/.test(u)) continue;
  try {
    const r = await fetch(u, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000) });
    if (r.status >= 400) extBroken.push([u, r.status]);
  } catch (e) { extBroken.push([u, String(e.message ?? e)]); }
}
if (server) { try { process.kill(-server.pid, 'SIGTERM'); } catch { server.kill(); } }
console.log(`Crawled ${pages.size} internal URLs; ${broken.length} broken. External links: ${external.size} (${[...external].filter((u) => /westridge/.test(u)).length} to Westridge).`);
for (const [u, s] of broken) console.log('  BROKEN', s, u);
for (const [u, s] of extBroken) console.log('  EXTERNAL', s, u);
if (broken.length) process.exit(1);
