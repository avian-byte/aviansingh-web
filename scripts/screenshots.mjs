// Full-page screenshots of key pages at 1440 and 390 px into docs/screenshots (BASE_URL, default localhost:3300).
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const base = process.env.BASE_URL ?? 'http://localhost:3300';
const pages = (process.env.PAGES ?? '/,/about,/writing,/writing/pipeline-is-not-revenue,/playbooks/building-a-sales-team-from-zero,/speaking,/coaching,/work-with-avian,/newsletter,/media,/start-here,/track-record').split(',');
await mkdir('docs/screenshots', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome' });
for (const [w, h, tag] of [[1440, 900, 'desktop'], [390, 844, 'mobile']]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    const name = p === '/' ? 'home' : p.slice(1).replace(/\W+/g, '-');
    await page.screenshot({ path: `docs/screenshots/${name}-${tag}.png`, fullPage: true });
  }
  await ctx.close();
}
await browser.close();
console.log('screenshots done');
