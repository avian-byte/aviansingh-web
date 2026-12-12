import { describe, expect, it } from 'vitest';
import { createStubEmail, stubContacts } from '@/lib/adapters/email';
import { confirmSubscription, requestSubscription, segmentsFrom, unsubscribe } from '@/lib/forms/newsletter';
import { createRateLimiter } from '@/lib/newsletter/rate-limit';
import { verifyToken } from '@/lib/newsletter/token';
import { emailFooter } from '@/lib/adapters/email/footer';
import type { CrmAdapter, Lead } from '@/lib/adapters/crm';

const SECRET = 'test-secret-that-is-long-enough-1234567890';
const limiters = () => ({ ip: createRateLimiter({ limit: 50, windowMs: 1000 }), email: createRateLimiter({ limit: 50, windowMs: 1000 }) });

function form(o: Record<string, string | string[]>) {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) for (const x of [v].flat()) f.append(k, x);
  return f;
}

describe('The Close: CASL double opt-in', () => {
  it('requires the consent box', async () => {
    const r = await requestSubscription(form({ email: 'a@b.co' }), { origin: 'http://x' }, { email: createStubEmail({ log: false }), secret: SECRET, limiters: limiters(), crm: undefined });
    expect(r.ok).toBe(false);
  });
  it('keeps only known segments', () => {
    expect(segmentsFrom(form({ segment: ['deals', 'hacking', 'systems', 'deals'] }))).toBe('deals,systems');
  });
  it('sends one confirmation with the segments in the signed token, adds nobody until confirmed, then records consent', async () => {
    const email = createStubEmail({ log: false });
    const sent: { to: string; text: string; headers?: Record<string, string> }[] = [];
    const wrapped = { ...email, send: async (m: Parameters<typeof email.send>[0]) => { sent.push(m); return email.send(m); } };
    const leads: Lead[] = [];
    const crm: CrmAdapter = { async submitLead(l) { leads.push(l); return { ok: true, mode: 'fixture', id: 'x' }; } };
    const r = await requestSubscription(form({ email: 'Reader@Example.com', consent: 'yes', segment: ['systems', 'performance'], formPath: '/newsletter' }), { origin: 'http://x', ip: '1.2.3.4' }, { email: wrapped, secret: SECRET, limiters: limiters(), crm });
    expect(r.ok).toBe(true);
    expect(sent).toHaveLength(1);
    expect(sent[0]!.headers!['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
    expect(sent[0]!.text).toContain('First Canadian Place');
    expect(stubContacts.get('reader@example.com')).toBeUndefined();
    expect(leads[0]!.routing).toMatchObject({ source: 'as-newsletter', segments: 'systems,performance' });
    const token = decodeURIComponent(sent[0]!.text.match(/token=([^\s&]+)/)![1]!);
    expect(verifyToken(token, SECRET)?.segments).toBe('systems,performance');
    const c = await confirmSubscription(token, { origin: 'http://x', ip: '1.2.3.4' }, { email: wrapped, secret: SECRET, crm });
    expect(c).toMatchObject({ status: 'confirmed' });
    expect(stubContacts.get('reader@example.com')).toMatchObject({ unsubscribed: false });
    expect(leads[1]!.consent.marketing).toBe(true);
    const again = await confirmSubscription(token, { origin: 'http://x' }, { email: wrapped, secret: SECRET, crm });
    expect(again.status).toBe('already-confirmed');
    const u = await unsubscribe({ email: 'reader@example.com', ip: '1.2.3.4' }, { email: wrapped, secret: SECRET, limiter: createRateLimiter({ limit: 5, windowMs: 1000 }) });
    expect(u.status).toBe('unsubscribed');
  });
  it('refuses a weak secret when email is live', async () => {
    const live = { ...createStubEmail({ log: false }), mode: 'live' as const };
    await expect(requestSubscription(form({ email: 'a@b.co', consent: 'yes' }), { origin: 'http://x' }, { email: live, secret: 'change-me', limiters: limiters() })).rejects.toThrow();
  });
  it('the CASL footer identifies the sender with a web contact and the unsubscribe link', () => {
    const f = emailFooter({ unsubscribeUrl: 'https://x/u', reason: 'why' });
    expect(f.text).toContain('Avian Singh');
    expect(f.text).toContain('100 King Street West, Suite 5600');
    expect(f.text).toContain('/contact');
    expect(f.text).toContain('Unsubscribe: https://x/u');
  });
});
