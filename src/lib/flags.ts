/**
 * Publication switches for media and entries that wait on a confirmation from Avian (docs/COMPLIANCE.md P-18 to P-21).
 * Each is one boolean. A unit test checks that every flag which is on has what it needs (the file in public/, the
 * confirmed role or URL), and that the files behind flags that are off are not in public/.
 *
 * The repository is public, so photos that are not cleared are kept out of git entirely: process-photos.py writes
 * them to media/pending/ (gitignored). To publish one, copy it into public/photos/, fill the confirmed details below
 * and turn the flag on.
 */
export const FLAGS = {
  /**
   * Coaching page clip of a group session. No parental consent, so the published file is a privacy render: every
   * athlete (the whole floor region) is pixelated and blurred in every frame, only Avian stays sharp. P-19.
   */
  coachingVideo: true,
  /**
   * Hot Foot Coffee. Role confirmed (co-founder) and the Avian-only crop is prepared, but hidden: the one-page card
   * names no businesses (Avian, 2026-12-12). P-18.
   */
  ventureHotFoot: false,
  /**
   * The full multi-page platform (essays, playbooks, topics, track record, media, coaching, life, work-with, start
   * here, now). Off (Avian, 2026-12-12): the site is a one-page business card plus /reading and /speaking. The pages
   * stay built and reachable, but leave the navigation and sitemap and are marked noindex (INDEXED_WHEN_CARD).
   */
  fullSite: false,
  /**
   * The Close (this site's own newsletter). ON HOLD (Avian, 2026-12-12): the Westridge Letter is the single
   * newsletter, so every sign-up becomes a "Get The Westridge Letter" link and /newsletter redirects. The code stays.
   */
  theClose: false,
  /** The Media hub (video, podcast, shorts). Hidden from navigation and Home until real recordings exist. */
  mediaHub: false,
  /** "Pictured with Eusébio in Toronto, 2010" press moment. Needs the article URL and which player is Avian. P-21. */
  pressEusebio: false,
} as const;

/**
 * Hot Foot Coffee. Facts verified from the brand's own trade-show signage (2026-12-12): based in Toronto, est. 2023,
 * premium handheld espresso machine, Nespresso-pod compatible, double-shot espresso, travel friendly,
 * hotfootcoffee.com. The co-founder is not named or pictured (no consent).
 */
export const HOT_FOOT = {
  name: 'Hot Foot Coffee',
  role: 'Co-founder' as string,
  text: 'A Toronto brand, est. 2023, behind a premium handheld espresso machine: Nespresso-pod compatible, a double shot, built for travel. Barista-quality espresso on the go.',
  url: 'https://www.hotfootcoffee.com',
  photo: { src: '/photos/hot-foot-coffee-booth.jpg', width: 600, height: 800, alt: 'Avian Singh in a black Hot Foot Coffee T-shirt at the brand’s trade-show booth, beside its banner for the premium handheld espresso machine' },
} as const;

/** Press moment. The Yahoo Sports photo itself is never republished; the item links to the article. */
export const EUSEBIO = {
  title: 'Pictured with Eusébio in Toronto, 2010 (Yahoo Sports)',
  outlet: 'Yahoo Sports',
  year: 2010,
  /** The article URL, once Avian supplies it. */
  url: '' as string,
  /** Which of the four youth players is Avian (e.g. "second from left"), once he confirms it. */
  position: '' as string,
} as const;

/** Paths that stay indexed, in the sitemap and in navigation while the site is the one-page card. */
export const INDEXED_WHEN_CARD = ['/', '/reading', '/speaking', '/contact', '/privacy', '/terms', '/accessibility'] as const;
export const isIndexed = (path: string) => FLAGS.fullSite || (INDEXED_WHEN_CARD as readonly string[]).includes(path.split(/[?#]/)[0] || '/');

export const showHotFoot = () => FLAGS.ventureHotFoot && HOT_FOOT.role.trim().length > 0;
export const showEusebio = () => FLAGS.pressEusebio && EUSEBIO.url.startsWith('https://') && EUSEBIO.position.trim().length > 0;
