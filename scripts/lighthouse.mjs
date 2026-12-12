// Lighthouse (mobile profile, default throttling) on the key pages.
// Starts `next start` on port 3200 unless BASE_URL is set. Fails if any category scores below 95.
// Each page runs LH_RUNS times (default 3) and the run with the median performance score is kept, as Lighthouse CI
// does: single runs on a small, shared machine vary by several points. Every run's scores are printed.
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { spawn } from 'node:child_process';
import { writeFile, mkdir } from 'node:fs/promises';

const MIN = Number(process.env.LH_MIN ?? 95);
const RUNS = Math.max(1, Number(process.env.LH_RUNS ?? 3));
const paths = (process.env.LH_PATHS ?? '/,/writing,/writing/pipeline-is-not-revenue,/speaking,/playbooks/building-a-sales-team-from-zero,/work-with-avian').split(',');
let server;
let base = process.env.BASE_URL;
if (!base) {
  base = 'http://localhost:3200';
  // detached: own process group, so the whole tree (npx -> next-server) can be stopped afterwards.
  server = spawn('npx', ['next', 'start', '-p', '3200'], { stdio: 'ignore', detached: true });
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(base)).ok) break; } catch { /* waiting */ }
    await new Promise((r) => setTimeout(r, 500));
  }
}
await mkdir('lighthouse-reports', { recursive: true });
const chrome = await chromeLauncher.launch({ chromePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome', chromeFlags: ['--headless=new', '--no-sandbox'] });
const rows = [];
let failed = false;
try {
  for (const p of paths) {
    const runs = [];
    for (let i = 0; i < RUNS; i++) {
      const run = await lighthouse(base + p, { port: chrome.port, output: ['json', 'html'], logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] });
      runs.push(run);
    }
    const perf = (x) => x.lhr.categories.performance.score ?? 0;
    const r = [...runs].sort((a, b) => perf(a) - perf(b))[Math.floor(runs.length / 2)];
    const c = r.lhr.categories;
    const s = Object.fromEntries(Object.entries(c).map(([k, v]) => [k, Math.round((v.score ?? 0) * 100)]));
    console.log(p, 'performance by run:', runs.map((x) => Math.round(perf(x) * 100)).join(', '), '-> median', s.performance);
    const name = p === '/' ? 'home' : p.slice(1).replace(/\W+/g, '-');
    await writeFile(`lighthouse-reports/${name}.html`, r.report[1]);
    await writeFile(`lighthouse-reports/${name}.json`, r.report[0]);
    const m = r.lhr.audits;
    rows.push({ page: p, ...s, runs: runs.map((x) => Math.round(perf(x) * 100)).join('/'), LCP: m['largest-contentful-paint'].displayValue, CLS: m['cumulative-layout-shift'].displayValue, TBT: m['total-blocking-time'].displayValue });
    if (Object.values(s).some((v) => v < MIN)) failed = true;
    const fails = Object.values(m).filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode === 'binary').map((a) => a.id);
    if (fails.length) console.log(p, 'failing audits:', fails.join(', '));
  }
} finally {
  await chrome.kill();
  // Kill the process group; killing only npx leaves next-server running and later runs would measure a stale build.
  if (server) { try { process.kill(-server.pid, 'SIGTERM'); } catch { server.kill(); } }
}
console.table(rows);
await writeFile('lighthouse-reports/summary.json', JSON.stringify(rows, null, 2));
if (failed) { console.error(`A category scored below ${MIN}`); process.exit(1); }
