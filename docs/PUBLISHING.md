# Publishing and operations

## Domain (aviansingh.com)

The Vercel project `aviansingh-web` has `aviansingh.com` and `www.aviansingh.com` attached. At the registrar:

| Type | Host | Value |
|---|---|---|
| A | `@` | `76.76.21.21` (or the value Vercel shows under Settings → Domains) |
| CNAME | `www` | `cname.vercel-dns.com` |

The apex is primary; `www` redirects to it. When both show "Valid Configuration" in Vercel:
1. Remove `NEXT_PUBLIC_SITE_URL` (or set it to `https://aviansingh.com`) in Vercel and redeploy, so canonicals, the
   sitemap and OG images use the domain.
2. Add the domain property in Google Search Console (DNS TXT), submit `https://aviansingh.com/sitemap.xml`; import into
   Bing Webmaster Tools.

## Email for The Close (Resend)

1. Resend → Domains → add `aviansingh.com` (or a sending subdomain such as `send.aviansingh.com`); copy the DKIM TXT,
   SPF TXT and return-path MX records to the registrar; add `_dmarc` TXT `v=DMARC1; p=none;` with a `rua` mailbox that
   exists. Verify.
2. Create a mailbox for replies (e.g. `avian@aviansingh.com`) and set `RESEND_REPLY_TO`.
3. Create a segment "The Close" and the contact properties `consent_confirmed_at`, `consent_requested_at`,
   `consent_ip_hash`, `consent_request_ip_hash`, `consent_form_url`, `consent_text`, `consent_method`,
   `interest_segments` (all strings).
4. Vercel env: `RESEND_API_KEY`, `RESEND_SEGMENT_ID`, `NEWSLETTER_TOKEN_SECRET` (32+ random characters),
   `LEAD_NOTIFY_TO`. Redeploy. Submit a test sign-up; confirm; check the contact and its properties.

Until then the site runs in stub mode: forms work and record the lead; no email is sent; the playbook PDF is offered on
the thank-you page.

## Weekly essay

1. Draft the essay as JSON (shape: any entry in `content/essays.json`). Facts only from `strategy/02` proof inventory
   or cited public sources; opinion labelled; no invented anecdotes (use `docs/STORY_PROMPTS.md` for Avian's stories).
2. `npm run essays:add -- draft.json`, then `npm test`, `npm run build:production`.
3. Commit, push to `main`; Vercel deploys. The framework image, OG image, RSS and sitemap update automatically.

## Sending an issue of The Close

Issues are assembled as a Resend broadcast **draft** (the proposed scheduled task does this). A human sends it from
Resend after checking: the domain is verified, the footer shows the mailing address and unsubscribe link, every figure is
sourced, no former employer, client, project or counterparty is named, and the CA$40M acquisition always says it was closed as strategic advisor.

## Quality gates (run each; check each exit status)

`npm run typecheck` · `npm run lint` · `npm run test:unit` · `npm run build:production` · `npm run test:e2e` ·
`npm run lighthouse` · `npm run links`.

## Brand assets

`npm run brand:assets` regenerates logos, the LinkedIn banner, OG template and social templates into `brand/` and
`public/brand/` (set `BRAND_OUT` to copy the kit elsewhere).
