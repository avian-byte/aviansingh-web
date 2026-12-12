import { NextResponse } from 'next/server';
import { confirmSubscription } from '@/lib/forms/newsletter';
import { clientIp } from '@/lib/newsletter/request';

export const dynamic = 'force-dynamic';

/** The link in the confirmation email. Adds the contact with its consent record, then shows the outcome page. */
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get('token') ?? '';
  const out = await confirmSubscription(token, { origin: new URL(req.url).origin, ip: clientIp(req.headers) });
  const res = NextResponse.redirect(new URL(`/newsletter/confirmed?status=${out.status}`, req.url), 303);
  res.headers.set('Cache-Control', 'no-store');
  res.headers.set('Referrer-Policy', 'no-referrer');
  return res;
}
