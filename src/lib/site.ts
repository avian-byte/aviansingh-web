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
    'Avian Singh is a Toronto dealmaker and operator, Founder & CEO of Westridge Holdings, who has consulted on 100+ businesses on growth and strategy. Deals, speaking, Alpha Training coaching, Hot Foot Coffee, and free essays and playbooks.',
  /** CASL sender: the individual who would send The Close (on hold; FLAGS.theClose). */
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

/** The single newsletter: the Westridge Letter, signed up for on the Westridge Insights page. */
export const LETTER = {
  name: 'The Westridge Letter',
  /** The sign-up section's heading anchor on westridge /insights. */
  path: '/insights#letter-title',
  url: (placement: string) => westridgeUrl('/insights#letter-title', `letter-${placement}`),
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

/** Main navigation. "Work with Avian" is the header's call to action, the Westridge Letter its second. */
export const fullNav = [
  { href: '/writing', label: 'Writing' },
  { href: '/playbooks', label: 'Playbooks' },
  { href: '/speaking', label: 'Speaking' },
  { href: '/coaching', label: 'Coaching' },
  { href: '/life', label: 'Life' },
  { href: '/about', label: 'About' },
] as const;

/** One-page card navigation (FLAGS.fullSite off): anchors on Home, plus the shelf and the speaker kit. */
export const cardNav = [
  { href: '/#numbers', label: 'Numbers' },
  { href: '/#giving-back', label: 'Giving back' },
  { href: '/#who', label: 'Who I am' },
  { href: '/reading', label: 'Reading' },
  { href: '/speaking', label: 'Speaking' },
] as const;

/**
 * Portraits supplied by Avian (2026-12-12). next/image serves AVIF/WebP from these JPEG masters at the rendered size.
 * - hero: office portrait (navy suit, burgundy tie), 4:5. Home, Speaking, Start here, OG images, one-sheet, JSON-LD.
 * - studio: studio headshot (grey backdrop, open white shirt), landscape. About and the press kit.
 * - colour / bw: 4:5 crops of the studio headshot, kept for avatars and the headshot downloads.
 * - office: the full-length office portrait (2:3) for press downloads.
 */
export const PORTRAIT = {
  hero: { src: '/people/avian-singh-hero.jpg', jpg: '/people/avian-singh-hero.jpg', width: 832, height: 1040, alt: 'Avian Singh in a navy suit, white shirt and burgundy tie, in an office' },
  studio: { src: '/people/avian-singh-studio.jpg', jpg: '/people/avian-singh-studio.jpg', width: 1248, height: 832, alt: 'Avian Singh in a navy suit and open-collar white shirt against a grey studio backdrop' },
  colour: { src: '/people/avian-singh-colour.webp', jpg: '/people/avian-singh-colour.jpg', width: 960, height: 1200, alt: 'Avian Singh, in a navy suit and white open-collar shirt, looking at the camera' },
  bw: { src: '/people/avian-singh-bw.webp', jpg: '/people/avian-singh-bw.jpg', width: 960, height: 1200, alt: 'Avian Singh, in black and white, in a suit and open-collar shirt' },
  office: { src: '/people/avian-singh-office.jpg', jpg: '/people/avian-singh-office.jpg', width: 832, height: 1248, alt: 'Avian Singh in a navy suit and burgundy tie, in an office' },
} as const;
export type PortraitKind = keyof typeof PORTRAIT;

/** Lifestyle photos (supplied by Avian). The family photo is used once, on About, at his direction (COMPLIANCE P-22). */
export const PHOTOS = {
  worldCupStands: { src: '/photos/world-cup-houston-stands.jpg', width: 840, height: 1120, alt: 'Avian Singh in sunglasses and a red football shirt, looking out over the stands inside the stadium', caption: 'At the 2026 FIFA World Cup in Houston' },
  worldCupBowl: { src: '/photos/world-cup-houston-bowl.jpg', width: 960, height: 1200, alt: 'Avian Singh, seen from behind, walking down to his seat with the stadium bowl and roof ahead', caption: 'At the 2026 FIFA World Cup in Houston' },
  family: { src: '/photos/family-first.jpg', width: 640, height: 800, alt: 'Avian Singh smiling with his wife and their young daughter', caption: 'Family first.' },
} as const;

/** Verified role lines (brief, 2026-12-12). Use these strings; do not paraphrase titles. */
export const ROLES = {
  westridge: 'Founder & CEO, Westridge Holdings Inc.',
  schindler: 'Manager, National & Key Accounts, Schindler (2026–present)',
  alpha: 'Founder and coach, Alpha Training (2020–present)',
} as const;
