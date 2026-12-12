import { getPlaybook, getPlaybooks } from '@/lib/content';
import { OG_SIZE, ogImage } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Free playbook by Avian Singh';
export function generateStaticParams() {
  return getPlaybooks().map((p) => ({ slug: p.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPlaybook((await params).slug)!;
  return ogImage({ label: 'Free playbook', title: p.title, footer: p.subtitle.slice(0, 70) });
}
