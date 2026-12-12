# CRM: Attio (shared workspace with Westridge)

aviansingh.com writes leads into the **same Attio workspace** as Westridge. The team was not permitted to change the
Attio data model or records, so the adapter is built to tolerate a workspace that lacks this site's attributes. This
file lists exactly what an admin should create, in order of value.

## Current state

- `ATTIO_API_KEY` is **not set** on the Vercel project. Every lead goes to the outbox: `.data/crm-outbox.jsonl` locally,
  and on Vercel a `[crm:outbox] {...}` line in the runtime logs (Vercel → Project aviansingh-web → Logs). **Until the key
  is set, those log lines are the only record of a lead**, so set the key before promoting the forms.
- No notification emails are sent (`LEAD_NOTIFY_TO` unset, Resend not configured).

## How a lead is written (when the key is set)

1. Upsert the person by email, with the shared routing attributes **and** the brand attributes. If Attio answers 400
   (an attribute does not exist), retry with the shared attributes only, then bare. Nothing is lost: the note carries
   every field.
2. Note on the person, titled `aviansingh.com: <source>`, beginning `Brand: Avian Singh (aviansingh.com)`.
3. `record_source` (select) set to **`Website: aviansingh.com`** if empty; if that option does not exist, the existing
   `Website form` option is used instead.
4. `casl_basis` (select): `Express consent` when The Close box was ticked and confirmed, otherwise `Implied: inquiry
   (6 months)`. Never downgraded.
5. Entry in the list **`avian_singh_leads`** (best effort; logs if missing).
6. Follow-up task assigned to `ATTIO_TASK_ASSIGNEE`, due end of next business day (two for partnerships and general
   contact). Playbook downloads and newsletter sign-ups get no task.

Every `lead_source` value starts with `as-`, so the brand is visible even with only the shared attributes:
`as-consulting-enquiry`, `as-speaking-request`, `as-media-request`, `as-coaching-enquiry`, `as-partnership-enquiry`,
`as-contact-form`, `as-playbook-download`, `as-newsletter`.

`lead_intent` values: `consulting`, `speaking`, `media`, `coaching`, `partnership`, `general`, `playbook:<slug>`,
`newsletter`. Deal enquiries are never collected here (they go to Westridge's own form).

## What an admin should create (Attio → Settings → Objects → People)

| Priority | What | Slug | Type | Options / notes |
|---|---|---|---|---|
| 1 | Select option on the existing **Record source** attribute | `record_source` | select option | **Website: aviansingh.com** |
| 2 | Attribute | `lead_brand` | Text | Written as `Avian Singh (aviansingh.com)`; Westridge leaves it empty (or later writes `Westridge`) |
| 3 | List on People | `avian_singh_leads` ("Avian Singh leads") | List | Add a `lead_stage` status attribute with New, Contacted, Qualified, Booked, Closed won, Closed lost (same as Westridge leads) |
| 4 | Attribute | `newsletter_segments` | Text | Comma-separated pillars chosen on The Close sign-up |
| 5 | Views | People filtered by `lead_source` starts with `as-` | View | "Avian Singh: all leads"; one per intent for speaking/coaching/consulting |

The shared attributes (`lead_source`, `lead_page`, `lead_intent`, `consent_basis`, `utm_*`, `lead_referrer`,
`last_lead_at`) already exist from Westridge's `npm run crm:setup`.

## Turning it on

1. Create the items above (at least 1 and 3).
2. Vercel → aviansingh-web → Settings → Environment Variables: `ATTIO_API_KEY` (Production, sensitive) and
   `ATTIO_TASK_ASSIGNEE` (the same value Westridge uses). Redeploy.
3. Submit one test enquiry on /contact and check the person, note, task and list entry in Attio.
