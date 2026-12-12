import type { CrmAdapter, CrmReceipt, Lead } from './types';
import { writeOutbox } from './outbox';
import { ATTIO_BASE, ATTIO_LEADS_LIST, ATTIO_SELECT, BRAND } from './attio-schema';

export { ATTIO_BASE, ATTIO_LEADS_LIST, ATTIO_SELECT, BRAND, BRAND_ATTRIBUTES, SHARED_ATTRIBUTES } from './attio-schema';

type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;

function splitName(full: string) {
  const parts = full.trim().split(/\s+/);
  const last = parts.length > 1 ? parts.pop()! : '';
  return { first_name: parts.join(' '), last_name: last, full_name: full.trim() };
}

const nonEmpty = (v: Record<string, string | null | undefined>) => Object.fromEntries(Object.entries(v).filter((e): e is [string, string] => typeof e[1] === 'string' && e[1] !== ''));

/** Routing fields as values of the attributes that already exist in the shared workspace. */
export function sharedValues(lead: Lead): Record<string, string> {
  const r = lead.routing;
  if (!r) return {};
  return nonEmpty({
    lead_source: r.source,
    lead_page: r.page,
    lead_intent: r.intent,
    consent_basis: r.consentBasis,
    utm_source: r.utm.source,
    utm_medium: r.utm.medium,
    utm_campaign: r.utm.campaign,
    utm_term: r.utm.term,
    utm_content: r.utm.content,
    lead_referrer: r.referrer,
    last_lead_at: r.at,
  });
}

/** Values of the brand attributes this site would like (they may not exist; see docs/CRM.md). */
export function brandValues(lead: Lead): Record<string, string> {
  return nonEmpty({ lead_brand: BRAND, newsletter_segments: lead.routing?.segments });
}

/** CASL basis the submission supports (see westridge-web for the rationale; same options). */
export function caslBasisFor(lead: Lead): string | null {
  if (lead.consent.marketing) return ATTIO_SELECT.casl.express;
  if (lead.kind === 'newsletter') return null;
  return ATTIO_SELECT.casl.inquiry;
}

export function selectTitle(values: Record<string, unknown> | undefined, slug: string): string | null {
  const v = values?.[slug];
  if (!Array.isArray(v) || v.length === 0) return null;
  const first = v[0] as { option?: { title?: unknown } } | undefined;
  return typeof first?.option?.title === 'string' ? first.option.title : null;
}

/** CASL basis to write: when empty, or upgraded to express. Never downgrades. */
export function caslUpdate(lead: Lead, current: Record<string, unknown> | undefined): string | null {
  const basis = caslBasisFor(lead);
  const now = selectTitle(current, ATTIO_SELECT.casl.slug);
  if (basis && (basis === ATTIO_SELECT.casl.express ? now !== basis : !now)) return basis;
  return null;
}

export const FOLLOW_UP_DAYS: Record<Lead['kind'], number | null> = {
  consulting: 1,
  speaking: 1,
  media: 1,
  partnership: 2,
  coaching: 1,
  contact: 2,
  playbook: null,
  newsletter: null,
};

/** End of the Toronto business day (22:00 UTC) `days` business days after `from`. */
export function followUpDeadline(from: Date, days: number): string {
  const d = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate(), 22, 0, 0));
  let left = days;
  while (left > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    const wd = d.getUTCDay();
    if (wd !== 0 && wd !== 6) left--;
  }
  return d.toISOString();
}

export function followUpTaskContent(lead: Lead): string {
  const r = lead.routing;
  const what = r ? `${r.source} (${r.intent})` : lead.kind;
  const parts = [`Avian Singh lead: follow up with ${lead.name}${lead.company ? `, ${lead.company}` : ''}: aviansingh.com ${what}.`];
  if (lead.details.format) parts.push(`Format: ${lead.details.format}.`);
  if (lead.details.date) parts.push(`Date: ${lead.details.date}.`);
  if (r?.utm.source) parts.push(`Came from ${r.utm.source}${r.utm.campaign ? ` / ${r.utm.campaign}` : ''}.`);
  parts.push('Details in the note on the person.');
  return parts.join(' ');
}

export function noteContent(lead: Lead): string {
  const r = lead.routing;
  const utm = r ? Object.entries(r.utm).filter(([, v]) => v).map(([k, v]) => `utm_${k}=${v}`).join(', ') : '';
  const lines = [
    `Brand: ${BRAND}`,
    `Kind: ${lead.kind}`,
    r ? `Source: ${r.source}` : '',
    r ? `Intent: ${r.intent}` : '',
    r?.segments ? `Newsletter segments: ${r.segments}` : '',
    r ? `Page: ${r.page}` : '',
    r ? `UTM: ${utm || 'none'}` : '',
    r ? `Referrer: ${r.referrer ?? 'none (direct)'}` : '',
    r?.landingPage ? `First page seen: ${r.landingPage}` : '',
    r ? `Submitted: ${r.at}` : '',
    lead.company ? `Organisation: ${lead.company}` : '',
    lead.phone ? `Phone: ${lead.phone}` : '',
    ...Object.entries(lead.details).map(([k, v]) => `${k}: ${v}`),
    lead.message ? `\nMessage:\n${lead.message}` : '',
    `\nConsent (general): yes, ${lead.consent.at}`,
    `Consent (marketing email, The Close): ${lead.consent.marketing ? 'yes' : 'no'}`,
    r ? `Consent basis: ${r.consentBasis}` : '',
    `Consent text shown: ${lead.consent.text}`,
  ];
  return lines.filter(Boolean).join('\n');
}

