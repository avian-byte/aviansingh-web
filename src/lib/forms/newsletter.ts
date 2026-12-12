import 'server-only';
import { z } from 'zod';
import { emailAdapter, type ConsentRecord, type EmailAdapter } from '@/lib/adapters/email';
import { crmAdapter, type CrmAdapter } from '@/lib/adapters/crm';
import { CONSENT_MARKETING, CONSENT_MARKETING_VERSION, CONSENT_VERSIONS } from '@/lib/consent';
import { env } from '@/lib/env';
import { SITE } from '@/lib/site';
import { pillarSlugs } from '@/lib/pillars';
import { hashIp, signToken, signUnsubscribeToken, verifyToken, verifyUnsubscribeToken } from '@/lib/newsletter/token';
import { signupLimiterByEmail, signupLimiterByIp, unsubscribeLimiterByIp, type RateLimiter } from '@/lib/newsletter/rate-limit';
import { buildRouting, routeLead } from '@/lib/leads/routing';
import { confirmSubscriptionEmail, welcomeEmail, type LinkItem } from '@/lib/newsletter/templates';

/**
 * CASL double opt-in for The Close (same flow as the Westridge Letter, separate list and consent):
 *   1. requestSubscription: consent box, honeypot, rate limits; one confirmation email; nobody is added yet.
 *   2. confirmSubscription: the signed link adds the contact with the consent record and chosen segments.
 *   3. unsubscribe: one click from the link or the List-Unsubscribe header.
 */
export interface NewsletterDeps {
  email: EmailAdapter;
  secret: string;
  crm?: CrmAdapter;
  notify?: EmailAdapter | null;
  limiters?: { ip: RateLimiter; email: RateLimiter };
  start?: () => LinkItem[];
}
export interface RequestContext {
  origin: string;
  ip?: string | null;
  referer?: string | null;
  cookieHeader?: string | null;
}

const WEAK_SECRETS = new Set(['', 'change-me', 'dev-only-secret']);
export function assertSecret(secret: string, mode: EmailAdapter['mode']) {
  if (mode === 'live' && (WEAK_SECRETS.has(secret) || secret.length < 32)) {
    throw new Error('NEWSLETTER_TOKEN_SECRET must be set to a random value of at least 32 characters before email goes live.');
  }
}

const defaults = (): NewsletterDeps => ({ email: emailAdapter(), secret: env.newsletterSecret, crm: crmAdapter(), notify: emailAdapter(), limiters: { ip: signupLimiterByIp, email: signupLimiterByEmail } });

export function linkOrigin(ctx: Pick<RequestContext, 'origin'>, mode: EmailAdapter['mode']) {
  return (mode === 'live' ? SITE.url : ctx.origin).replace(/\/$/, '');
}

export function unsubscribeLinks(email: string, secret: string, origin: string) {
  const token = encodeURIComponent(signUnsubscribeToken(email, secret));
  return { page: `${origin}/newsletter/unsubscribe?token=${token}`, oneClick: `${origin}/api/newsletter/unsubscribe?token=${token}` };
}

