import { NextResponse } from 'next/server';
import { requestSubscription } from '@/lib/forms/newsletter';
import { clientIp } from '@/lib/newsletter/request';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const fd = await req.formData().catch(() => null);
  if (!fd) return NextResponse.json({ ok: false, error: 'Invalid submission' }, { status: 400 });
  const out = await requestSubscription(fd, { origin: new URL(req.url).origin, ip: clientIp(req.headers), referer: req.headers.get('referer'), cookieHeader: req.headers.get('cookie') });
  const headers: Record<string, string> = !out.ok && out.retryAfterSeconds ? { 'Retry-After': String(out.retryAfterSeconds) } : {};
  if ((req.headers.get('accept') ?? '').includes('application/json')) {
    return NextResponse.json(out.ok ? { ok: true } : { ok: false, error: out.error }, { status: out.ok ? 200 : out.status, headers });
  }
  const to = out.ok ? '/thanks?form=newsletter' : `/thanks?form=error&reason=${encodeURIComponent(out.error)}`;
  return NextResponse.redirect(new URL(to, req.url), { status: 303, headers });
}
