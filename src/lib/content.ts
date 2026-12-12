import { z } from 'zod';
import essaysJson from '@content/essays.json';
import playbooksJson from '@content/playbooks.json';
import mediaJson from '@content/media.json';
import proofJson from '@content/proof.json';
import { pillarSlugs } from './pillars';
import { placeholdersIn } from './placeholders';

/**
 * The CMS: zod schemas over content/*.json, validated when the site builds. A record that fails the schema, or holds
 * a bracketed placeholder, fails the build. Testimonials, press, talks and media items render only when real records
 * exist; each needs a source URL or a written-consent record.
 */
const iso = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const https = z.string().url().refine((u) => u.startsWith('https://'), 'must be https');

export const blockSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('p'), text: z.string().min(1) }),
  z.object({ type: z.literal('h2'), text: z.string().min(1) }),
  z.object({ type: z.literal('h3'), text: z.string().min(1) }),
  z.object({ type: z.literal('ul'), items: z.array(z.string().min(1)).min(1) }),
  z.object({ type: z.literal('ol'), items: z.array(z.string().min(1)).min(1) }),
  z.object({ type: z.literal('quote'), text: z.string().min(1) }),
  /** "The rule:" one-liner, rendered as a pull line and shareable. */
  z.object({ type: z.literal('rule'), text: z.string().min(1) }),
  z.object({ type: z.literal('note'), text: z.string().min(1) }),
]);
export type Block = z.infer<typeof blockSchema>;

export const sourceSchema = z.object({ title: z.string().min(1), publisher: z.string().min(1), url: https, date: iso.nullable().default(null) });

export const frameworkSchema = z.object({
  title: z.string().min(1).max(70),
  steps: z.array(z.object({ title: z.string().min(1).max(60), text: z.string().min(1).max(160) })).min(3).max(7),
});

export const essaySchema = z.object({
  slug,
  title: z.string().min(1).max(90),
  /** Short title for search results (<= 60 characters). */
  seoTitle: z.string().max(60).optional(),
  dek: z.string().min(1).max(220),
  pillar: z.enum(pillarSlugs),
  /** Series within a pillar, e.g. "Building Westridge in public". */
  series: z.string().optional(),
  tags: z.array(slug).min(1).max(5),
  date: iso,
  /** True when the piece is mainly Avian's perspective: the page labels it so. */
  perspective: z.boolean().default(true),
  featured: z.boolean().default(false),
  body: z.array(blockSchema).min(5),
  framework: frameworkSchema,
  sources: z.array(sourceSchema).default([]),
  /** Where the reader goes next: a playbook slug, or a route. */
  next: z.object({ label: z.string(), href: z.string() }).optional(),
  published: z.boolean().default(true),
});
export type Essay = z.infer<typeof essaySchema> & { readingMinutes: number; words: number };

export const playbookSchema = z.object({
  slug,
  title: z.string().min(1).max(60),
  subtitle: z.string().min(1).max(120),
  pillar: z.enum(pillarSlugs),
  audience: z.string().min(1),
  promise: z.string().min(1).max(200),
  /** What is inside, as 3-6 bullets for the landing card. */
  inside: z.array(z.string().min(1)).min(3).max(6),
  sections: z.array(z.object({ heading: z.string().min(1), body: z.array(blockSchema).min(1) })).min(4),
  disclaimer: z.string().optional(),
  updated: iso,
  published: z.boolean().default(true),
});
export type Playbook = z.infer<typeof playbookSchema>;

export const mediaItemSchema = z.object({
  kind: z.enum(['video', 'podcast', 'short', 'interview', 'talk', 'press']),
  title: z.string().min(1),
  outlet: z.string().min(1),
  url: https,
  date: iso,
  pillar: z.enum(pillarSlugs),
  summary: z.string().optional(),
});
export type MediaItem = z.infer<typeof mediaItemSchema>;

export const testimonialSchema = z.object({
  quote: z.string().min(1).max(400),
  name: z.string().min(1),
  role: z.string().min(1),
  context: z.enum(['deals', 'systems', 'performance', 'media', 'life']),
  /** Written consent: who gave it and when. Required, or the build fails. */
  consent: z.object({ by: z.string().min(1), date: iso, method: z.string().min(1) }),
});

export const proofSchema = z.object({
  testimonials: z.array(testimonialSchema),
  press: z.array(mediaItemSchema),
  talks: z.array(z.object({ title: z.string(), event: z.string(), city: z.string(), date: iso, url: https.optional(), upcoming: z.boolean().default(false) })),
});

const words = (blocks: Block[]) =>
  blocks.reduce((n, b) => n + ('text' in b ? b.text : b.items.join(' ')).split(/\s+/).filter(Boolean).length, 0);

/** Throws on any bracketed placeholder in a record (markdown links [text](url) are allowed). */
export function guardPlaceholders(label: string, value: unknown) {
  const text = JSON.stringify(value).replace(/\[[^\]]*\]\(/g, '(');
  const found = placeholdersIn(text);
  if (found.length) throw new Error(`${label}: placeholder text ${found.join(', ')}`);
}

function load() {
  const essays = z.array(essaySchema).parse(essaysJson).filter((e) => e.published);
  const seen = new Set<string>();
  for (const e of essays) {
    if (seen.has(e.slug)) throw new Error(`Duplicate essay slug ${e.slug}`);
    seen.add(e.slug);
    guardPlaceholders(`essay ${e.slug}`, e);
  }
  const playbooks = z.array(playbookSchema).parse(playbooksJson).filter((p) => p.published);
  for (const p of playbooks) guardPlaceholders(`playbook ${p.slug}`, p);
  const media = z.array(mediaItemSchema).parse(mediaJson);
  const proof = proofSchema.parse(proofJson);
  return {
    essays: essays
      .map((e) => {
        const w = words(e.body);
        return { ...e, words: w, readingMinutes: Math.max(1, Math.round(w / 230)) };
      })
      .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title)),
    playbooks,
    media,
    proof,
  };
}

let cache: ReturnType<typeof load> | null = null;
const data = () => (cache ??= load());

export const getEssays = (): Essay[] => data().essays;
export const getEssay = (s: string) => data().essays.find((e) => e.slug === s);
export const getPlaybooks = (): Playbook[] => data().playbooks;
export const getPlaybook = (s: string) => data().playbooks.find((p) => p.slug === s);
export const getMedia = () => data().media;
export const getProof = () => data().proof;
export const essaysByPillar = (p: string) => getEssays().filter((e) => e.pillar === p);

/** Tags used by at least two essays get a topic hub page (thinner hubs would be thin content). */
export function getTagHubs(min = 2): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const e of getEssays()) for (const t of e.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()].filter(([, n]) => n >= min).map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export const tagLabel = (t: string) => t.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

/** Related essays: same pillar first, then shared tags. */
export function relatedEssays(e: Essay, n = 3): Essay[] {
  return getEssays()
    .filter((x) => x.slug !== e.slug)
    .map((x) => ({ x, score: (x.pillar === e.pillar ? 2 : 0) + x.tags.filter((t) => e.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || b.x.date.localeCompare(a.x.date))
    .slice(0, n)
    .map((r) => r.x);
}
