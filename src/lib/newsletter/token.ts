import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Signed newsletter tokens (HMAC-SHA256 with NEWSLETTER_TOKEN_SECRET). No database is needed: the token carries what
 * the confirmation step must record.
 *
 * - Confirmation tokens (CASL double opt-in) expire after 72 hours and carry the email, the request time, the page the
 *   form was on, a hash of the requester's IP address and the version of the consent text that was shown.
 * - Unsubscribe tokens never expire: CASL requires the unsubscribe mechanism to keep working for at least 60 days
 *   after a message is sent, and there is no harm in it working for longer.
 *
 * The two kinds are distinguished inside the signed payload, so one can never be used as the other.
 */
export const CONFIRM_TOKEN_TTL_MS = 1000 * 60 * 60 * 72;

export interface ConfirmClaims {
  email: string;
  issuedAt: number;
  /** Page the signup form was on (absolute URL), when known. */
  formUrl?: string;
  /** Salted hash of the IP address that submitted the form, when known. */
  ipHash?: string;
  /** Key of the consent text shown (CONSENT_VERSIONS in src/lib/consent.ts). */
  consentVersion?: string;
  /** Pillar segments chosen on the form (comma-separated slugs). */
  segments?: string;
}

const b64 = (o: unknown) => Buffer.from(JSON.stringify(o)).toString('base64url');
const sign = (payload: string, secret: string) => createHmac('sha256', secret).update(payload).digest('base64url');

function open(token: string, secret: string): Record<string, unknown> | null {
  if (typeof token !== 'string') return null;
  const [payload, sig, extra] = token.split('.');
  if (!payload || !sig || extra !== undefined) return null;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(payload, secret));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const o = JSON.parse(Buffer.from(payload, 'base64url').toString()) as unknown;
    return o && typeof o === 'object' && !Array.isArray(o) ? (o as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Confirmation token for the double opt-in link. */
export function signToken(email: string, issuedAt: number, secret: string, extra: Omit<ConfirmClaims, 'email' | 'issuedAt'> = {}): string {
  const payload = b64({ p: 'c', e: email.trim().toLowerCase(), t: issuedAt, f: extra.formUrl, i: extra.ipHash, v: extra.consentVersion, s: extra.segments || undefined });
  return `${payload}.${sign(payload, secret)}`;
}

export function verifyToken(token: string, secret: string, now = Date.now()): ConfirmClaims | null {
  const o = open(token, secret);
  if (!o || o.p !== 'c') return null;
  const { e, t, f, i, v, s } = o;
  if (typeof e !== 'string' || typeof t !== 'number' || now - t > CONFIRM_TOKEN_TTL_MS || t > now + 60_000) return null;
  const claims: ConfirmClaims = { email: e, issuedAt: t };
  if (typeof f === 'string') claims.formUrl = f;
  if (typeof i === 'string') claims.ipHash = i;
  if (typeof v === 'string') claims.consentVersion = v;
  if (typeof s === 'string' && s) claims.segments = s;
  return claims;
}

/** Unsubscribe token: identifies the address only, never expires. */
export function signUnsubscribeToken(email: string, secret: string): string {
  const payload = b64({ p: 'u', e: email.trim().toLowerCase() });
  return `${payload}.${sign(payload, secret)}`;
}

export function verifyUnsubscribeToken(token: string, secret: string): { email: string } | null {
  const o = open(token, secret);
  if (!o || o.p !== 'u' || typeof o.e !== 'string') return null;
  return { email: o.e };
}

/**
 * Salted, truncated hash of an IP address for the consent record. The raw address is never stored: the hash proves
 * that a later dispute concerns the same address without keeping the address itself.
 */
export function hashIp(ip: string | null | undefined, secret: string): string | undefined {
  const v = (ip ?? '').split(',')[0]?.trim();
  if (!v) return undefined;
  return createHash('sha256').update(`ip:${secret}:${v}`).digest('hex').slice(0, 32);
}
