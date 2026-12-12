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
  /** Coaching page clip of a group session (youth athletes, faces mostly away). Off hides it everywhere. P-19. */
  coachingVideo: true,
  /** Field photo of Avian with two athletes (minors, identifiable). Needs parents' written consent first. P-20. */
  coachingFieldPhoto: false,
  /** Hot Foot Coffee on the Ventures strip. Needs Avian's role confirmed. P-18. */
  ventureHotFoot: false,
  /** "Pictured with Eusébio in Toronto, 2010" press moment. Needs the article URL and which player is Avian. P-21. */
  pressEusebio: false,
} as const;

/** Hot Foot Coffee: facts read from the booth signage only (Toronto brand, est. 2023, handheld espresso machine). */
export const HOT_FOOT = {
  name: 'Hot Foot Coffee',
  /** Avian's role, exactly as he confirms it (founder, co-founder, partner...). Empty until confirmed. */
  role: '' as string,
  text: 'A Toronto brand, established in 2023, behind a premium handheld espresso machine: barista-quality espresso on the go.',
  url: 'https://www.hotfootcoffee.com',
  photo: { src: '/photos/hot-foot-coffee-booth.jpg', width: 900, height: 1200, alt: 'Avian Singh and a colleague in Hot Foot Coffee T-shirts at the brand’s trade-show booth' },
} as const;

/** Coaching field photo (minors): ready for when consent is recorded. */
export const FIELD_PHOTO = {
  src: '/photos/alpha-training-field.jpg',
  width: 900,
  height: 1200,
  alt: 'Avian Singh on an artificial-turf field with two of the athletes he coaches',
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

export const showHotFoot = () => FLAGS.ventureHotFoot && HOT_FOOT.role.trim().length > 0;
export const showEusebio = () => FLAGS.pressEusebio && EUSEBIO.url.startsWith('https://') && EUSEBIO.position.trim().length > 0;
