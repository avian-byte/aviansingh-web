# aviansingh.com: plan and status

Updated 2026-12-12. `[x]` done, `[ ]` open (blocker named).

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
- [ ] Hot Foot Coffee venture (role), coaching field photo (parents' consent), Eusébio moment (URL, which player), coaching clip consent. **Blocker:** Avian (COMPLIANCE P-18 to P-21; switches in src/lib/flags.ts)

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
- [x] Life page: high performance, principles, reading (empty until Avian supplies titles), lifestyle photography
- [x] Story prompts for Avian (docs/STORY_PROMPTS.md)
- [ ] Media items, talks, press, testimonials. **Blocker:** real-world inputs from Avian

## Phase 5: Repo and deploy
- See REPORT.md (/home/claude/aviansingh/REPORT.md) for the repository, Vercel project, domains and DNS records.

## Phase 6: Quality gates
- [x] tsc, ESLint, unit tests, production placeholder guards (source and rendered), Playwright + axe (desktop and mobile), Lighthouse ≥ 95 (all categories, key pages), broken-link crawl
- [ ] Manual screen-reader pass. **Blocker:** human tester
