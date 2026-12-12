/**
 * First-party attribution: the UTM parameters and external referrer of the visit that brought someone to the site,
 * kept in one first-party cookie for 90 days and attached to any form they submit, so a lead in the CRM shows where
 * it came from. Disclosed in the privacy policy (/privacy#cookies).
 *
 * Rules: the first visit sets the cookie. A later visit replaces it only when the stored visit was direct (no UTM
 * and no external referrer) and the new one is not, so the first campaign or referring site is what is kept.
 * Stored: the five utm_* values, the referring site (origin and path only, never its query string), the landing
 * path and the date. No identifier, nothing personal. Pure and client-safe; the browser sets the cookie
 * (components/AttributionCapture.tsx) and the form route handlers read it from the request.
 */
export const ATTRIBUTION_COOKIE = 'wr_attr';
export const ATTRIBUTION_MAX_AGE_DAYS = 90;
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
export type UtmKey = (typeof UTM_KEYS)[number];

export interface Attribution {
  utm: Partial<Record<UtmKey, string>>;
  /** External referring page (origin + path), or null for a direct visit or one from this site. */
  referrer: string | null;
  /** Path of the first page seen. */
  landing: string;
  /** When it was captured (ISO). */
  at: string;
}

const MAX = 120;
/** Printable text only, trimmed and capped, so a crafted URL cannot put markup or control characters into the CRM. */
const clean = (s: string | null | undefined, max = MAX) => (s ?? '').replace(/[^\p{L}\p{N} ._~\-/:+@%]/gu, '').trim().slice(0, max);

export const isDirect = (a: Pick<Attribution, 'utm' | 'referrer'>) => !a.referrer && Object.keys(a.utm).length === 0;

/** The attribution of the current visit: UTM parameters from the query string, and the referrer if it is another site. */
export function visitAttribution(input: { search: string; referrer: string; host: string; pathname: string; now?: Date }): Attribution {
  const p = new URLSearchParams(input.search);
  const utm: Partial<Record<UtmKey, string>> = {};
  for (const k of UTM_KEYS) {
    const v = clean(p.get(k));
    if (v) utm[k] = v;
  }
  let referrer: string | null = null;
  try {
    if (input.referrer) {
      const r = new URL(input.referrer);
      const sameSite = r.host === input.host || r.host.replace(/^www\./, '') === input.host.replace(/^www\./, '');
      if (!sameSite && (r.protocol === 'https:' || r.protocol === 'http:')) referrer = clean(`${r.origin}${r.pathname}`, 200);
    }
  } catch {
    referrer = null;
  }
  return { utm, referrer, landing: clean(input.pathname, 200) || '/', at: (input.now ?? new Date()).toISOString() };
}

/** What to store after this visit: the new attribution, or null to keep the existing cookie as it is. */
export function nextAttribution(existing: Attribution | null, visit: Attribution): Attribution | null {
  if (!existing) return visit;
  if (isDirect(existing) && !isDirect(visit)) return visit;
  return null;
}

export function serializeAttribution(a: Attribution): string {
  return encodeURIComponent(JSON.stringify(a));
}

/** Parse and re-clean a stored value. Anything malformed reads as null. */
export function parseAttribution(raw: string | null | undefined): Attribution | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(decodeURIComponent(raw)) as Partial<Attribution>;
    if (!v || typeof v !== 'object') return null;
    const utm: Partial<Record<UtmKey, string>> = {};
    for (const k of UTM_KEYS) {
      const s = clean(typeof v.utm?.[k] === 'string' ? v.utm[k] : '');
      if (s) utm[k] = s;
    }
    const at = typeof v.at === 'string' && !Number.isNaN(Date.parse(v.at)) ? new Date(v.at).toISOString() : new Date(0).toISOString();
    return { utm, referrer: typeof v.referrer === 'string' && v.referrer ? clean(v.referrer, 200) : null, landing: clean(typeof v.landing === 'string' ? v.landing : '', 200) || '/', at };
  } catch {
    return null;
  }
}

/** One cookie's value from a Cookie header (or document.cookie). */
export function readCookie(cookieHeader: string | null | undefined, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const i = part.indexOf('=');
    if (i > -1 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return null;
}

/** The document.cookie string that stores an attribution: first-party, 90 days, SameSite=Lax, Secure on https. */
export function attributionCookieString(a: Attribution, secure: boolean): string {
  return `${ATTRIBUTION_COOKIE}=${serializeAttribution(a)}; Max-Age=${ATTRIBUTION_MAX_AGE_DAYS * 86_400}; Path=/; SameSite=Lax${secure ? '; Secure' : ''}`;
}

/** The attribution sent with a form, read from the request's Cookie header. */
export const attributionFromCookieHeader = (cookieHeader: string | null | undefined) => parseAttribution(readCookie(cookieHeader, ATTRIBUTION_COOKIE));
