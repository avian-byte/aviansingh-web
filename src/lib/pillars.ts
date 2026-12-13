/**
 * The five content pillars (strategy/02-audiences-pillars-voice.md). Each pillar says what it promises, how much of
 * the output it gets, and where demand from it is fulfilled.
 */
export const PILLARS = [
  {
    slug: 'deals',
    name: 'Deals & business',
    short: 'Deals',
    promise: 'How deals close and firms get built, from inside the work.',
    intro:
      'Closing multi-party deals, keeping a pipeline honest, entering new markets, and building Westridge, the firm I founded, in public. General information only: deal enquiries go to Westridge.',
    fulfilment: { label: 'Selling, buying or valuing a business or property? Talk to Westridge.', href: 'westridge' },
  },
  {
    slug: 'systems',
    name: 'Systems & how-to',
    short: 'Systems',
    promise: 'Systems you can install on Monday.',
    intro: 'Building sales teams from zero, hiring, key accounts, sales leadership as system design, and the operating playbooks behind them.',
    fulfilment: { label: 'Building a sales team or commercial system? Tell me about it.', href: '/work-with-avian#consulting' },
  },
  {
    slug: 'performance',
    name: 'High performance',
    short: 'Performance',
    promise: 'Train the body and mind to carry the work.',
    intro:
      'Discipline over motivation, coaching standards, and the minimum effective training for people with full calendars. General information, not medical advice.',
    fulfilment: { label: 'Soccer performance coaching with Alpha Training.', href: '/coaching' },
  },
  {
    slug: 'media',
    name: 'Media & speaking',
    short: 'Media',
    promise: 'Talks, interviews and the ideas behind them.',
    intro: 'Keynotes, panels, podcasts and interviews: topics, formats and recordings as they are published.',
    fulfilment: { label: 'Book a talk, panel or podcast.', href: '/speaking#request' },
  },
  {
    slug: 'life',
    name: 'Life & interests',
    short: 'Life',
    promise: 'The person behind the work.',
    intro: 'Values, the game, style and the things I like. Light, human, and family kept private on purpose.',
    fulfilment: { label: 'The rest of the picture: training, reading and the game.', href: '/life' },
  },
] as const;

export type PillarSlug = (typeof PILLARS)[number]['slug'];
export const pillarSlugs = PILLARS.map((p) => p.slug) as [PillarSlug, ...PillarSlug[]];
export const pillar = (slug: string) => PILLARS.find((p) => p.slug === slug);
