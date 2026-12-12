# Avian Singh: brand system

Tokens: `brand/tokens.json` (mirrored in `src/styles/tokens.json` and `src/app/globals.css`). Assets: `brand/` (run
`npm run brand:assets` to regenerate) and `public/brand/` (what the site serves).

## Idea

**Name-led, face-forward, high-energy, credible.** The person is the brand (the Hormozi / Serhant model); the ventures
sit underneath. Distinct from Westridge on purpose: Westridge is onyx, ivory, Bodoni, light Inter Tight, bronze and
quiet; Avian Singh is ink, paper and a signal orange, heavy Archivo and an editorial serif, loud where it matters.

## Logo

| Asset | File | Use |
|---|---|---|
| Wordmark | `logo/wordmark-ink.svg`, `-paper.svg`, `-signal.svg` | AVIAN SINGH in Archivo Black outlines, tracking −1%. Primary signature. |
| Monogram | `logo/monogram-ink.svg`, `-paper.svg`, `-signal.svg`, `-clear-ink.svg` (+ 512 px PNGs) | **A/S**: A and S with a signal slash. The slash reads as "and": dealmaker / operator / coach. Avatars, favicon, small spaces. |
| Lockup | `logo/lockup-ink-on-paper.svg`, `lockup-paper-on-night.svg` | Monogram tile + wordmark, for headers, decks, one-sheets. |

Clear space: the height of the S on every side. Minimum size: wordmark 96 px wide; monogram 20 px. Never stretch,
outline, recolour outside the palette, add effects, or set the wordmark in another typeface.

## Colour

| Token | Hex | Role | Contrast rule |
|---|---|---|---|
| Ink | #121211 | Text, dark type | 17.7:1 on Paper |
| Paper | #FAF8F4 | Background | |
| Night | #0C0C0B | Dark sections, cards, OG | |
| Signal | #FF5A1F | The accent: large type, fills, rules, buttons (ink text) | 6.3:1 on Night; ink on Signal 6.0:1; **never small text on Paper** |
| Ember | #B8360E | Small accent text and links on Paper | 5.5:1 |
| Stone | #5F5B54 | Secondary text on Paper | 6.4:1 |
| Ash | #A8A399 | Secondary text on Night | 7.8:1 |
| Line / Chalk | #E6E1D8 / #EFECE6 | Hairlines / alternate surface | |

Ratio guide: 70% Paper or Night, 20% Ink type, 10% Signal. One Signal moment per view.

## Type

- **Display:** Archivo 900 (headlines, hero in uppercase, numbers) and 800 (section heads). Tight tracking (−0.02 to
  −0.035 em), line height 0.9–1.05.
- **UI:** Archivo 400/600: navigation, labels, buttons, forms.
- **Text:** Source Serif 4 400/600 and italic: essays, playbooks, leads. 19 px / 1.65, 68-character measure.
- Self-hosted (SIL OFL). Fallbacks: Arial, Georgia.

## Layout and shape

Square corners everywhere. 2 px ink rules and borders; hairlines 1 px. Cards lift with a signal offset shadow on
hover (no blur). 1280 px max width; generous section spacing. Motion 160 ms, off under reduced motion.

## Photography direction

- **Face-forward, eye contact, natural expression.** Current portraits (colour and black and white, 960 × 1200) set the
  standard: navy suit, white open collar, neutral grey background, soft key light.
- **Needed next (Avian to supply; see REPORT):** (1) a wide hero at 3:2 and 16:9 with negative space on one side for
  type; (2) working shots: whiteboard, a meeting (no client faces or documents), on stage or at a lectern; (3) training
  shots: in kit, on a pitch, coaching (no identifiable minors without written parental consent); (4) Toronto context:
  street, financial district, skyline; (5) a relaxed portrait without a jacket for Life content.
- Style: real, not staged-stock; available light or one soft key; colour graded neutral-warm; black and white for
  editorial and quote cards. Never: heavy filters, lens flare, luxury-signalling props, cars, cash.

## Social templates (`brand/social/`)

| Template | Size | Use |
|---|---|---|
| `quote-card-1080x1350` | 4:5 | One rule or line from an essay (LinkedIn, Instagram) |
| `carousel-cover-1080x1350` / `carousel-slide-1080x1350` | 4:5 | Framework carousels (PDF on LinkedIn, carousel on Instagram) |
| `story-1080x1920` | 9:16 | Stories and reel covers: new essay, new issue |
| `youtube-thumbnail-1280x720` | 16:9 | Five words maximum, face right, signal field |
| `podcast-cover-3000x3000` | 1:1 | "The Close with Avian Singh" (only if a show launches) |
| `og/og-template-1200x630` | 1.91:1 | The site generates per-page cards in this layout automatically |
| `linkedin/linkedin-banner-1584x396` | LinkedIn | Text right of x = 560 so the profile photo never covers it |

The site also generates a 1080 × 1350 **framework card** for every essay at `/writing/<slug>/framework.png`.

## Voice

See `strategy/02-audiences-pillars-voice.md`. Short sentences, real numbers with footnotes, opinions labelled, one
next step. No hype words, no emoji, no exclamation marks.
