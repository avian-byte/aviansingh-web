// Production placeholder guard, run by `npm run build:production`.
//
//   node scripts/check-placeholders.mjs source    Before the build: string literals and JSX text in src/ must hold no
//                                                bracketed placeholder such as [Founder name] (content/ records are
//                                                checked by the CMS guard during the build itself).
//   node scripts/check-placeholders.mjs rendered  After the build: the visible text of every prerendered page, feed
//                                                and sitemap in .next/server/app must hold no bracketed text and no
//                                                "Sample" marker.
//
// Exceptions live in SOURCE_ALLOWLIST / RENDERED_ALLOWLIST in src/lib/placeholders.ts, each with its reason.
// Exits 1 on any finding. Node runs the TypeScript module directly (type stripping, Node 22.18+).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import ts from 'typescript';
import { scanRendered, scanSourceFile } from '../src/lib/placeholders.ts';

const root = new URL('..', import.meta.url).pathname;
const rel = (p) => relative(root, p).split(sep).join('/');
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

export function scanSourceTree() {
  return walk(join(root, 'src'))
    .filter((f) => /\.(ts|tsx)$/.test(f) && !f.endsWith('.d.ts'))
    .flatMap((f) => scanSourceFile(ts, rel(f), readFileSync(f, 'utf8')));
}

/**
 * Route handler output is a .body file with a .meta file holding its headers. Binary bodies (the Open Graph PNGs and
 * the playbook PDFs) are skipped: their text comes from content/ and src/, which the CMS guard and the source scan check.
 */
export function isTextOutput(file) {
  if (!file.endsWith('.body')) return true;
  const meta = file.replace(/\.body$/, '.meta');
  if (existsSync(meta)) {
    try {
      const type = JSON.parse(readFileSync(meta, 'utf8'))?.headers?.['content-type'] ?? '';
      if (type) return /^(text\/|application\/(rss\+)?xml|application\/json)/i.test(type);
    } catch {
      /* fall through to the byte check */
    }
  }
  return !readFileSync(file).subarray(0, 4096).includes(0);
}

export function scanBuildOutput(dir = join(root, '.next/server/app')) {
  if (!existsSync(dir)) throw new Error(`No build output at ${rel(dir)}. Run the build first.`);
  return walk(dir)
    .filter((f) => /\.(html|body)$/.test(f) && isTextOutput(f))
    .flatMap((f) => scanRendered(rel(f), readFileSync(f, 'utf8')));
}

const mode = process.argv[2];
if (import.meta.url === `file://${process.argv[1]}`) {
  if (mode !== 'source' && mode !== 'rendered') {
    console.error('Usage: node scripts/check-placeholders.mjs source|rendered');
    process.exit(2);
  }
  const findings = mode === 'source' ? scanSourceTree() : scanBuildOutput();
  if (findings.length) {
    console.error(`Production build refused: ${findings.length} placeholder or sample finding(s) in ${mode === 'source' ? 'src/' : 'the rendered output'}:`);
    for (const f of findings) console.error(`  ${f.file}${f.line ? `:${f.line}` : ''}  ${f.kind}  ${f.text}`);
    process.exit(1);
  }
  console.log(`Placeholder guard (${mode}): clean.`);
}
