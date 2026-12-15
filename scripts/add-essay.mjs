// Add an essay to content/essays.json: `npm run essays:add -- path/to/essay.json`
// Checks the fields the site needs, a unique slug, a known pillar, a 3-7 step framework, https sources and no bracketed
// placeholder, then writes it in date order. The full zod schema runs again at build (src/lib/content.ts).
import { readFileSync, writeFileSync } from 'node:fs';
const file = process.argv[2];
if (!file) { console.error('Usage: npm run essays:add -- path/to/essay.json'); process.exit(2); }
const essay = JSON.parse(readFileSync(file, 'utf8'));
const path = new URL('../content/essays.json', import.meta.url);
const all = JSON.parse(readFileSync(path, 'utf8'));
const errors = [];
const PILLARS = ['deals', 'systems', 'performance', 'media', 'life'];
for (const k of ['slug', 'title', 'dek', 'pillar', 'tags', 'date', 'body', 'framework']) if (essay[k] === undefined) errors.push(`missing ${k}`);
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(essay.slug ?? '')) errors.push('slug must be kebab-case');
if (all.some((e) => e.slug === essay.slug)) errors.push(`slug ${essay.slug} already exists`);
if (!PILLARS.includes(essay.pillar)) errors.push(`pillar must be one of ${PILLARS.join(', ')}`);
if (!/^\d{4}-\d{2}-\d{2}$/.test(essay.date ?? '')) errors.push('date must be YYYY-MM-DD');
if ((essay.title ?? '').length > 90) errors.push('title over 90 characters (set seoTitle <= 60 for search)');
if (!Array.isArray(essay.body) || essay.body.length < 5) errors.push('body needs at least 5 blocks');
const steps = essay.framework?.steps ?? [];
if (steps.length < 3 || steps.length > 7) errors.push('framework needs 3-7 steps');
for (const s of essay.sources ?? []) if (!/^https:\/\//.test(s.url)) errors.push(`source not https: ${s.url}`);
const text = JSON.stringify(essay).replace(/\[[^\]]*\]\(/g, '(');
const ph = text.match(/\[(?:\p{Lu}\p{Ll}+|\p{Lu}(?=[\s\]])|TBD|TBC|TK|XX+)[^\]\n]{0,80}\]/u);
if (ph) errors.push(`placeholder text: ${ph[0]}`);
if (/Managing Partner/i.test(text)) errors.push('title must be "Founder & CEO", never "Managing Partner"');
if (/F45|Project Studio|elevator|escalator/i.test(text)) errors.push('guardrail: live mandate or employer industry mentioned');
if (/HUCON|Billion|Tricity|Plaza REIT|Crosslinx|Eglinton|Ashbridges|CBRE|Brookfield/.test(text)) errors.push('names a former employer, client, project or counterparty (describe it generically)');
if (/CA\$40|40 million|retail plaza|public REIT/i.test(text)) errors.push('Option A: the CA$40M acquisition (a real estate trade) is never cited on this site');
if (/list (your|a) property|listing alert|sell your (property|building)|REALTOR/i.test(text)) errors.push('Option A: no promotion of real estate trading on this site');
if (errors.length) { console.error(`Not added:\n  ${errors.join('\n  ')}`); process.exit(1); }
all.push({ perspective: true, featured: false, sources: [], published: true, ...essay });
all.sort((a, b) => b.date.localeCompare(a.date));
writeFileSync(path, JSON.stringify(all, null, 1) + '\n');
console.log(`Added ${essay.slug}. Run npm test and npm run build:production before pushing.`);
