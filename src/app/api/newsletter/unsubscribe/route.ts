import { NextResponse } from 'next/server';
import { unsubscribe } from '@/lib/forms/newsletter';
import { clientIp } from '@/lib/newsletter/request';

export const dynamic = 'force-dynamic';

/**
 * One-click unsubscribe (RFC 8058). Mail clients POST "List-Unsubscribe=One-Click" to the URL in the
 * List-Unsubscribe header and expect 200 with an empty body. The unsubscribe page posts a form here too (token or
 * typed address) and is redirected to its result.
 */
export async function POST(req: Request) {
  const url = new URL(req.url);
  const fd = await req.formData().catch(() => null);
  const field = (k: string) => (fd && typeof fd.get(k) === 'string' ? String(fd.get(k)) : null);
  const token = url.searchParams.get('token') ?? field('token');
  const oneClick = field('List-Unsubscribe') === 'One-Click';
  const out = await unsubscribe({ token, email: token ? null : field('email'), ip: clientIp(req.headers) });
  if (oneClick) return new NextResponse(null, { status: out.status === 'unsubscribed' ? 200 : out.status === 'invalid' ? 400 : 503 });
  return NextResponse.redirect(new URL(`/newsletter/unsubscribe?status=${out.status}`, req.url), 303);
}

/** A GET never unsubscribes (link scanners prefetch URLs): it shows the page with its button. */
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get('token');
  return NextResponse.redirect(new URL(`/newsletter/unsubscribe${token ? `?token=${encodeURIComponent(token)}` : ''}`, req.url), 303);
}
