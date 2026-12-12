import { EmailProviderError, type ConsentRecord, type ContactState, type EmailAdapter } from './types';

/**
 * Resend REST adapter (https://api.resend.com). Shapes checked against resend.com/docs on 2026-12-11:
 *   POST  /emails                              send one message (headers, tags, Idempotency-Key header)
 *   GET   /contacts/{id|email}                 contact with unsubscribed and properties { key: { value, type } }
 *   POST  /contacts                            { email, unsubscribed, properties: { key: value }, segments: [{ id }] }
 *   PATCH /contacts/{id|email}                 { unsubscribed, properties }
 *   POST  /contacts/{id|email}/segments/{id}   add an existing contact to a segment
 *   POST  /contact-properties                  { key, type: 'string' | 'number' }
 *   POST  /broadcasts                          { segment_id, from, reply_to, subject, html, text, name } -> draft
 *   POST  /broadcasts/{id}/send                send a draft broadcast
 *   POST  /events/send                         { event, email, payload } -> starts automations on that event (202)
 * Resend renamed Audiences to Segments; RESEND_SEGMENT_ID (or the older RESEND_AUDIENCE_ID) holds the ID.
 * Custom contact properties must exist before a contact can carry them: run `npm run newsletter:setup` once.
 */
export const RESEND_BASE = 'https://api.resend.com';
export const DEFAULT_FROM = 'Avian Singh <close@aviansingh.com>';

/** Contact properties that hold the CASL consent record. */
export const CONSENT_PROPERTIES = [
  'consent_confirmed_at',
  'consent_requested_at',
  'consent_ip_hash',
  'consent_request_ip_hash',
  'consent_form_url',
  'consent_text',
  'consent_method',
  'interest_segments',
] as const;

export type Fetcher = (url: string, init: RequestInit) => Promise<Response>;

export interface ResendConfig {
  apiKey: string;
  segmentId: string;
  from?: string;
  replyTo?: string;
  fetcher?: Fetcher;
  /** Waits before the single retry of a 429 or 5xx response. Injected in tests. */
  sleep?: (ms: number) => Promise<void>;
}

export function consentProperties(r: ConsentRecord): Record<(typeof CONSENT_PROPERTIES)[number], string> {
  return {
    consent_confirmed_at: r.confirmedAt,
    consent_requested_at: r.requestedAt,
    consent_ip_hash: r.ipHash ?? '',
    consent_request_ip_hash: r.requestIpHash ?? '',
    consent_form_url: r.formUrl,
    consent_text: r.consentText,
    consent_method: r.method,
    interest_segments: r.segments ?? '',
  };
}

