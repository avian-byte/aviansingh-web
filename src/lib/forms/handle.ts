import 'server-only';
import { FLAGS } from '@/lib/flags';
import { crmAdapter, leadSchema, type CrmAdapter, type Lead, type LeadKind } from '@/lib/adapters/crm';
import { emailAdapter, type EmailAdapter } from '@/lib/adapters/email';
import { CONSENT_GENERAL, CONSENT_MARKETING, CONSENT_PLAYBOOK } from '@/lib/consent';
import { env } from '@/lib/env';
import { buildRouting, routeLead, type RoutingContext } from '@/lib/leads/routing';
import { getPlaybook } from '@/lib/content';
import { playbookEmail } from '@/lib/newsletter/templates';
import { SITE } from '@/lib/site';
import { linkOrigin, requestSubscription, unsubscribeHeaders, unsubscribeLinks, type NewsletterDeps } from './newsletter';

export type FormKind = Exclude<LeadKind, 'newsletter'>;
export const formKinds: FormKind[] = ['consulting', 'speaking', 'media', 'coaching', 'partnership', 'contact', 'playbook'];

/** Fields the handler reads itself; every other non-empty field goes into the lead's details. */
const CORE = new Set(['name', 'email', 'company', 'phone', 'message', 'consent', 'marketing', 'website', 'page', 'segment']);

export type FormOutcome = { ok: true; id: string; redirect?: string } | { ok: false; status: number; error: string };

export interface FormDeps {
  crm: CrmAdapter;
  notify?: EmailAdapter | null;
  /** Mailer for the playbook delivery email. */
  mailer?: EmailAdapter | null;
  close?: Partial<NewsletterDeps> | null;
  secret?: string;
}

const defaultDeps = (): FormDeps => ({ crm: crmAdapter(), notify: emailAdapter(), mailer: emailAdapter(), close: {}, secret: env.newsletterSecret });

export interface FormContext extends RoutingContext {
  origin?: string;
  ip?: string | null;
}

/** Message required on enquiry forms (a request with no detail cannot be answered); not on playbook downloads. */
const NEEDS_MESSAGE: FormKind[] = ['consulting', 'speaking', 'media', 'partnership', 'contact'];

export async function handleForm(kind: FormKind, fd: FormData, deps: FormDeps = defaultDeps(), ctx: FormContext = {}): Promise<FormOutcome> {
  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === 'string' && v.trim() ? v.trim() : undefined;
  };
  if (str('website')) return { ok: true, id: 'ignored' };
  if (str('consent') !== 'yes') return { ok: false, status: 400, error: 'Please confirm the privacy consent to continue.' };
  const details: Record<string, string> = {};
  for (const [k, v] of fd.entries()) if (!CORE.has(k) && typeof v === 'string' && v.trim()) details[k] = v.trim().slice(0, 500);
  if (kind === 'playbook' && !getPlaybook(details.playbook ?? '')) return { ok: false, status: 400, error: 'Unknown playbook.' };
  if (NEEDS_MESSAGE.includes(kind) && !str('message')) return { ok: false, status: 400, error: 'Please add a short message so I can reply properly.' };
  // The Close is on hold (FLAGS.theClose): no marketing consent is taken while it is off.
  const marketing = FLAGS.theClose && str('marketing') === 'yes';
  const at = new Date();
  const base = kind === 'playbook' ? CONSENT_PLAYBOOK : CONSENT_GENERAL;
  const candidate = {
    kind,
    name: str('name'),
    email: str('email'),
    company: str('company'),
    phone: str('phone'),
    message: str('message'),
    details,
    consent: { general: true, marketing, text: marketing ? `${base} | ${CONSENT_MARKETING}` : base, at: at.toISOString() },
    routing: buildRouting({
      kind,
      details,
      consentBasis: marketing ? 'Express consent to respond (privacy policy); express consent to The Close (checkbox, double opt-in)' : 'Express consent to respond to this request (privacy policy)',
      ctx: { ...ctx, page: str('page') ?? ctx.page },
      now: at,
    }),
  };
  const parsed = leadSchema.safeParse(candidate);
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    return { ok: false, status: 400, error: field === 'email' ? 'Please enter a valid email address.' : field === 'name' ? 'Please enter your name.' : 'Please check the form and try again.' };
  }
  const lead: Lead = parsed.data;
  if (marketing && deps.close && ctx.origin) {
    const sub = new FormData();
    sub.set('email', lead.email);
    sub.set('consent', 'yes');
    for (const s of fd.getAll('segment')) sub.append('segment', String(s));
    sub.set('formPath', lead.routing?.page && lead.routing.page !== 'unknown' ? lead.routing.page : '/');
    try {
      const r = await requestSubscription(sub, { origin: ctx.origin, ip: ctx.ip, referer: ctx.referer, cookieHeader: ctx.cookieHeader }, deps.close, { skipCrm: true });
      lead.details.theClose = r.ok ? 'confirmation email sent (double opt-in pending)' : 'confirmation email failed';
    } catch (err) {
      console.error(`[forms] The Close request failed: ${err instanceof Error ? err.message : 'unknown error'}`);
      lead.details.theClose = 'confirmation email failed';
    }
  }
  let redirect: string | undefined;
  if (kind === 'playbook') {
    const pb = getPlaybook(details.playbook ?? '')!;
    redirect = `/thanks?form=playbook&playbook=${pb.slug}`;
    if (deps.mailer && ctx.origin) {
      const origin = linkOrigin({ origin: ctx.origin }, deps.mailer.mode);
      const unsub = unsubscribeLinks(lead.email, deps.secret ?? env.newsletterSecret, origin);
      try {
        const msg = playbookEmail({ email: lead.email, name: lead.name, title: pb.title, pdfUrl: `${origin}/playbooks/${pb.slug}/pdf`, pageUrl: `${origin}/playbooks/${pb.slug}`, unsubscribeUrl: unsub.page, closeRequested: marketing });
        await deps.mailer.send({ to: lead.email, ...msg, headers: unsubscribeHeaders(unsub.oneClick), tags: [{ name: 'category', value: 'playbook' }], idempotencyKey: `playbook-${pb.slug}-${lead.email}-${at.toISOString().slice(0, 13)}` });
        lead.details.delivery = 'playbook email sent';
      } catch (err) {
        console.error(`[forms] playbook email failed: ${err instanceof Error ? err.message : 'unknown error'}`);
        lead.details.delivery = 'playbook email failed; PDF offered on the thank-you page';
      }
    }
  }
  const receipt = await routeLead(lead, { crm: deps.crm, notify: deps.notify });
  return { ok: true, id: receipt.id, redirect };
}

export const formError = (kind: string) => `Something went wrong with the ${kind} form. Please try again, or use ${SITE.url}/contact.`;
