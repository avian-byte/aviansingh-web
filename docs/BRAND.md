# Avian Singh: brand system

Tokens: `brand/tokens.json` (mirrored in `src/styles/tokens.json` and `src/app/globals.css`). Assets: `brand/` (run
`npm run brand:assets` to regenerate) and `public/brand/` (what the site serves).

## Idea (v2, 2026-12-12): "Noir & Brass"

**Swagger with substance.** Avian's brief: a best-in-class dealmaker at Harvey Specter level, with the platform
energy of Diary of a CEO, Ryan Serhant, Patrick Bet-David, Codie Sanchez and Hormozi, the swagger of Tom Ford, and the
lifestyle range of fitness, reading, growth and Alpha. "The brand must be me."

v1 (ink, paper, signal orange, heavy uppercase Archivo) read as a high-energy startup. It had the creator-platform
energy but not the closer's composure. v2 keeps the platform mechanics (face-forward hero, numbers up front, one clear
call to action per view, content-led) and moves the surface to luxury-editorial:

- **Black and ivory, one metallic.** Deep black (#0A0A0A) and warm ivory (#F6F1E7) carry 90% of every view; Brass
  (#C9A35C) is the single accent, used like a pocket square: hairlines, the slash in A/S, the italic accent phrase,
  numbers on black. Bronze (#7A5A24) is Brass's accessible twin for small text on ivory.
- **Serif/sans contrast.** Source Serif 4 SemiBold for headlines and numbers, with the accent phrase in italic
  ("Build the team. Close the deal. *Show the work.*"); Archivo for UI, set small, uppercase and wide-tracked like a
  fashion house label. The wordmark moves from Archivo Black to Archivo SemiBold at 0.28em tracking: quieter, more
  tailored, more confident.
- **Cinematic restraint.** The Home hero is black with the office portrait large; 1 px rules instead of 2 px; no
  offset shadows; brass hairline frames around portraits; generous space.

**Distinct from Westridge.** Westridge (the firm) is onyx, ivory, Bodoni, light Inter Tight and bronze: institutional
and quiet. The personal brand now shares the luxury register on purpose (founder and firm read as one family), and is
separated by: a different serif (Source Serif, warmer and more editorial, not Bodoni), a heavier, wide-tracked sans,
a brighter brass accent instead of bronze, face-forward photography, and a louder, first-person, content-led voice.

## Logo

| Asset | File | Use |
|---|---|---|
| Wordmark | `logo/wordmark-ink.svg`, `-paper.svg`, `-signal.svg` | AVIAN SINGH in Archivo SemiBold outlines, tracking 0.28em. Primary signature. |
| Monogram | `logo/monogram-ink.svg`, `-paper.svg`, `-signal.svg`, `-clear-ink.svg` (+ 512 px PNGs) | **A/S**: A and S with a brass slash, on black (primary), ivory or brass. The slash reads as "and": dealmaker / operator / coach. |
| Lockup | `logo/lockup-ink-on-paper.svg`, `lockup-paper-on-night.svg` | Monogram tile + wordmark, for headers, decks, one-sheets. |

Clear space: the height of the S on every side. Minimum size: wordmark 120 px wide; monogram 20 px. Never stretch,
outline, recolour outside the palette, add effects, or set the wordmark in another typeface.

## Colour

Token names are kept from v1 so code needs no rename: `signal` is Brass, `ember` is Bronze.

| Token | Hex | Role | Contrast rule |
|---|---|---|---|
| Ink | #111110 | Text on ivory | 16.8:1 on Paper |
| Paper (ivory) | #F6F1E7 | Background | |
| Night (black) | #0A0A0A | Hero, dark sections, cards, OG | Paper on Night 17.6:1 |
| Signal (Brass) | #C9A35C | The accent: hairlines, italic accent on black, numbers on black, primary buttons on black (ink text) | 8.4:1 on Night; ink on Brass 8.0:1; **never text on Paper (2.1:1)** |
| Ember (Bronze) | #7A5A24 | Small accent text and links on Paper / Chalk | 5.6:1 / 5.1:1 |
| Stone | #5A554C | Secondary text on Paper | 6.6:1 |
| Ash | #ABA597 | Secondary text on Night | 8.1:1 |
| Line / Chalk | #DED6C6 / #ECE5D6 | Hairlines / alternate surface | |

Ratio guide: 90% black and ivory, 8% ink type, 2% brass. One brass moment per view.

## Type

- **Display:** Source Serif 4 600 (hero, h1, h2, numbers), sentence case, tracking −0.02 to −0.03 em; the accent
  phrase in Source Serif 4 italic 400.
- **UI:** Archivo 400/600/700: navigation, labels; buttons uppercase at 0.14 em; eyebrows uppercase at 0.22 em.
- **Text:** Source Serif 4 400/600 and italic: essays, playbooks, leads. 19 px / 1.65, 68-character measure.
- Self-hosted (SIL OFL). Fallbacks: Arial, Georgia.

## Layout and shape

Square corners everywhere. 1 px ink or brass rules; brass hairline frame offset behind portraits. Buttons: black on
ivory, brass on black, uppercase and tracked. No shadows. 1280 px max width; generous section spacing. Motion 160 ms,
off under reduced motion.

## Photography (supplied 2026-12-12)

| Photo | File | Use |
|---|---|---|
| Office portrait, navy suit, burgundy tie | `public/people/avian-singh-hero.jpg` (4:5 crop), `avian-singh-office.jpg` (full) | Primary hero (Home, Speaking, Start here), OG cards, one-sheet, social templates, JSON-LD |
| Studio headshot, grey backdrop, open white shirt | `public/people/avian-singh-studio.jpg` (landscape); `avian-singh-colour/bw.jpg` (4:5 crops) | About, press kit downloads, black-and-white editorial |
| 2026 FIFA World Cup, Houston (two) | `public/photos/world-cup-houston-*.jpg` | Life, About "Outside the work", Home Life band. Cropped to keep tournament marks as context, not branding |
| Family (top frame only) | `public/photos/family-first.jpg` | **Home card only** ("Who I am"), small, caption "Family first." Never in OG, social or anywhere else (COMPLIANCE P-22) |
| Coaching clip (privacy render) | `public/video/alpha-training-session.*` | Coaching page. Athletes pixelated and blurred in every frame, black-and-brass duotone (`scripts/privacy-video.sh`, COMPLIANCE P-19) |
| Hot Foot Coffee booth (Avian-only crop) | `public/photos/hot-foot-coffee-booth.jpg` | Ventures feature on Home and About. The co-founder is never shown (P-18) |
| Field photo with two athletes | none | Removed: no parental consent (P-20). No athlete's face appears anywhere on the site |

Derivation is scripted: `python3 -I scripts/process-photos.py /mnt/user-data/uploads` (originals are never edited).
next/image serves AVIF/WebP at the rendered size.

Still wanted: a wide 16:9 hero with negative space; working shots (meeting without client faces, on stage); training
in kit; Toronto context; a relaxed portrait without a jacket. Style: real, one soft key or available light, graded
neutral-warm; black and white for editorial. Never: heavy filters, cars, cash or props that signal money.

## Social templates (`brand/social/`)

| Template | Size | Use |
|---|---|---|
| `quote-card-1080x1350` | 4:5 | One rule or line from an essay (LinkedIn, Instagram) |
| `carousel-cover-1080x1350` / `carousel-slide-1080x1350` | 4:5 | Framework carousels (PDF on LinkedIn, carousel on Instagram) |
| `story-1080x1920` | 9:16 | Stories and reel covers: new essay, new issue |
| `youtube-thumbnail-1280x720` | 16:9 | Five words maximum, serif with an italic brass line, face right on black |
| `podcast-cover-3000x3000` | 1:1 | "Avian Singh: On the Record" placeholder (only if a show launches; The Close is on hold) |
| `og/og-template-1200x630` | 1.91:1 | The site generates per-page cards in this layout automatically |
| `linkedin/linkedin-banner-1584x396` (+ `-3168x792@2x`) | LinkedIn | v3 card: name, "Dealmaker. Operator. High performer.", three numbers. All text in x 600–1530, y 70–330 (profile photo covers the lower left on desktop and the centre-left on mobile) |

The site also generates a 1080 × 1350 **framework card** for every essay at `/writing/<slug>/framework.png`.

## Voice

See `strategy/02-audiences-pillars-voice.md`. **Swagger with substance**: confident, decisive, a
closer. Short declaratives, a real number behind every claim, opinions labelled, one next step. Never hype, never an
invented claim or an inflated figure, no emoji, no exclamation marks. Former employers and clients are described, not
named (Avian, 2026-12-12).
