/**
 * Identity, contact and venture links for aviansingh.com. Each fact lives in exactly one value here.
 *
 * Canonical domain: https://aviansingh.com. Until DNS is pointed, NEXT_PUBLIC_SITE_URL on Vercel is the public
 * vercel.app URL so canonicals, sitemap, Open Graph images and email links all work (docs/PUBLISHING.md).
 */
export const CANONICAL_URL = 'https://aviansingh.com';

export const SITE = {
  name: 'Avian Singh',
  url: (process.env.NEXT_PUBLIC_SITE_URL || CANONICAL_URL).replace(/\/$/, ''),
  promise: 'Build the team. Close the deal. Show the work.',
  description:
    'Avian Singh is a Toronto dealmaker and operator, Founder & CEO of Westridge Holdings. Free essays and playbooks on closing deals, building sales teams and high performance, and The Close, his newsletter.',
  /** CASL sender: the individual who sends The Close. */
  legalName: 'Avian Singh',
  /**
   * Mailing address for CASL sender identification (the same business address as Westridge, as briefed). Flagged in
   * docs/COMPLIANCE.md P-3: replace with a personal mailing address if Avian prefers.
   */
  building: 'First Canadian Place',
  streetAddress: '100 King Street West',
  addressSuite: '5600' as string,
  locality: 'Toronto',
  region: 'Ontario',
  regionCode: 'ON',
  country: 'CA',
  countryName: 'Canada',
  postalCode: 'M5X 1C9' as string,
  /**
   * No mailbox is published until one exists on the verified domain (docs/COMPLIANCE.md P-2). CASL accepts a web
   * address as the contact method, so the contact page is the published contact.
   */
  email: '' as string,
  contactPath: '/contact',
  linkedin: 'https://www.linkedin.com/in/aviansingh',
} as const;

export const contactUrl = () => `${SITE.url}${SITE.contactPath}`;

/** The firm Avian founded. Deal enquiries are always sent here, never collected on this site. */
export const WESTRIDGE = {
  name: 'Westridge Holdings',
  legalName: 'Westridge Holdings Inc.',
  url: (process.env.NEXT_PUBLIC_WESTRIDGE_URL || 'https://westridge-web.vercel.app').replace(/\/$/, ''),
  /** Public domain once registered and pointed (westridge_system_audit.md G2). */
  futureUrl: 'https://westridgeholdings.ca',
  /** Westridge's contact form is on its home page. */
  contactPath: '/#contact',
  valuationPath: '/businesses/valuation',
  insightsPath: '/insights',
  checklistPath: '/resources/exit-readiness-checklist',
} as const;

/** A link to Westridge tagged as a referral from this site (a #fragment, if any, goes after the query string). */
export const westridgeUrl = (path = '', campaign = 'site') => {
  const [p, hash] = path.split('#');
  return `${WESTRIDGE.url}${p || '/'}?utm_source=aviansingh.com&utm_medium=referral&utm_campaign=${encodeURIComponent(campaign)}${hash ? `#${hash}` : ''}`;
};

type AddressFields = Record<'building' | 'streetAddress' | 'addressSuite' | 'locality' | 'region' | 'postalCode', string>;

export function addressLines(a: AddressFields = SITE): string[] {
  const suite = a.addressSuite.trim();
  const street = suite ? `${a.streetAddress}, Suite ${suite}` : a.streetAddress;
  const city = [`${a.locality}, ${a.region}`, a.postalCode.trim()].filter(Boolean).join(' ');
  return [a.building, street, city];
}

export const postalAddress = (a: AddressFields = SITE) => addressLines(a).join(', ');

/** Main navigation. "Work with Avian" is the header's call to action, The Close its second. */
export const nav = [
  { href: '/writing', label: 'Writing' },
  { href: '/playbooks', label: 'Playbooks' },
  { href: '/media', label: 'Media' },
  { href: '/speaking', label: 'Speaking' },
  { href: '/coaching', label: 'Coaching' },
  { href: '/about', label: 'About' },
] as const;

/** Portraits (960 × 1200, 4:5). Colour is the face-forward hero; black and white for editorial use. */
export const PORTRAIT = {
  colour: { src: '/people/avian-singh-colour.webp', jpg: '/people/avian-singh-colour.jpg' },
  bw: { src: '/people/avian-singh-bw.webp', jpg: '/people/avian-singh-bw.jpg' },
  width: 960,
  height: 1200,
  alt: 'Avian Singh, in a navy suit and white open-collar shirt, looking at the camera',
} as const;

/** Verified role lines (brief, 2026-12-12). Use these strings; do not paraphrase titles. */
export const ROLES = {
  westridge: 'Founder & CEO, Westridge Holdings Inc.',
  schindler: 'Manager, National & Key Accounts, Schindler (2026–present)',
  alpha: 'Founder and coach, Alpha Training (2020–present)',
} as const;
