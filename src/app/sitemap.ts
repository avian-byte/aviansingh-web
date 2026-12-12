import type { MetadataRoute } from 'next';
import { getEssays, getPlaybooks, getTagHubs } from '@/lib/content';
import { PILLARS } from '@/lib/pillars';
import { SITE } from '@/lib/site';

const STATIC = ['/', '/start-here', '/about', '/track-record', '/writing', '/playbooks', '/newsletter', '/media', '/speaking', '/coaching', '/life', '/work-with-avian', '/contact', '/now', '/privacy', '/terms', '/accessibility'];

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE.url}${p === '/' ? '' : p}`;
  const latest = getEssays()[0]?.date ?? '2026-12-12';
  return [
    ...STATIC.map((p) => ({ url: u(p), lastModified: latest, changeFrequency: (p === '/' || p === '/writing' ? 'weekly' : 'monthly') as 'weekly' | 'monthly', priority: p === '/' ? 1 : 0.7 })),
    ...PILLARS.map((p) => ({ url: u(`/topics/${p.slug}`), lastModified: latest, changeFrequency: 'weekly' as const, priority: 0.6 })),
    ...getTagHubs().map((h) => ({ url: u(`/topics/tag/${h.tag}`), lastModified: latest, changeFrequency: 'weekly' as const, priority: 0.4 })),
    ...getEssays().map((e) => ({ url: u(`/writing/${e.slug}`), lastModified: e.date, changeFrequency: 'yearly' as const, priority: 0.8 })),
    ...getPlaybooks().map((p) => ({ url: u(`/playbooks/${p.slug}`), lastModified: p.updated, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ];
}
