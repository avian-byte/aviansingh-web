/** Attio constants, without imports, so scripts can load them directly with Node. */
export const ATTIO_BASE = 'https://api.attio.com/v2';

/** The brand written on every lead from this site (attribute `lead_brand`, and the note title). */
export const BRAND = 'Avian Singh (aviansingh.com)';

/**
 * List every personal-brand lead (except newsletter-only sign-ups) is added to, stage "New". It does not exist until
 * someone creates it in Attio (docs/CRM.md); until then the adapter logs and carries on.
 */
export const ATTIO_LEADS_LIST = 'avian_singh_leads';

/**
 * People attributes that already exist in the shared workspace (created for Westridge by `npm run crm:setup` in
 * westridge-web). The personal site writes the same routing fields so both brands report the same way.
 */
export const SHARED_ATTRIBUTES = ['lead_source', 'lead_page', 'lead_intent', 'consent_basis', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'lead_referrer', 'last_lead_at'] as const;

/**
 * Attributes this site would like but does NOT create (the team may not edit the Attio data model). If they are
 * missing, Attio answers 400 and the adapter retries without them; the note always carries the same values.
 */
export const BRAND_ATTRIBUTES = [
  { slug: 'lead_brand', title: 'Lead brand', type: 'text', description: 'Which brand the latest website lead came through: Westridge or Avian Singh' },
  { slug: 'newsletter_segments', title: 'Newsletter segments', type: 'text', description: 'Pillars chosen on The Close sign-up (deals, systems, performance, media, life)' },
] as const;

/**
 * Select attributes that exist on People (created for Westridge). Record source gets a new option for this site;
 * if that option does not exist, the adapter falls back to the existing "Website form" option.
 */
export const ATTIO_SELECT = {
  recordSource: { slug: 'record_source', personal: 'Website: aviansingh.com', fallback: 'Website form' },
  casl: { slug: 'casl_basis', express: 'Express consent', inquiry: 'Implied: inquiry (6 months)' },
} as const;
