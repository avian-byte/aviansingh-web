import { beforeEach, describe, expect, it } from 'vitest';
import { createAttioCrm, brandValues, sharedValues, caslUpdate, followUpDeadline } from '@/lib/adapters/crm/attio';
import { memoryOutbox } from '@/lib/adapters/crm/outbox';
import { handleForm } from '@/lib/forms/handle';
import { buildRouting, intentFor, notifyAddresses, pagePath, routeLead } from '@/lib/leads/routing';
import { createStubEmail, stubOutbox } from '@/lib/adapters/email';
import type { CrmAdapter, Lead } from '@/lib/adapters/crm';

const lead = (over: Partial<Lead> = {}): Lead => ({
  kind: 'speaking',
  name: 'Test Person',
  email: 'test@example.com',
  details: { format: 'Panel' },
  consent: { general: true, marketing: false, text: 'x', at: '2026-12-12T12:00:00Z' },
  routing: buildRouting({ kind: 'speaking', consentBasis: 'Express consent to respond', ctx: { page: '/speaking' }, now: new Date('2026-12-12T12:00:00Z') }),
  ...over,
});

function fd(o: Record<string, string | string[]>) {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) for (const x of [v].flat()) f.append(k, x);
  return f;
}

const recorder = () => {
  const leads: Lead[] = [];
  const crm: CrmAdapter = { async submitLead(l) { leads.push(l); return { ok: true, mode: 'fixture', id: 'x' }; } };
  return { leads, crm };
};

describe('routing', () => {
  it('prefixes every source with as- so brand is visible in the shared CRM', () => {
    expect(lead().routing!.source).toBe('as-speaking-request');
  });
  it('maps contact topics to intents and playbooks to playbook intents', () => {
    expect(intentFor('contact', { topic: 'Speaking' })).toBe('speaking');
    expect(intentFor('contact', { topic: 'Something else' })).toBe('general');
    expect(intentFor('playbook', { playbook: 'the-big-deal-playbook' })).toBe('playbook:the-big-deal-playbook');
  });
  it('keeps only same-site paths', () => {
    expect(pagePath('/coaching')).toBe('/coaching');
    expect(pagePath('//evil.com')).toBe('unknown');
    expect(pagePath(null, 'https://aviansingh.com/speaking')).toBe('/speaking');
  });
  it('sends no notification while LEAD_NOTIFY_TO is unset', async () => {
    expect(notifyAddresses({} as NodeJS.ProcessEnv)).toBeNull();
    const email = createStubEmail({ log: false });
    const before = stubOutbox.length;
    const { crm } = recorder();
    await routeLead(lead(), { crm, notify: email, env: {} as NodeJS.ProcessEnv });
    expect(stubOutbox.length).toBe(before);
  });
});

describe('forms', () => {
  beforeEach(() => void 0);
  it('rejects a submission without consent', async () => {
    const { crm } = recorder();
    const r = await handleForm('speaking', fd({ name: 'A', email: 'a@b.co', message: 'hi' }), { crm, notify: null, mailer: null, close: null });
    expect(r.ok).toBe(false);
  });
  it('requires a message on enquiry forms', async () => {
    const { crm } = recorder();
    const r = await handleForm('consulting', fd({ name: 'A', email: 'a@b.co', consent: 'yes' }), { crm, notify: null, mailer: null, close: null });
    expect(r).toMatchObject({ ok: false, status: 400 });
  });
  it('treats the honeypot as success and records nothing', async () => {
    const { crm, leads } = recorder();
    const r = await handleForm('contact', fd({ name: 'A', email: 'a@b.co', consent: 'yes', message: 'x', website: 'spam' }), { crm, notify: null, mailer: null, close: null });
    expect(r.ok).toBe(true);
    expect(leads).toHaveLength(0);
  });
  it('routes a coaching enquiry with details and intent', async () => {
    const { crm, leads } = recorder();
    const r = await handleForm('coaching', fd({ name: 'Parent', email: 'p@example.com', consent: 'yes', age_band: '12–14', level: 'Competitive / rep', page: '/coaching' }), { crm, notify: null, mailer: null, close: null });
    expect(r.ok).toBe(true);
    expect(leads[0]!.routing).toMatchObject({ source: 'as-coaching-enquiry', intent: 'coaching', page: '/coaching' });
    expect(leads[0]!.details.age_band).toBe('12–14');
  });
  it('playbook requests redirect to the download and reject unknown playbooks', async () => {
    const { crm } = recorder();
    const ok = await handleForm('playbook', fd({ name: 'A', email: 'a@b.co', consent: 'yes', playbook: 'the-big-deal-playbook' }), { crm, notify: null, mailer: createStubEmail({ log: false }), close: null }, { origin: 'http://localhost' });
    expect(ok).toMatchObject({ ok: true, redirect: '/thanks?form=playbook&playbook=the-big-deal-playbook' });
    const bad = await handleForm('playbook', fd({ name: 'A', email: 'a@b.co', consent: 'yes', playbook: 'nope' }), { crm, notify: null, mailer: null, close: null });
    expect(bad.ok).toBe(false);
  });
});

