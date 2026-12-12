import { getPlaybook, getPlaybooks } from '@/lib/content';
import { buildPlaybookPdf } from '@/lib/playbook-pdf';

/** The playbook PDF, generated once at build. Ungated (the page itself is free to read); the form also emails it. */
export const dynamic = 'force-static';
export const dynamicParams = false;
export function generateStaticParams() {
  return getPlaybooks().map((p) => ({ slug: p.slug }));
}
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const pb = getPlaybook((await params).slug);
  if (!pb) return new Response('Not found', { status: 404 });
  const pdf = await buildPlaybookPdf(pb);
  return new Response(Buffer.from(pdf), { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `inline; filename="avian-singh-${pb.slug}.pdf"` } });
}
