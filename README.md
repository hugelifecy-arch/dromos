# Dromos

Empty-leg marketplace for licensed Cyprus taxi drivers.

> *Γέμισε το άδειο ταξί σου στον δρόμο της επιστροφής.*
> — Fill your empty taxi on the way back.

A driver-to-driver platform: licensed Cyprus taxi drivers post the empty
return segments they were about to drive (e.g. driving back empty after an
airport drop-off at Larnaca / Paphos, or intercity returns between Limassol,
Nicosia, Ayia Napa, Paphos), and another verified driver picks them up.

No commission per leg. No public sign-ups. No passengers register directly —
demand is mediated through licensed drivers and through partner hotel
concierges.

## Status

Pre-launch. Engineering build is well ahead of customer validation; see
[`docs/superpowers/specs/2026-04-26-business-concept-audit.md`](docs/superpowers/specs/2026-04-26-business-concept-audit.md)
for the gap analysis and ranked next-90-days plan. The audit doc is the
right place to start if you are joining the project or evaluating it.

New accounts are not open yet: the registration is switched off. How to open it
again, and how the office adds an account by hand until then, stands in
[`docs/runbook.md`](docs/runbook.md), §10.

## Documentation map

| Doc | Purpose |
|---|---|
| [`docs/cyprus-taxi-empty-leg-strategy.md`](docs/cyprus-taxi-empty-leg-strategy.md) | Business strategy: model, value prop, features, scaling, risks |
| [`docs/cyprus-taxi-technical-spec.md`](docs/cyprus-taxi-technical-spec.md) | Engineering plan + state-of-build mapped to strategy pillars |
| [`docs/runbook.md`](docs/runbook.md) | Ops handbook for dark-flag external integrations and the switches in the app |
| [`docs/superpowers/specs/2026-04-26-business-concept-audit.md`](docs/superpowers/specs/2026-04-26-business-concept-audit.md) | Gap analysis + prioritised next-90-days plan |
| [`docs/cofounder-search.md`](docs/cofounder-search.md) | Cypriot collaborator search: channels, criteria, outreach templates |
| [`docs/90-day-validation-plan.md`](docs/90-day-validation-plan.md) | Tracker for the strategy doc's 90-day customer-validation plan |
| [`docs/regulatory-legal-brief.md`](docs/regulatory-legal-brief.md) | Brief for a Cypriot transport-law legal opinion |
| [`docs/unit-economics.md`](docs/unit-economics.md) | Driver-supply, hotel-SaaS, and seasonal cash-flow model |
| [`docs/demand-channel-decision-brief.md`](docs/demand-channel-decision-brief.md) | B2B-only vs tourist-direct strategic decision |

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Database:** Supabase (PostgreSQL + PostGIS + Auth + Realtime)
- **Payments:** Stripe (international) + JCC Payments (Cyprus domestic, sandbox-dark)
- **Messaging bot:** Twilio Programmable Messaging (WhatsApp + voice, sandbox-dark)
- **Flight data:** AviationStack (sandbox-dark)
- **AI:** Claude (extraction) + OpenAI Whisper (transcription)
- **Maps:** MapLibre + OpenStreetMap (no Mapbox token required)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **i18n:** Greek (default) + English; passenger-facing RU/HE/DE planned

## Switches in the app

Functions that are not ready are switched off in
[`src/lib/config/features.ts`](src/lib/config/features.ts): no menu shows them,
and their addresses answer "not found". What is off now and how to bring a
function back stands in [`docs/runbook.md`](docs/runbook.md), §9.

## Sandbox-dark integrations

External-contract integrations ship dark behind feature flags and flip on
when credentials land. Some also need their switch in the app. See
[`docs/runbook.md`](docs/runbook.md) for the flip checklist per integration.

| Flag | Switch in the app | Sprint | Blocker |
|---|---|---|---|
| `WHATSAPP_BOT_ENABLED` | none | S11 | Twilio account |
| `WHATSAPP_VOICE_ENABLED` | none | S12 | OpenAI + Anthropic API keys |
| `FLIGHT_MATCH_ENABLED` | `flights` | S13 | AviationStack contract |
| `JCC_ENABLED` | `paidPlans` | S16 | JCC merchant account + secret |

## Getting Started

1. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```

2. Fill in your Supabase, Stripe, and (optionally) AI / WhatsApp / JCC
   credentials in `.env.local`. Anything sandbox-dark stays unset; the
   feature flag stays `false`.

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run the Supabase migrations:
   ```bash
   supabase db push
   ```

5. Start the dev server:
   ```bash
   npm run dev
   ```

## Start Page

`/` (Greek) and `/en` (English) say what Dromos is, that it is not open yet,
and how to reach the people behind it. Both use one component and are prepared
at build time.

| What | Where |
|---|---|
| Texts, titles and descriptions in both languages | `src/lib/content/start-page.ts` |
| Layout | `src/components/StartPage.tsx` |
| Who runs Dromos: name, address, phone, e-mail and, not required, hours | the five `OPERATOR_*` settings, see `.env.example` |
| Steps for going live, and the sentences that only the owner can confirm | [`docs/runbook.md`](docs/runbook.md), §10 |

- With the settings, the two buttons open WhatsApp with a prepared text and the
  foot of the page names who runs Dromos.
- Without them the page has no buttons and no foot. The same happens when one
  of the first four is missing or cannot be right; the build log then names the
  setting.
- With the switch `callbackForm` the two buttons lead to a form on the page
  instead of WhatsApp, see [`docs/runbook.md`](docs/runbook.md), §11.
- A change of the settings needs a new build.
- Every sentence must be true on the day it goes online. After a change of the
  texts, write the date into `START_PAGE_CHANGED`: the site map shows it.
- Search engines may show only these two pages. Every answer below `/app`,
  `/admin`, `/auth`, `/concierge`, `/api` and `/j` says "noindex", see
  `next.config.js`. Only the redirect for a slash too many, for example from
  `/app/` to `/app`, can come without it. The address it leads to says it.

## Checks

Run these three before every merge into `main` (Node 22.15 or newer):

```bash
npm test            # runs every src/**/*.test.ts
npm run typecheck   # checks the types, test files are left out
npm run build       # production build
```

A link to a page that does not exist stops the type check and the build.
`npm test` checks all other addresses in the code too, for example of forms and
requests, and that nothing leads to a page that is switched off.

`npm run lint` is not set up yet.

## Project Structure

```
src/
  app/
    page.tsx, en/ - Start page in Greek and English
    pricing/      - Price page, switched off
    auth/         - Login, sign-out, onboarding, sign-in links, registration (switched off)
    app/          - Authenticated driver app (list of legs, post, feed, notifications, profile, …)
    concierge/    - Hotel-tenant portal + embeddable quote widget
    admin/        - Admin dashboard, users, …
    api/          - API routes (empty legs, licence applications, whatsapp webhook, …)
  components/ui/  - Shared UI components
  lib/
    config/       - Switches for the functions of the app
    services/     - Pricing engine, list of legs, flight-match, whatsapp, heatmap, concierge, jcc, tax
    types/        - TypeScript types
    constants/    - Districts, locations, taxi types
    i18n.ts       - Greek / English strings
  middleware.ts   - Login check, "not found" for what is switched off
supabase/
  migrations/     - Database schema (001 to 017)
database/
  proposed/       - Database changes that wait for a decision, not applied
docs/             - Strategy, spec, runbook, audit, supporting briefs
```

## Security

See [SECURITY.md](SECURITY.md) for security policy and best practices.

## Environment Variables

See `.env.example` for all required variables and
[`docs/runbook.md`](docs/runbook.md) for what each one controls.