export interface AttioOptions {
  taskAssignee?: string;
  now?: () => Date;
}

/**
 * Attio REST v2. Tolerant of a workspace that lacks this site's attributes: the person upsert is tried with the shared
 * and brand attributes, then with the shared ones only, then bare. Select values (record source, CASL basis), the
 * list entry and the follow-up task are each best effort. Whatever is missing, the note carries every field.
 */
export function createAttioCrm(apiKey: string, fetcher: Fetcher = (u, i) => fetch(u, { ...i, signal: AbortSignal.timeout(15_000) }), opts: AttioOptions = {}): CrmAdapter {
  const headers = { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' };
  const upsert = (lead: Lead, custom: Record<string, string>) =>
    fetcher(`${ATTIO_BASE}/objects/people/records?matching_attribute=email_addresses`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ data: { values: { email_addresses: [{ email_address: lead.email }], name: [splitName(lead.name)], ...custom } } }),
    });
  const patch = (recordId: string, values: Record<string, string>) =>
    fetcher(`${ATTIO_BASE}/objects/people/records/${recordId}`, { method: 'PATCH', headers, body: JSON.stringify({ data: { values } }) });
  const quiet = async (what: string, fn: () => Promise<void>) => {
    try {
      await fn();
    } catch (err) {
      console.error(`[crm] ${what} failed: ${err instanceof Error ? err.message : 'unknown error'}`);
    }
  };
  return {
    async submitLead(lead): Promise<CrmReceipt> {
      try {
        if (!apiKey) throw new Error('ATTIO_API_KEY missing');
        const shared = sharedValues(lead);
        const brand = brandValues(lead);
        const missing: string[] = [];
        let person = await upsert(lead, { ...shared, ...brand });
        if (person.status === 400) {
          missing.push('brand attributes (lead_brand, newsletter_segments)');
          person = await upsert(lead, shared);
        }
        if (person.status === 400) {
          missing.push('shared lead attributes (run crm:setup in westridge-web)');
          person = await upsert(lead, {});
        }
        if (!person.ok) throw new Error(`Attio person HTTP ${person.status}`);
        const pj = (await person.json()) as { data?: { id?: { record_id?: string }; values?: Record<string, unknown> } };
        const recordId = pj.data?.id?.record_id;
        if (!recordId) throw new Error('Attio response missing record_id');
        const content = noteContent(lead) + (missing.length ? `\n\n(Not set on the person because the attributes do not exist: ${missing.join('; ')}. See docs/CRM.md.)` : '');
        const note = await fetcher(`${ATTIO_BASE}/notes`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ data: { parent_object: 'people', parent_record_id: recordId, title: `aviansingh.com: ${lead.routing?.source ?? lead.kind}`, format: 'plaintext', content } }),
        });
        if (!note.ok) throw new Error(`Attio note HTTP ${note.status}`);
        const current = pj.data?.values;
        await quiet('record source', async () => {
          if (selectTitle(current, ATTIO_SELECT.recordSource.slug)) return;
          let r = await patch(recordId, { [ATTIO_SELECT.recordSource.slug]: ATTIO_SELECT.recordSource.personal });
          if (r.status === 400) r = await patch(recordId, { [ATTIO_SELECT.recordSource.slug]: ATTIO_SELECT.recordSource.fallback });
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
        });
        await quiet('CASL basis', async () => {
          const basis = caslUpdate(lead, current);
          if (!basis) return;
          const r = await patch(recordId, { [ATTIO_SELECT.casl.slug]: basis });
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
        });
        if (lead.kind !== 'newsletter') {
          await quiet('lead list entry', async () => {
            const r = await fetcher(`${ATTIO_BASE}/lists/${ATTIO_LEADS_LIST}/entries`, {
              method: 'PUT',
              headers,
              body: JSON.stringify({ data: { parent_record_id: recordId, parent_object: 'people', entry_values: {} } }),
            });
            if (!r.ok) throw new Error(`HTTP ${r.status} (create the list "${ATTIO_LEADS_LIST}": docs/CRM.md)`);
          });
          const days = FOLLOW_UP_DAYS[lead.kind];
          if (days) {
            await quiet('follow-up task', async () => {
              const a = (opts.taskAssignee ?? '').trim();
              const assignees = !a ? [] : a.includes('@') ? [{ workspace_member_email_address: a }] : [{ referenced_actor_type: 'workspace-member', referenced_actor_id: a }];
              const r = await fetcher(`${ATTIO_BASE}/tasks`, {
                method: 'POST',
                headers,
                body: JSON.stringify({
                  data: {
                    content: followUpTaskContent(lead),
                    format: 'plaintext',
                    deadline_at: followUpDeadline((opts.now ?? (() => new Date()))(), days),
                    is_completed: false,
                    linked_records: [{ target_object: 'people', target_record_id: recordId }],
                    assignees,
                  },
                }),
              });
              if (!r.ok) throw new Error(`HTTP ${r.status}`);
            });
          }
        }
        return { ok: true, mode: 'live', id: recordId };
      } catch (err) {
        const id = await writeOutbox(lead, err instanceof Error ? err.message : 'unknown');
        return { ok: true, mode: 'fixture', id, queued: true };
      }
    },
  };
}

export function createFixtureCrm(): CrmAdapter {
  return {
    async submitLead(lead) {
      const id = await writeOutbox(lead, 'fixture adapter (ATTIO_API_KEY not set)');
      return { ok: true, mode: 'fixture', id };
    },
  };
}