describe('Attio adapter tolerates a workspace without this site’s attributes', () => {
  it('retries without brand attributes, then without shared ones, and writes the note', async () => {
    const calls: { url: string; body: unknown; method?: string }[] = [];
    let upserts = 0;
    const fetcher = async (url: string, init?: RequestInit) => {
      calls.push({ url, method: init?.method, body: init?.body ? JSON.parse(String(init.body)) : null });
      if (url.includes('/objects/people/records?')) {
        upserts++;
        if (upserts < 3) return new Response('{}', { status: 400 });
        return new Response(JSON.stringify({ data: { id: { record_id: 'rec_1' }, values: {} } }), { status: 200 });
      }
      if (url.includes('/objects/people/records/rec_1')) {
        const b = JSON.parse(String(init?.body));
        if (b.data.values.record_source === 'Website: aviansingh.com') return new Response('{}', { status: 400 });
        return new Response('{}', { status: 200 });
      }
      if (url.includes('/lists/')) return new Response('{}', { status: 404 });
      return new Response('{}', { status: 200 });
    };
    const crm = createAttioCrm('key', fetcher, { now: () => new Date('2026-12-11T15:00:00Z') });
    const r = await crm.submitLead(lead());
    expect(r).toMatchObject({ ok: true, mode: 'live', id: 'rec_1' });
    expect(upserts).toBe(3);
    const note = calls.find((c) => c.url.endsWith('/notes'))!.body as { data: { content: string; title: string } };
    expect(note.data.title).toContain('aviansingh.com');
    expect(note.data.content).toContain('Brand: Avian Singh (aviansingh.com)');
    expect(note.data.content).toContain('attributes do not exist');
    expect(calls.some((c) => (c.body as { data?: { values?: Record<string, string> } })?.data?.values?.record_source === 'Website form')).toBe(true);
    expect(calls.some((c) => c.url.endsWith('/tasks'))).toBe(true);
  });
  it('falls back to the outbox when Attio is down', async () => {
    const before = memoryOutbox.length;
    const crm = createAttioCrm('key', async () => new Response('{}', { status: 500 }));
    const r = await crm.submitLead(lead());
    expect(r).toMatchObject({ mode: 'fixture', queued: true });
    expect(memoryOutbox.length).toBe(before + 1);
  });
  it('value helpers', () => {
    expect(brandValues(lead({ routing: { ...lead().routing!, segments: 'deals,systems' } }))).toEqual({ lead_brand: 'Avian Singh (aviansingh.com)', newsletter_segments: 'deals,systems' });
    expect(sharedValues(lead()).lead_source).toBe('as-speaking-request');
    expect(caslUpdate(lead({ consent: { ...lead().consent, marketing: true } }), undefined)).toBe('Express consent');
    expect(followUpDeadline(new Date('2026-12-11T15:00:00Z'), 1)).toBe('2026-12-14T22:00:00.000Z');
  });
});