export function unsubscribeHeaders(oneClickUrl: string): Record<string, string> {
  return { 'List-Unsubscribe': `<${oneClickUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' };
}

export function resolveFormUrl(origin: string, formPath: unknown, referer?: string | null): string {
  if (typeof formPath === 'string' && /^\/[A-Za-z0-9\-._~/?=&%]{0,200}$/.test(formPath) && !formPath.startsWith('//')) return `${origin}${formPath}`;
  try {
    if (referer && new URL(referer).origin === origin) return `${origin}${new URL(referer).pathname}`;
  } catch {
    /* ignore */
  }
  return `${origin}/`;
}

/** Pillar segments ticked on the form, validated against the pillar list, comma-separated (or '' for none). */
export function segmentsFrom(fd: FormData): string {
  const allowed = new Set<string>(pillarSlugs);
  return [...new Set(fd.getAll('segment').map(String).filter((s) => allowed.has(s)))].join(',');
}

export type RequestOutcome = { ok: true } | { ok: false; status: number; error: string; retryAfterSeconds?: number };

export async function requestSubscription(fd: FormData, ctx: RequestContext, depsIn?: Partial<NewsletterDeps>, opts: { skipCrm?: boolean } = {}): Promise<RequestOutcome> {
  const deps = { ...defaults(), ...depsIn };
  if (typeof fd.get('website') === 'string' && String(fd.get('website')).trim()) return { ok: true };
  if (fd.get('consent') !== 'yes') return { ok: false, status: 400, error: 'Please tick the consent box to subscribe.' };
  const parsed = z.string().trim().toLowerCase().email().max(200).safeParse(fd.get('email'));
  if (!parsed.success) return { ok: false, status: 400, error: 'Please enter a valid email address.' };
  const email = parsed.data;
  const segments = segmentsFrom(fd);
  assertSecret(deps.secret, deps.email.mode);
  const ipHash = hashIp(ctx.ip, deps.secret);
  if (deps.limiters) {
    const byIp = deps.limiters.ip.hit(ipHash ?? 'unknown');
    const byEmail = deps.limiters.email.hit(email);
    if (!byIp.ok || !byEmail.ok) return { ok: false, status: 429, error: 'Too many requests. Please try again in a few minutes.', retryAfterSeconds: Math.max(byIp.retryAfterSeconds, byEmail.retryAfterSeconds) };
  }
  const origin = linkOrigin(ctx, deps.email.mode);
  const now = Date.now();
  const formUrl = resolveFormUrl(origin, fd.get('formPath'), ctx.referer);
  const token = signToken(email, now, deps.secret, { formUrl, ipHash, consentVersion: CONSENT_MARKETING_VERSION, segments });
  const confirmUrl = `${origin}/api/newsletter/confirm?token=${encodeURIComponent(token)}`;
  const unsub = unsubscribeLinks(email, deps.secret, origin);
  const msg = confirmSubscriptionEmail({ email, confirmUrl, unsubscribeUrl: unsub.page, consentText: CONSENT_MARKETING, formUrl });
  let sent = true;
  try {
    await deps.email.send({ to: email, ...msg, headers: unsubscribeHeaders(unsub.oneClick), tags: [{ name: 'category', value: 'confirm_subscription' }], idempotencyKey: `confirm-${email}-${Math.floor(now / 60_000)}` });
  } catch (err) {
    console.error(`[newsletter] confirmation email failed: ${err instanceof Error ? err.message : 'unknown error'}`);
    sent = false;
  }
  if (deps.crm && !opts.skipCrm) {
    const at = new Date(now).toISOString();
    try {
      await routeLead(
        {
          kind: 'newsletter',
          name: email.split('@')[0] || email,
          email,
          details: { status: sent ? 'confirmation email sent' : 'confirmation email failed: not subscribed', formUrl },
          consent: { general: true, marketing: false, text: CONSENT_MARKETING, at },
          routing: buildRouting({ kind: 'newsletter', consentBasis: 'The Close: express consent requested, pending double opt-in confirmation', segments, ctx: { page: new URL(formUrl).pathname, referer: ctx.referer, cookieHeader: ctx.cookieHeader }, now: new Date(now) }),
        },
        { crm: deps.crm, notify: null },
      );
    } catch (err) {
      console.error(`[newsletter] CRM routing failed: ${err instanceof Error ? err.message : 'unknown error'}`);
    }
  }
  if (!sent) return { ok: false, status: 502, error: 'We could not send the confirmation email. Please try again later.' };
  return { ok: true };
}

export type ConfirmOutcome = { status: 'confirmed' | 'already-confirmed'; email: string } | { status: 'invalid' } | { status: 'error' };

export async function confirmSubscription(token: string, ctx: Omit<RequestContext, 'referer'>, depsIn?: Partial<NewsletterDeps>): Promise<ConfirmOutcome> {
  const deps = { ...defaults(), ...depsIn };
  const v = verifyToken(token, deps.secret);
  if (!v) return { status: 'invalid' };
  assertSecret(deps.secret, deps.email.mode);
  const origin = linkOrigin(ctx, deps.email.mode);
  const confirmedAt = new Date().toISOString();
  const record: ConsentRecord = {
    email: v.email,
    confirmedAt,
    requestedAt: new Date(v.issuedAt).toISOString(),
    ipHash: hashIp(ctx.ip, deps.secret),
    requestIpHash: v.ipHash,
    formUrl: v.formUrl ?? `${origin}/`,
    consentText: (v.consentVersion && CONSENT_VERSIONS[v.consentVersion]) || CONSENT_MARKETING,
    method: 'double opt-in',
    segments: v.segments,
  };
  let added: { status: 'added' | 'already-confirmed' };
  try {
    added = await deps.email.addSubscriber(record);
  } catch (err) {
    console.error(`[newsletter] could not add the subscriber: ${err instanceof Error ? err.message : 'unknown error'}`);
    return { status: 'error' };
  }
  if (added.status === 'already-confirmed') return { status: 'already-confirmed', email: v.email };
  if (deps.crm) {
    let page = 'unknown';
    try {
      page = new URL(record.formUrl).pathname;
    } catch {
      /* keep unknown */
    }
    await deps.crm.submitLead({
      kind: 'newsletter',
      name: v.email.split('@')[0] || v.email,
      email: v.email,
      details: { requestedAt: record.requestedAt, confirmedAt, method: record.method, formUrl: record.formUrl, ...(record.ipHash ? { ipHash: record.ipHash } : {}) },
      consent: { general: true, marketing: true, text: record.consentText, at: confirmedAt },
      routing: buildRouting({ kind: 'newsletter', consentBasis: 'The Close: express consent, confirmed by double opt-in', segments: v.segments, ctx: { page }, now: new Date(confirmedAt) }),
    });
  }
  try {
    const unsub = unsubscribeLinks(v.email, deps.secret, origin);
    const start = (deps.start ?? defaultStart)().map((s) => ({ ...s, url: s.url.startsWith('http') ? s.url : `${origin}${s.url}` }));
    const msg = welcomeEmail({ email: v.email, unsubscribeUrl: unsub.page, start });
    await deps.email.send({ to: v.email, ...msg, headers: unsubscribeHeaders(unsub.oneClick), tags: [{ name: 'category', value: 'welcome' }], idempotencyKey: `welcome-${v.email}-${v.issuedAt}` });
  } catch (err) {
    console.error(`[newsletter] welcome email failed: ${err instanceof Error ? err.message : 'unknown error'}`);
  }
  return { status: 'confirmed', email: v.email };
}

function defaultStart(): LinkItem[] {
  return [
    { title: 'Start here', url: '/start-here', dek: 'Who I am, what I write about, and the five pieces to read first.' },
    { title: 'Building a Sales Team From Zero', url: '/playbooks/building-a-sales-team-from-zero', dek: 'The free playbook: the first ten seats, in order.' },
    { title: 'Pipeline is not revenue', url: '/writing/pipeline-is-not-revenue', dek: 'Why a big pipeline can hide a weak quarter, and the four stage rules that fix it.' },
  ];
}

export type UnsubscribeOutcome = { status: 'unsubscribed'; email: string } | { status: 'invalid' } | { status: 'error' } | { status: 'rate-limited' };

export async function unsubscribe(input: { token?: string | null; email?: string | null; ip?: string | null }, depsIn?: Partial<Pick<NewsletterDeps, 'email' | 'secret'>> & { limiter?: RateLimiter }): Promise<UnsubscribeOutcome> {
  const deps = { email: emailAdapter(), secret: env.newsletterSecret, limiter: unsubscribeLimiterByIp, ...depsIn };
  let email: string | null = null;
  if (input.token) email = verifyUnsubscribeToken(input.token, deps.secret)?.email ?? null;
  else if (input.email) {
    if (!deps.limiter.hit(hashIp(input.ip, deps.secret) ?? 'unknown').ok) return { status: 'rate-limited' };
    const p = z.string().trim().toLowerCase().email().max(200).safeParse(input.email);
    email = p.success ? p.data : null;
  }
  if (!email) return { status: 'invalid' };
  try {
    await deps.email.unsubscribe(email);
  } catch (err) {
    console.error(`[newsletter] unsubscribe failed: ${err instanceof Error ? err.message : 'unknown error'}`);
    return { status: 'error' };
  }
  return { status: 'unsubscribed', email };
}
