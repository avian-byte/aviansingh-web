# aviansingh.com: plan and status

Updated 2026-12-12. `[x]` done, `[ ]` open (blocker named).

## Scope (Avian, 2026-12-12, final): the one-page business card
"Cutting edge, modern, sophisticated ... a one-page business card ... numbers, not a list of businesses; Alpha is how I
give back; books, high performance and lifestyle are who I am." Home is a single cinematic page: hero (name,
"Dealmaker. Operator. High performer.", portrait), By the numbers (six figures + capabilities, CA$40M footnote),
Giving back (Alpha Training, privacy-rendered clip), Who I am (high performance, top shelf picks → /reading, World Cup,
"Family first."), Contact (speaking, consulting, Alpha, deals & capital → Westridge, LinkedIn). Indexed pages: /,
/reading, /speaking, /contact, /privacy, /terms, /accessibility (`INDEXED_WHEN_CARD`). Everything else (essays,
playbooks, topics, track record, media, coaching, life, about, work-with, start here, now) stays built and reachable
but is out of navigation and the sitemap and noindex (`FLAGS.fullSite` off). No business is named on the card except
Westridge as his title and deal route; Hot Foot Coffee is prepared but hidden. The Close is on hold (Westridge Letter is
the one newsletter; /newsletter redirects). LinkedIn banner v3: brand/linkedin/linkedin-banner-1584x396.png and
-3168x792@2x.png.
## Phase 1: Strategy
- [x] Positioning, platform model (attention → trust → demand; ventures as fulfilment), audiences, five pillars, voice, proof inventory
- [x] Routing framework Avian vs Westridge (topic, audience, intent, compliance, examples, weekly mix, LinkedIn changes)
- [x] Content engine (one long-form → 20+ assets), channel formats, 90-day plan, metrics, proposed scheduled tasks

## Phase 2: Identity
- [x] Wordmark, A/S monogram, lockups (outlined SVG), favicon, apple icon
- [x] Palette and type with contrast rules; tokens.json; brand guide with photography direction
- [x] LinkedIn banner 1584×396, OG template, quote card, carousel cover and slide, story, YouTube thumbnail, podcast cover
- [x] Photography supplied 2026-12-12: office portrait (hero, OG, one-sheet), studio headshot, World Cup (Life), family (About only), coaching clip
- [x] v2 identity "Noir & Brass" (black, ivory, brass; Source Serif display + tracked Archivo), banner, OG and social templates regenerated (docs/BRAND.md)
- [ ] Wide 16:9 hero, working, stage and training shots. **Blocker:** Avian
- [x] Hot Foot Coffee prepared (co-founder, Avian-only crop); hidden on the card (P-18)
- [x] Alpha privacy (no parental consent): field photo removed; coaching clip replaced by a privacy render with every athlete obscured (P-19, P-20)
- [ ] Purge the original coaching clip from git history. Repository private since 2026-12-12. **Blocker:** a coordinated history rewrite (git filter-repo) and force-push when no other session is pushing
- [ ] Eusébio moment (URL, which player). **Blocker:** Avian (P-21)

## Phase 3: Website
- [x] All pages in the brief plus Start here, Track record, Topics hubs (5 pillars + 13 tag hubs), Playbooks, Media hub, Work with Avian router
- [x] The Close: CASL double opt-in, pillar segments, one-click unsubscribe, consent record, welcome email
- [x] Lead forms (consulting, speaking, media, coaching, partnership, contact, playbook) → Attio adapter (tolerant) / outbox; honeypot; rate limit; work without JavaScript
- [x] Deal enquiries routed to Westridge with UTM tags and tracked clicks
- [x] JSON-LD: Person (sameAs), WebSite, Article, BreadcrumbList, ProfilePage; OG/Twitter images per page; sitemap; robots; RSS; manifest
- [x] Security headers (CSP, HSTS, COOP, frame-ancestors, Permissions-Policy); cookieless analytics events
- [ ] `ATTIO_API_KEY`, Resend domain and keys. **Blocker:** lead session / Avian (docs/CRM.md, docs/PUBLISHING.md)

## Phase 4: Content
- [x] 15 essays across Deals, Systems, Performance, Life; each with a framework card and image
- [x] 4 playbooks (lead magnets) with PDFs; speaker one-sheet PDF; bio kits (one-line, short, medium, long)
- [x] Advisory facts integrated (100+ businesses on growth and strategy; capital placement and dispositions); former employers and clients described, not named (Avian, 2026-12-12)
- [x] Life page: high performance, principles, Avian's shelf (33 books in 10 categories, The Art of War and the Bible as musts; Avian delegated the selection), lifestyle photography
- [x] /reading: the full shelf with one-line takeaways, Book ItemList JSON-LD; linked from Life, Home, About and the footer
- [x] Business-card pass: The Close on hold (Westridge Letter CTAs), Media hub hidden, Home reordered, banner and templates regenerated without The Close, bios and playbook PDFs updated
- [x] One-page card (final scope): cinematic Home, secondary pages noindex and out of nav, LinkedIn banner v3 (1x and 2x)
- [x] Story prompts for Avian (docs/STORY_PROMPTS.md)
- [ ] Media items, talks, press, testimonials. **Blocker:** real-world inputs from Avian

## Phase 5: Repo and deploy
- See REPORT.md (/home/claude/aviansingh/REPORT.md) for the repository, Vercel project, domains and DNS records.

## Phase 6: Quality gates
- [x] tsc, ESLint, unit tests, production placeholder guards (source and rendered), Playwright + axe (desktop and mobile), Lighthouse ≥ 95 (all categories, key pages), broken-link crawl
- [ ] Manual screen-reader pass. **Blocker:** human tester
