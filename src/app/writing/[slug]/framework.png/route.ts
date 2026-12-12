import { getEssay, getEssays } from '@/lib/content';
import { frameworkImage } from '@/lib/og';
import { SITE } from '@/lib/site';

/** The essay's framework as a shareable 1080 × 1350 PNG, generated at build. */
export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return getEssays().map((e) => ({ slug: e.slug }));
}
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const e = getEssay((await params).slug);
  if (!e) return new Response('Not found', { status: 404 });
  const host = SITE.url.replace(/^https?:\/\//, '');
  const img = await frameworkImage({ title: e.framework.title, steps: e.framework.steps, source: `${host}/writing/${e.slug}`.slice(0, 60) });
  return new Response(img.body, { headers: { 'Content-Type': 'image/png', 'Content-Disposition': `inline; filename="avian-singh-${e.slug}-framework.png"`, 'Cache-Control': 'public, max-age=86400' } });
}
