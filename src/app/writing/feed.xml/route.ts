import { plain } from '@/components/Inline';
import { getEssays } from '@/lib/content';
import { pillar } from '@/lib/pillars';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';
const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const items = getEssays()
    .map((e) => {
      const url = `${SITE.url}/writing/${e.slug}`;
      return `<item><title>${x(e.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(`${e.date}T12:00:00Z`).toUTCString()}</pubDate><category>${x(pillar(e.pillar)?.name ?? e.pillar)}</category><description>${x(plain(e.dek))}</description></item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Avian Singh: writing</title><link>${SITE.url}/writing</link><atom:link href="${SITE.url}/writing/feed.xml" rel="self" type="application/rss+xml"/><description>${x(SITE.description)}</description><language>en-ca</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