export function createResendEmail(cfg: ResendConfig): EmailAdapter & { ensureContactProperties(): Promise<string[]> } {
  const fetcher: Fetcher = cfg.fetcher ?? ((u, i) => fetch(u, { ...i, signal: AbortSignal.timeout(15_000) }));
  const sleep = cfg.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const from = cfg.from || DEFAULT_FROM;

  async function call<T>(method: string, path: string, body?: unknown, extraHeaders: Record<string, string> = {}, allow: number[] = []): Promise<{ status: number; data: T | null }> {
    if (!cfg.apiKey) throw new EmailProviderError('RESEND_API_KEY is not set', 0, 'missing_api_key');
    const init: RequestInit = {
      method,
      headers: { Authorization: `Bearer ${cfg.apiKey}`, 'Content-Type': 'application/json', 'User-Agent': 'aviansingh-web/1.0', ...extraHeaders },
      body: body === undefined ? undefined : JSON.stringify(body),
    };
    let res: Response | null = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        res = await fetcher(`${RESEND_BASE}${path}`, init);
      } catch (err) {
        if (attempt === 1) throw new EmailProviderError(`Resend ${method} ${path} failed: ${err instanceof Error ? err.message : 'network error'}`, 0, 'network_error');
        await sleep(500);
        continue;
      }
      if ((res.status === 429 || res.status >= 500) && attempt === 0) {
        const wait = Math.min(Number(res.headers.get('retry-after')) * 1000 || 1000, 5000);
        await sleep(wait);
        continue;
      }
      break;
    }
    if (!res) throw new EmailProviderError(`Resend ${method} ${path}: no response`, 0);
    const raw = await res.text();
    let data: unknown = null;
    try {
      data = raw ? JSON.parse(raw) : null;
    } catch {
      data = null;
    }
    if (res.ok || allow.includes(res.status)) return { status: res.status, data: res.ok ? (data as T) : null };
    const e = (data ?? {}) as { name?: string; message?: string };
    throw new EmailProviderError(`Resend ${method} ${path} HTTP ${res.status}${e.message ? `: ${e.message}` : ''}`, res.status, e.name);
  }

  const idOf = (d: unknown, what: string): string => {
    const id = (d as { id?: unknown } | null)?.id;
    if (typeof id !== 'string' || !id) throw new EmailProviderError(`Resend ${what}: response has no id`, 200, 'bad_response');
    return id;
  };
  const contactPath = (email: string) => `/contacts/${encodeURIComponent(email.trim().toLowerCase())}`;

  const adapter = {
    provider: 'resend' as const,
    mode: 'live' as const,

    async send(msg) {
      const { data } = await call(
        'POST',
        '/emails',
        { from: msg.from || from, to: [msg.to], subject: msg.subject, html: msg.html, text: msg.text, ...(msg.replyTo || cfg.replyTo ? { reply_to: msg.replyTo || cfg.replyTo } : {}), ...(msg.headers ? { headers: msg.headers } : {}), ...(msg.tags ? { tags: msg.tags } : {}) },
        msg.idempotencyKey ? { 'Idempotency-Key': msg.idempotencyKey.slice(0, 256) } : {},
      );
      return { id: idOf(data, 'send') };
    },

    async getContact(email): Promise<ContactState | null> {
      const { status, data } = await call<{ email?: string; unsubscribed?: boolean; properties?: Record<string, { value?: unknown } | unknown> }>('GET', contactPath(email), undefined, {}, [404]);
      if (status === 404 || !data) return null;
      const prop = data.properties?.consent_confirmed_at;
      const value = prop && typeof prop === 'object' && 'value' in prop ? (prop as { value?: unknown }).value : prop;
      return { email: data.email ?? email, unsubscribed: Boolean(data.unsubscribed), confirmedAt: typeof value === 'string' && value ? value : null };
    },

    async addSubscriber(record) {
      if (!cfg.segmentId) throw new EmailProviderError('RESEND_SEGMENT_ID (or RESEND_AUDIENCE_ID) is not set', 0, 'missing_segment');
      const existing = await adapter.getContact(record.email);
      if (existing && !existing.unsubscribed && existing.confirmedAt) return { status: 'already-confirmed' as const, id: record.email };
      const properties = consentProperties(record);
      if (!existing) {
        const { data } = await call('POST', '/contacts', { email: record.email, unsubscribed: false, properties, segments: [{ id: cfg.segmentId }] });
        return { status: 'added' as const, id: idOf(data, 'create contact') };
      }
      // Known address (for example unsubscribed earlier, or created by an unsubscribe): re-subscribe with the new record.
      await call('PATCH', contactPath(record.email), { unsubscribed: false, properties });
      await call('POST', `${contactPath(record.email)}/segments/${encodeURIComponent(cfg.segmentId)}`, undefined, {}, [409]);
      return { status: 'added' as const, id: record.email };
    },

    async unsubscribe(email) {
      const { status } = await call('PATCH', contactPath(email), { unsubscribed: true }, {}, [404]);
      // Never seen before: create it as unsubscribed, so a later broadcast cannot reach it.
      if (status === 404) await call('POST', '/contacts', { email: email.trim().toLowerCase(), unsubscribed: true });
    },

    async createBroadcast(input) {
      if (!cfg.segmentId) throw new EmailProviderError('RESEND_SEGMENT_ID (or RESEND_AUDIENCE_ID) is not set', 0, 'missing_segment');
      const { data } = await call('POST', '/broadcasts', {
        segment_id: cfg.segmentId,
        from,
        ...(cfg.replyTo ? { reply_to: cfg.replyTo } : {}),
        subject: input.subject,
        html: input.html,
        text: input.text,
        name: input.name,
      });
      return { id: idOf(data, 'create broadcast') };
    },

    async sendBroadcast(id) {
      const { data } = await call('POST', `/broadcasts/${encodeURIComponent(id)}/send`, {});
      return { id: (data as { id?: string } | null)?.id ?? id };
    },

    async sendEvent(input) {
      await call('POST', '/events/send', { event: input.event, email: input.email.trim().toLowerCase(), ...(input.payload ? { payload: input.payload } : {}) }, input.idempotencyKey ? { 'Idempotency-Key': input.idempotencyKey.slice(0, 256) } : {});
    },

    /** Create the consent properties. Existing keys (HTTP 409 or 422) are fine. Returns the keys created. */
    async ensureContactProperties() {
      const created: string[] = [];
      for (const key of CONSENT_PROPERTIES) {
        const { status } = await call('POST', '/contact-properties', { key, type: 'string' }, {}, [409, 422]);
        if (status < 300) created.push(key);
      }
      return created;
    },
  } satisfies EmailAdapter & { ensureContactProperties(): Promise<string[]> };
  return adapter;
}
