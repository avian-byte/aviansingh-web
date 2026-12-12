import { getEssay, getEssays } from '@/lib/content';
import { pillar } from '@/lib/pillars';
import { OG_SIZE, ogImage } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Essay by Avian Singh';
export function generateStaticParams() {
  return getEssays().map((e) => ({ slug: e.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const e = getEssay((await params).slug)!;
  return ogImage({ label: `Essay · ${pillar(e.pillar)?.name ?? ''}`, title: e.title });
}
