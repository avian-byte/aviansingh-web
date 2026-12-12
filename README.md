# aviansingh.com

The personal-brand platform of Avian Singh: **Build the team. Close the deal. Show the work.**
Next.js 15 (App Router) + TypeScript, static generation, zod-validated content in `content/*.json`.

- **Strategy:** `/home/claude/aviansingh/strategy/` (positioning, audiences and pillars, voice, proof inventory,
  routing framework Avian vs Westridge, content engine and 90-day plan).
- **Brand:** `docs/BRAND.md`, `brand/` (logos, tokens, LinkedIn banner, OG and social templates).
- **Compliance:** `docs/COMPLIANCE.md`. **CRM:** `docs/CRM.md`. **Operations:** `docs/PUBLISHING.md`.
- **Story prompts for Avian:** `docs/STORY_PROMPTS.md`.

## Structure

| Area | Where |
|---|---|
| Pages | `src/app/` (home, start-here, about, track-record, writing, topics, playbooks, newsletter, media, speaking, coaching, work-with-avian, contact, now, legal, 404) |
| Content | `content/essays.json`, `playbooks.json`, `media.json`, `proof.json` (testimonials, press, talks: empty until real and consented) |
| Verified facts | `src/lib/proof.ts`, `src/lib/bios.ts`, `src/lib/site.ts` (`ROLES`) |
| Lead routing | `src/lib/forms/handle.ts`, `src/lib/leads/routing.ts`, `src/lib/adapters/crm/` (Attio, tolerant of missing attributes) |
| The Close | `src/lib/forms/newsletter.ts` (CASL double opt-in), `src/lib/adapters/email/` (Resend or stub) |
| Generated media | OG images, framework PNGs, playbook PDFs, speaker one-sheet (all built at deploy) |

## Commands

```
npm run dev                 # local
npm test                    # typecheck + lint + unit tests
npm run build:production    # placeholder guards + build
npm run test:e2e            # Playwright + axe at 1440 and 390 px
npm run lighthouse          # mobile Lighthouse, fails under 95
npm run links               # broken-link crawl
npm run essays:add -- f.json
npm run brand:assets
```

`content/src/` holds the Python sources that seeded the first essays and playbooks (`python3 content/src/build.py`);
from launch, `content/*.json` is the source of truth and new essays go through `npm run essays:add`.

Adapters run in **outbox/stub mode** until `ATTIO_API_KEY` and `RESEND_API_KEY` are set (see docs). Nothing is sent.
