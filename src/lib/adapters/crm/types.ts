import { z } from 'zod';

/**
 * Lead kinds on aviansingh.com. Deal enquiries (sell, buy, value, invest) are never collected here: the
 * "Work with Avian" router sends them to Westridge's own forms (strategy/03-routing-framework.md).
 */
export const leadKinds = ['consulting', 'speaking', 'media', 'coaching', 'partnership', 'contact', 'playbook', 'newsletter'] as const;
export type LeadKind = (typeof leadKinds)[number];

/**
 * Where a lead came from, by form. Stored on the CRM person as `lead_source`. Every value starts with "as-" so a
 * personal-brand lead is distinguishable from a Westridge lead in the shared Attio workspace even when the
 * brand-specific attributes do not exist yet (docs/CRM.md).
 */
export const leadSources = ['as-consulting-enquiry', 'as-speaking-request', 'as-media-request', 'as-coaching-enquiry', 'as-partnership-enquiry', 'as-contact-form', 'as-playbook-download', 'as-newsletter'] as const;
export type LeadSource = (typeof leadSources)[number];

const utmValue = z.string().trim().max(120).optional();

export const leadRoutingSchema = z.object({
  source: z.enum(leadSources),
  page: z.string().trim().max(300),
  utm: z.object({ source: utmValue, medium: utmValue, campaign: utmValue, term: utmValue, content: utmValue }).default({}),
  referrer: z.string().trim().max(300).nullable().default(null),
  landingPage: z.string().trim().max(300).nullable().default(null),
  intent: z.string().trim().min(1).max(60),
  consentBasis: z.string().trim().min(1).max(300),
  /** Newsletter interest segments chosen on the form (pillar slugs), comma-separated. */
  segments: z.string().trim().max(120).optional(),
  at: z.string(),
});
export type LeadRouting = z.infer<typeof leadRoutingSchema>;

export const leadSchema = z.object({
  kind: z.enum(leadKinds),
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(160).optional(),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().max(4000).optional(),
  details: z.record(z.string().max(500)).default({}),
  consent: z.object({ general: z.literal(true), marketing: z.boolean(), text: z.string(), at: z.string() }),
  routing: leadRoutingSchema.optional(),
});
export type Lead = z.infer<typeof leadSchema>;

export interface CrmReceipt {
  ok: true;
  mode: 'live' | 'fixture';
  id: string;
  queued?: boolean;
}

export interface CrmAdapter {
  submitLead(lead: Lead): Promise<CrmReceipt>;
}
