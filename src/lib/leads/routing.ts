import type { EmailAdapter } from '@/lib/adapters/email/types';
import type { CrmAdapter, CrmReceipt, Lead, LeadRouting, LeadSource } from '@/lib/adapters/crm/types';
import { attributionFromCookieHeader } from '@/lib/attribution';
import { SITE } from '@/lib/site';

/**
 * Lead routing. Every form builds its lead with these routing fields; routeLead writes the person to the CRM (Attio
 * when ATTIO_API_KEY is set, otherwise the outbox) and sends an internal notification to LEAD_NOTIFY_TO (none is
 * sent while that is unset or email is in stub mode). A failed notification never fails the submission.
 */
export interface RoutingContext {
  page?: string | null;
  referer?: string | null;
  cookieHeader?: string | null;
}

const SAFE_PATH = /^\/[A-Za-z0-9\-._~/%]{0,200}$/;

export function pagePath(page: string | null | undefined, referer?: string | null): string {
  if (page && SAFE_PATH.test(page) && !page.startsWith('//')) return page;
  try {
    if (referer) {
      const r = new URL(referer);
      if (SAFE_PATH.test(r.pathname)) return r.pathname;
    }
  } catch {
    /* malformed Referer */
  }
  return 'unknown';
}

export const sourceFor: Record<Lead['kind'], LeadSource> = {
  consulting: 'as-consulting-enquiry',
  speaking: 'as-speaking-request',
  media: 'as-media-request',
  coaching: 'as-coaching-enquiry',
  partnership: 'as-partnership-enquiry',
  contact: 'as-contact-form',
  playbook: 'as-playbook-download',
  newsletter: 'as-newsletter',
};

/** Intent per form; the general contact form uses its topic, and a playbook its pillar. */
export function intentFor(kind: Lead['kind'], details: Record<string, string> = {}): string {
  if (kind === 'contact') {
    const t = (details.topic ?? '').toLowerCase();
    if (['consulting', 'speaking', 'media', 'coaching', 'partnership'].includes(t)) return t;
    return 'general';
  }
  if (kind === 'playbook') return `playbook:${details.playbook ?? 'unknown'}`.slice(0, 60);
  return kind;
}

export function buildRouting(o: { kind: Lead['kind']; details?: Record<string, string>; consentBasis: string; ctx: RoutingContext; segments?: string; now?: Date }): LeadRouting {
  const a = attributionFromCookieHeader(o.ctx.cookieHeader);
  return {
    source: sourceFor[o.kind],
    page: pagePath(o.ctx.page, o.ctx.referer),
    utm: a ? { source: a.utm.utm_source, medium: a.utm.utm_medium, campaign: a.utm.utm_campaign, term: a.utm.utm_term, content: a.utm.utm_content } : {},
    referrer: a?.referrer ?? null,
    landingPage: a?.landing ?? null,
    intent: intentFor(o.kind, o.details),
    consentBasis: o.consentBasis,
    ...(o.segments ? { segments: o.segments } : {}),
    at: (o.now ?? new Date()).toISOString(),
  };
}

export const NOTIFY_FROM = 'aviansingh.com <notify@aviansingh.com>';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function notificationEmail(lead: Lead): { subject: string; html: string; text: string } {
  const r = lead.routing;
  const utm = r ? Object.entries(r.utm).filter(([, v]) => v).map(([k, v]) => `utm_${k}=${v}`).join(', ') : '';
  const rows: [string, string][] = [
    ['Name', lead.name],
    ['Email', lead.email],
    ...(lead.company ? [['Organisation', lead.company] as [string, string]] : []),
    ...(lead.phone ? [['Phone', lead.phone] as [string, string]] : []),
    ['Form', r?.source ?? lead.kind],
    ['Intent', r?.intent ?? ''],
    ['Page', r?.page ?? ''],
    ['UTM', utm || 'none'],
    ['Referrer', r?.referrer ?? 'none (direct)'],
    ...Object.entries(lead.details),
    ['The Close requested', lead.consent.marketing ? 'yes (double opt-in started)' : 'no'],
    ['Consent basis', r?.consentBasis ?? ''],
    ['Submitted', r?.at ?? lead.consent.at],
  ];
  const subject = `aviansingh.com lead: ${r?.intent ?? lead.kind} (${lead.name})`;
  const text = ['New lead from aviansingh.com.', '', ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), ...(lead.message ? ['', 'Message:', lead.message] : [])].join('\n');
  const html = `<!DOCTYPE html><html lang="en"><body style="font-family:Arial,Helvetica,sans-serif;color:#111110;background:#F6F1E7;padding:24px">
<p style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#7A5A24;margin:0;font-weight:700">aviansingh.com</p>
<h1 style="font-size:22px;margin:8px 0 16px">New lead: ${esc(r?.intent ?? lead.kind)}</h1>
<table cellpadding="6" cellspacing="0" style="border-collapse:collapse;font-size:14px">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><th align="left" style="border-top:1px solid #DED6C6;color:#5A554C;font-weight:600">${esc(k)}</th><td style="border-top:1px solid #DED6C6">${esc(v)}</td></tr>`)
    .join('')}</table>
${lead.message ? `<p style="font-size:14px;white-space:pre-wrap;border-top:1px solid #DED6C6;padding-top:12px">${esc(lead.message)}</p>` : ''}</body></html>`;
  return { subject, html, text };
}

export interface RouteDeps {
  crm: CrmAdapter;
  notify?: EmailAdapter | null;
  env?: NodeJS.ProcessEnv;
}

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
/** Notification addresses, or null when no recipient is configured (no mailbox is assumed to exist). */
export function notifyAddresses(e: NodeJS.ProcessEnv = process.env): { to: string; from: string } | null {
  const to = (e.LEAD_NOTIFY_TO ?? '').trim();
  const from = (e.LEAD_NOTIFY_FROM ?? '').trim();
  if (!EMAIL_RE.test(to)) return null;
  return { to, from: from && /@/.test(from) ? from : NOTIFY_FROM };
}

export async function routeLead(lead: Lead, deps: RouteDeps): Promise<CrmReceipt> {
  const receipt = await deps.crm.submitLead(lead);
  const addr = notifyAddresses(deps.env);
  if (deps.notify && addr) {
    try {
      const msg = notificationEmail(lead);
      const subject = receipt.queued ? `[CRM write failed: add by hand] ${msg.subject}` : msg.subject;
      await deps.notify.send({ to: addr.to, ...msg, subject, from: addr.from, replyTo: lead.email, tags: [{ name: 'category', value: 'lead_notification' }] });
    } catch (err) {
      console.error(`[leads] internal notification failed: ${err instanceof Error ? err.message : 'unknown error'}`);
    }
  }
  return receipt;
}

export const siteHost = () => SITE.url.replace(/^https?:\/\//, '');
