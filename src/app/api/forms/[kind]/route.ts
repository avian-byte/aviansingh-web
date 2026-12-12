import { NextResponse } from 'next/server';
import { formKinds, handleForm, type FormKind } from '@/lib/forms/handle';
import { formLimiterByIp } from '@/lib/newsletter/rate-limit';
import { clientIp } from '@/lib/newsletter/request';

export const dynamic = 'force-dynamic';

export async function POST(req: Request, ctx: { params: Promise<{ kind: string }> }) {
  const { kind } = await ctx.params;
  if (!formKinds.includes(kind as FormKind)) return NextResponse.json({ ok: false, error: 'Unknown form' }, { status: 404 });
  const ip = clientIp(req.headers);
  if (ip) {
    const r = formLimiterByIp.hit(ip);
    if (!r.ok) return NextResponse.json({ ok: false, error: 'Too many submissions. Please try again in a few minutes.' }, { status: 429, headers: { 'Retry-After': String(r.retryAfterSeconds) } });
  }
  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid submission' }, { status: 400 });
  }
  const out = await handleForm(kind as FormKind, fd, undefined, { referer: req.headers.get('referer'), cookieHeader: req.headers.get('cookie'), origin: new URL(req.url).origin, ip });
  if ((req.headers.get('accept') ?? '').includes('application/json')) {
    return NextResponse.json(out.ok ? { ok: true, ...(out.redirect ? { redirect: out.redirect } : {}) } : { ok: false, error: out.error }, { status: out.ok ? 200 : out.status });
  }
  const to = out.ok ? (out.redirect ?? `/thanks?form=${kind}`) : `/thanks?form=error&reason=${encodeURIComponent(out.error)}`;
  return NextResponse.redirect(new URL(to, req.url), 303);
}
