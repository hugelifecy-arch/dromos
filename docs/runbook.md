# Dromos ops runbook

Operator handbook for the parts of Dromos that require external credentials
or explicit enablement. Complements [`cyprus-taxi-technical-spec.md`](./cyprus-taxi-technical-spec.md):
the spec explains the *why* and design; this document is the *do this /
then this / verify that* checklist.

Everything that ships on `main` is safe to deploy — all external-contract
integrations default to dark. This runbook is what you reach for when a
credential lands and you need to flip a switch without regressing anything.
Functions of the app that are not ready have a switch of their own, see §9.

---

## 1. Environment variables at a glance

| Var | Default | Owner | What it controls |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | — (required) | Supabase dashboard | Public Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | — (required) | Supabase dashboard | Anon (RLS-scoped) key for client + middleware |
| `SUPABASE_SERVICE_ROLE_KEY` | — (required) | Supabase dashboard | Service-role key used by cron + webhooks; bypasses RLS |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | ops | Public address of the app. The answers of the WhatsApp bot and the Stripe checkout link to it |
| `STRIPE_SECRET_KEY` | — | Stripe dashboard | Stripe API key (existing flow) |
| `STRIPE_WEBHOOK_SECRET` | — | Stripe dashboard | Stripe webhook signing secret |
| **S11 WhatsApp bot** | | | |
| `WHATSAPP_BOT_ENABLED` | `false` | ops | Master flag for the Twilio webhook at `/api/whatsapp/webhook` |
| `WHATSAPP_DEV_STUB` | `false` | ops | Skip Twilio signature check for local `curl` testing — **never true in prod** |
| `TWILIO_ACCOUNT_SID` | — | Twilio console | Required to fetch voice-note media from Twilio (S12) |
| `TWILIO_AUTH_TOKEN` | — | Twilio console | Used to verify inbound `X-Twilio-Signature` and to auth media fetch |
| `TWILIO_WEBHOOK_URL` | — | ops | Public URL Twilio POSTs to; must match the signature payload exactly |
| **S12 AI extraction** | | | |
| `WHATSAPP_VOICE_ENABLED` | `false` | ops | Master flag for the voice-note branch inside the WhatsApp webhook |
| `OPENAI_API_KEY` | — | OpenAI dashboard | Whisper transcription |
| `ANTHROPIC_API_KEY` | — | Anthropic console | Claude Haiku extraction (prompt cache is on) |
| **S13 flight auto-match** | | | |
| `FLIGHT_MATCH_ENABLED` | `false` | ops | Master flag for `/api/flights/poll` |
| `FLIGHT_MATCH_CRON_SECRET` | — | ops | Bearer token the scheduler sends on the poll endpoint |
| `AVIATIONSTACK_ACCESS_KEY` | — | AviationStack dashboard | Primary arrivals feed |
| **S16 JCC Payments** | | | |
| `JCC_ENABLED` | `false` | ops | Master flag for `/api/payments/jcc/*` |
| `JCC_MER_ID` | — | JCC onboarding | Merchant ID |
| `JCC_ACQ_ID` | — | JCC onboarding | Acquirer ID |
| `JCC_SECRET` | — | JCC onboarding | HMAC-SHA256 signing key |
| `JCC_GATEWAY_URL` | `https://gateway-test.jcc.com.cy/payment/Payment` | JCC | Swap to production URL on go-live |
| `JCC_RETURN_URL` | — | ops | Public URL of `/api/payments/jcc/callback` — must be exact, no trailing slash |
| **S18 Peer-handoff expiry cron** | | | |
| `HANDOFF_EXPIRE_CRON_SECRET` | — | ops | Bearer token the scheduler sends on `/api/handoff/expire-stale`; if unset, the route returns 503 (refuses to run unsecured) |
| **Who runs Dromos (§10)** | | | |
| `OPERATOR_NAME`, `OPERATOR_ADDRESS`, `OPERATOR_PHONE`, `OPERATOR_EMAIL`, `OPERATOR_HOURS` | — | owner | Contact on the start page, on the licence page and in the settings of the app. Public |

Vars not listed here (cookie secrets, NextAuth URLs, etc.) are covered by
the standard Vercel deployment guide.

The addresses for flights, payments and the handoff also need their switch in
the app (§9). While it is off they answer "not found", whatever the variables
above say.

---

## 2. Flipping a sandbox-dark integration on

Every dark integration follows the same pattern. The checklist below is
the common shape; per-integration specifics are in §3–§6.

**Before flipping:**

1. Migrations are already applied on the target Supabase project. `supabase
   db push` covers 001 through 017 (17 files); confirm by listing migrations on
   the dashboard. A file belongs in `supabase/migrations` only after the
   decision to apply it: files there can be applied automatically after every
   change of `main`.
2. All required env vars from §1 are present in the target environment
   (Vercel Preview + Production have separate scopes — set in the one you
   intend to flip).
3. A test payment method / phone number / flight is available for the
   integration's smoke test.

**Flip sequence:**

1. Switch its function on in the app (§9): `flights` for §4, `paidPlans`
   for §5, `earnings` for §6. The WhatsApp bot (§3) has no switch there.
2. Set the integration's feature flag to `true` in the environment.
3. Redeploy (Vercel will not re-read env vars without a redeploy).
4. Hit the integration's smoke-test endpoint (§3–§6) with the test
   identity. Confirm the expected row lands in the right Supabase table.
5. Watch logs for 60 seconds; look for any 500s or signature-verification
   failures.
6. If anything is off, flip the flag back to `false` and investigate —
   DO NOT leave a partially-working integration on.

**Post-flip monitoring** (first 24h): Supabase Studio's "Logs" tab plus the
Vercel function logs. A silent failure mode on any dark integration is an
ops incident, not a code incident.

---

## 3. S11/S12 — WhatsApp bot + voice transcription

**What lights up:** Greek-speaking drivers can send `Λάρνακα → Λεμεσό 18:30 €25`
as text, or a voice note saying the same thing, and a draft leg appears
for them to confirm with ΝΑΙ.

**Flip checklist:**

1. In Twilio console:
   - Create a WhatsApp Business sender (sandbox is fine for pilot).
   - Point its webhook at `https://<your-host>/api/whatsapp/webhook`.
   - Copy the Account SID into `TWILIO_ACCOUNT_SID` and the Auth Token
     into `TWILIO_AUTH_TOKEN`.
   - Copy the webhook URL you just set into `TWILIO_WEBHOOK_URL` —
     **byte-identical**, no query string, no trailing slash. Twilio signs
     the exact URL it POSTed.
2. Set `WHATSAPP_BOT_ENABLED=true`. Leave `WHATSAPP_DEV_STUB` unset /
   `false`. Set `NEXT_PUBLIC_APP_URL` to the public address of the app: the
   answers of the bot link to it.
3. For voice extraction (S12), set `WHATSAPP_VOICE_ENABLED=true` and
   ensure `OPENAI_API_KEY` and `ANTHROPIC_API_KEY` are populated. The
   voice branch also requires the Twilio credentials above to fetch the
   media payload. If the flag is off or any key is missing, text still
   works and voice notes reply with a Greek "voice currently unavailable"
   message (see `voice.ts`).

**Smoke test:**

1. From the pilot driver's phone, send text `Λάρνακα → Λεμεσό 18:30 €25`
   to the bot number.
2. Expect a Greek reply quoting the regulated meter range and asking for
   ΝΑΙ / ΟΧΙ.
3. In Supabase, confirm:
   - `whatsapp_sessions` has a row for the phone number.
   - `whatsapp_draft_legs` has a row with `status='pending_confirmation'`
     and the parsed district pair.
4. Reply ΝΑΙ; expect a row in `empty_legs` (`status='open'`) and the draft
   row flipped to `status='confirmed'`.
5. For voice: send a voice note with the same content; expect the same
   sequence plus an `ai_extractions` cache row.

**Known edge cases:**

- Signature failures after flip usually mean `TWILIO_WEBHOOK_URL` doesn't
  match what Twilio actually POSTed. Common culprits: `http` vs `https`,
  trailing slash, custom port on a local tunnel.
- Voice notes over 25 MB will fail the Whisper upload. The bot replies
  with a Greek "please try a shorter message" per `voice.ts`.

---

## 4. S13 — Flight auto-match

**What lights up:** every 15 minutes a cron hits `/api/flights/poll`,
pulls LCA/PFO arrivals from AviationStack, upserts `tracked_flights`, and
emits suggestions into `flight_leg_matches` for any open empty leg whose
route plausibly feeds an inbound passenger. Drivers see the inbox at
`/app/flights/suggestions`.

**Flip checklist:**

1. In AviationStack dashboard, provision the Starter tier (≥ 10 000
   calls/month). Free tier caps at 100 which is too tight for a 15-min
   cron covering both airports.
2. Copy the access key into `AVIATIONSTACK_ACCESS_KEY`.
3. Mint a long random string and set it as `FLIGHT_MATCH_CRON_SECRET`.
4. Configure the scheduler (Vercel Cron, GitHub Actions, whatever is in
   play) to:
   ```
   POST https://<host>/api/flights/poll
   Authorization: Bearer <FLIGHT_MATCH_CRON_SECRET>
   ```
   every 15 minutes.
5. Switch `flights` on in the app (§9), set `FLIGHT_MATCH_ENABLED=true` and
   redeploy.

**Smoke test:**

1. Manually trigger a poll:
   ```
   curl -X POST https://<host>/api/flights/poll \
     -H "Authorization: Bearer <FLIGHT_MATCH_CRON_SECRET>"
   ```
2. Expect a JSON summary with `flightsUpserted >= 1` and no entries in
   `errors`.
3. In Supabase, confirm `tracked_flights` has fresh rows for both LCA and
   PFO.
4. Log in as a driver with an open Larnaca-origin leg departing in the
   next 2 hours. Visit `/app/flights/suggestions`. Expect at least one
   suggestion card.
5. Accept or dismiss; confirm the match row transitions and that a
   subsequent manual poll does NOT resurrect a dismissed suggestion.

**Known edge cases:**

- AviationStack free tier silently truncates `data[]` after 100 rows per
  call. If you accidentally deploy with the free key, the cron will
  succeed but the suggestion inbox will be sparse.
- The first poll after flip may write 30+ rows into `tracked_flights` in
  one go. This is normal — subsequent polls just update status /
  estimated_arrival.

---

## 5. S16 — JCC Payments

**What lights up:** drivers can pay for Plus/Pro subscriptions in EUR
through JCC instead of Stripe. Hotel tenants can buy concierge seats the
same way.

**Flip checklist:**

1. JCC merchant onboarding (allow 2–4 weeks):
   - Complete the KYC pack with JCC.
   - Receive `MerID`, `AcqID`, and the shared secret via a secure channel.
   - Agree on production vs test URL with your JCC account manager.
2. Set `JCC_MER_ID`, `JCC_ACQ_ID`, `JCC_SECRET` in the environment.
3. Set `JCC_RETURN_URL` to `https://<host>/api/payments/jcc/callback` —
   must exactly match whatever JCC registered as your callback URL.
4. Set `JCC_GATEWAY_URL`:
   - Sandbox: `https://gateway-test.jcc.com.cy/payment/Payment` (default)
   - Production: the URL JCC gave you (typically `gateway.jcc.com.cy`)
5. Switch `paidPlans` on in the app (§9), and `hotels` too if hotel tenants
   shall buy seats. Set `JCC_ENABLED=true` and redeploy.

**Smoke test:**

1. Log in as a test driver. Go to `/app/upgrade`.
2. Select **Monthly** + **JCC · Κύπρος** + **Upgrade to Plus**.
3. Expect a redirect to the JCC hosted page. Use JCC's sandbox test card
   numbers (their documentation lists them per 3DS outcome).
4. Complete the flow; JCC should POST back to
   `/api/payments/jcc/callback`.
5. In Supabase, confirm:
   - `jcc_transactions` row starts as `status='pending'` then flips to
     `succeeded`.
   - `profiles.subscription_tier` updates to `plus`.
6. Try a second time with a declined test card. Expect `status='failed'`
   and the profile tier unchanged.

**Known edge cases:**

- If the JCC callback fires but verification fails, we 401 and persist
  nothing. That's the desired behaviour — JCC will retry, and any
  genuine callback will eventually land. Check that your gateway URL +
  secret match exactly; signature mismatches are almost always a
  mis-configured secret.
- Callbacks are idempotent: a second delivery for the same `OrderID` is
  a no-op. You'll see `already_resolved: true` in the response JSON.
- Yearly billing is Stripe-only in v1 — the JCC path is disabled for
  yearly until we implement the JCC Payment Agreement API for recurring.

---

## 6. S17 — Tax / VAT export

**What lights up:** drivers get a quarterly CSV / XML summary at
`/app/earnings/tax`. No external dependency.

**Flip checklist:**

1. Switch `earnings` on in the app (§9) and deploy. There is no env flag.

**Smoke test:**

1. As a driver with ≥ 1 `ride_payment` in Q1 2026, visit
   `/app/earnings/tax`.
2. Select Year = 2026, Quarter = Q1. Expect totals to populate.
3. Click CSV; expect a download `dromos-tax-2026-q1.csv`. Open it —
   header is two columns, field labels include `Social Insurance (16.6%)
   EUR` and `GESY (4.0%) EUR`.
4. Click XML; expect `dromos-tax-2026-q1.xml`. Root element is
   `<DromosTaxExport schema="placeholder-v1">`. The comment at the top
   explains why.
5. In Supabase, confirm one row per download in `tax_exports`.

**Known edge cases:**

- XML `schema="placeholder-v1"` is deliberate. Do not advertise the XML
  as TAXISnet-ready until ops has reconciled the field map through a
  real filing. Until then, drivers should use the CSV as a reference
  summary to hand to their accountant.
- Rates (`SOCIAL_INSURANCE_RATE`, `GESY_RATE`, `VAT_STANDARD_RATE`,
  `VAT_REGISTRATION_THRESHOLD_EUR`) live in
  `src/lib/services/tax/compute.ts`. Ministry-driven changes are a
  one-file PR, no migration.

---

## 7. Regulatory invariants — check continuously

Two invariants must hold in production at all times. Both have DB-level
CHECKs so any violation is caught at write time, but a nightly audit is
cheap and useful.

| Invariant | Enforcement | Nightly check |
|---|---|---|
| `empty_legs.asking_price <= pricing_ceiling_eur` | CHECK (migration 009) | `select count(*) from empty_legs where pricing_ceiling_eur is not null and asking_price > pricing_ceiling_eur` — must be 0 |
| `concierge_bookings.quoted_price_eur <= pricing_ceiling_eur` | CHECK (migration 014) | `select count(*) from concierge_bookings where pricing_ceiling_eur is not null and quoted_price_eur > pricing_ceiling_eur` — must be 0 |

A non-zero result on either is a **paging incident**, not a warning. The
ceiling is the 2006 Motor Transport Law's legal cap; a violation is
regulatory exposure.

---

## 8. Rollback

Every sprint is a one-line rollback. Flip the relevant flag to `false`
and redeploy; the migration stays applied (migrations are additive and
never drop columns in-sprint).

Exceptions:

- **S10 (Greek copy rewrite)** — not feature-flagged. Revert the
  `i18n.ts` commit if the copy change causes a regression.
- **S14 (heatmap), S15 (concierge), S17 (tax export), S18 (handoff)**: no
  env flag. Switch them off in the app (§9): `demandMap`, `hotels`,
  `earnings`, `handoff`.

If a migration itself needs reverting, that's a proper incident: Supabase
doesn't auto-generate down-migrations, so write the revert SQL by hand
and apply it through the dashboard. Do not `drop` the migration file —
that will desync the tracked history.

---

## 9. Switches in the app

One file says which functions of the app are open:
[`src/lib/config/features.ts`](../src/lib/config/features.ts). It has one
entry for each function, with the pages and server addresses that belong to it.

**Off means:** no menu shows the function, and its addresses answer "not
found" (404) for everybody, also for the office. Its code and its data stay
as they are.

**To bring a function back:**

1. Make it work and try every page of it on a phone. An integration also
   needs its checklist in §3–§6.
2. Set `on: true` in `features.ts` and add its addresses to the open list in
   `features.test.ts`, which stands next to it. The menu entries come back by
   themselves.
3. Take its line out of the table below, run the checks from the README and
   deploy. A switch is a part of the code, not a setting of the environment.

To switch a function off, go the same way back.

**Off now:**

| Switch | Function |
|---|---|
| `airportQueue` | Queue at the airports |
| `demandMap` | Map of the demand |
| `flights` | Arrivals and suggestions for flights |
| `earnings` | Earnings and tax export |
| `hotels` | Portal for hotels, and their page in the office |
| `companyAccounts` | Company accounts |
| `fleet` | Fleet board |
| `handoff` | Handing a leg to a trusted colleague |
| `paidPlans` | Paid plans, payments and the price page |
| `driverDirectory` | Search for drivers (the page of one driver is open). Its badge and its search by district use the licence details, which other drivers cannot open |
| `jobDetails` | Page of one leg, and taking a leg (the list of legs is open) |
| `chat` | Messages between drivers |
| `priceOffers` | Price offers inside the messages |
| `noticeSettings` | Settings for notices |
| `licenceApproval` | Licence applications in the office |
| `reports` | Reported content in the office |
| `oldTrips` | Trips and analytics in the office |
| `callbackForm` | Call-back form on the start page and its list in the office, see §11 |
| `registration` | New accounts: the page for them, and "Sign Up" and Google on the login page, see §10 |

---

## 10. Start page and registration

`/` (Greek) and `/en` (English) say what Dromos is and that it is not open yet.
Whoever has an account can sign in. The app offers no new accounts: the switch
`registration` is off, so `/auth/register` answers "not found" and the login
page shows neither "Sign Up" nor Google.

**Settings outside the code:**

| Where | Setting | Value |
|---|---|---|
| Supabase dashboard, Project Settings, Integrations, GitHub | "Deploy to production" | off |
| Supabase dashboard, Authentication | "Allow new users to sign up" | off while the registration is closed |
| Vercel, environment variables | the five `OPERATOR_*` settings | who runs Dromos, explained in `.env.example` |

The operator data appear in three places: on the start page, on the licence page
of a driver whose application was not accepted, and under "Contact" in the
settings of the app. Without them none of the three names a contact. A change
needs a new build.

**Steps for going live, in this order.** Steps 1 to 5 belong before the merge:

1. Switch "Deploy to production" off. The database project is linked to this
   repository and can apply the files in `supabase/migrations` by itself after
   every change of `main`. This version changes nothing there. From now on a
   file is applied only by hand.
2. Switch "Allow new users to sign up" off. Accounts that exist still sign in,
   and the office can still add one by hand. Tried with a local copy of the
   sign-in service.
3. The owner confirms the sentences in the table below. Change a sentence first
   if it is not true, in both languages, and write the date into
   `START_PAGE_CHANGED` in `src/lib/content/start-page.ts`.
4. Somebody who speaks Greek as first language reads all Greek sentences in
   `src/lib/content/start-page.ts`, also the two that the buttons put into
   WhatsApp, and the one in `src/app/not-found.tsx`. Looking at `/` is not
   enough: the new page is not online yet, and without the operator data a part
   of the sentences is missing.
5. Enter the operator data in Vercel, for "Production". The first four are
   needed, and the phone number must have WhatsApp.
6. Merge. Vercel builds the new version and puts it online by itself. If the
   log of the build says "Contact data are not shown", it names the setting to
   repair. Then build again.
7. Take a real phone. Open `/`, tap both buttons once and the phone number too.
   WhatsApp must open with the right number and the prepared text. Do the same
   on `/en`.
8. Open `/auth/register` and `/pricing`. Both must say "Page not found".
9. Sign in with an account that exists. The settings of the app must show the
   part "Contact". Then sign out.

**Sentences that only the owner can confirm:**

| Sentence | Where | It is true when |
|---|---|---|
| "We open when the legal questions are answered in writing and there are enough jobs." | start page | the owner waits for both |
| Name, address, phone, e-mail and hours | start page, phone and e-mail also in the app | they belong to whoever runs Dromos, and somebody answers there |
| "We use your number only to call you about Dromos. We delete it when you ask, at the latest after 6 months." | start page | somebody deletes the chats in WhatsApp and the contacts in the phone by hand. The automatic deletion in §11 knows only the numbers of the call-back form |
| "A person checks every application by hand. This page shows the result." | licence page | somebody looks for new applications, see below |
| "To change your licence details or to delete your account, call or write to us" | settings of the app | somebody does it, see below |

**What the office does by hand, in the Supabase dashboard:**

- **Check a licence.** The page for it is switched off (`licenceApproval`), and
  no message comes in. The number "Waiting applications" on `/admin` says how
  many wait. In the table `driver_verification` they have the word `pending`. To
  accept, write `approved` into `verification_status`, and in the table
  `profiles` set `is_verified` to true for the same person. To refuse, write
  `rejected`, into `rejection_reason` one sentence for the driver, and set
  `is_verified` to false. The licence page shows the answer at once. Other
  drivers see the badge as long as `is_verified` is true.
- **Change licence details.** Correct them in the same row of
  `driver_verification`. When the driver shall send them again, set
  `is_verified` to false and delete the row: then the form is back.
- **Add an account.** Under Authentication, Users, with a confirmed e-mail
  address and a password. The person signs in and opens `/auth/onboarding` once
  to enter name and phone number.
- **Delete an account.** First delete the pictures from the feed, because they do
  not go with the account: under Storage, `post-images`, the folder that has the
  id of the account as its name. Then delete the account under Authentication,
  Users. The profile, the posts, the legs and the licence details go with it. If
  this is refused, a leg still names the person: empty the field
  `handed_off_from` of that leg in the table `empty_legs`.

**To open the registration again:**

1. The owner decides. The start page names the two conditions.
2. Make `src/app/auth/register/page.tsx` work, or take it out. No page leads
   to it. While new accounts have to confirm their e-mail address, its last
   step does not store the licence details. It also promises an answer within
   24 hours and asks for two photos of the licence.
3. Switch `registration` on as described in §9. "Sign Up" and Google come back
   to the login page by themselves. Google needs its own setting in the Supabase
   dashboard, under Authentication. Without it take the button out.
4. Change the sentences that say "not open yet", and the date in
   `START_PAGE_CHANGED`. They stand on the start page in both languages, in
   `APP_DESCRIPTION` in `src/lib/constants.ts`, with the same words in
   `public/manifest.json`, in the README and at the top of this chapter.
5. Switch "Allow new users to sign up" on, deploy, and make one new account on a
   phone, up to the list of legs.

`/pricing` does not belong to the registration. It opens with `paidPlans`.

---

## 11. Call-back form

**What lights up:** the start page shows a form for a name and a phone number,
and its two buttons lead there instead of to WhatsApp. The office finds the
numbers at `/admin/callbacks`, calls them and deletes them.

**To switch it on:**

1. The owner decides.
2. Try `database/proposed/callback_requests.sql` on a copy of the database. The
   head of the file says how, and it holds the way back.
3. Run the whole file once in the SQL editor of the project. Either everything
   is there afterwards or nothing.
4. Move the file to `supabase/migrations/` with the next free number, for
   example `018_callback_requests.sql`. Change the path in
   `src/lib/services/callback/request.test.ts` and in the comments that name it.
   Change also the head of the file, which still calls it proposed, and the
   number of files in §2 and in the README.

   Before this change reaches `main`, enter the file in the list of applied
   files of the project. Otherwise a tool runs it a second time and stops with
   an error, because the table is there already:
   ```bash
   supabase link --project-ref <project reference>   # after "supabase login"
   supabase migration repair --status applied 018 --remote
   supabase migration list --remote                  # 018 must stand on both sides
   ```
   Tried with version 3.8.0 of the tool and a local database: after the entry
   `supabase db push` has nothing to do. Not tried: the hosted project (`login`,
   `link`, `--remote`) and the service that applies files after a change of
   `main`.
5. Set the operator data in Vercel: the `OPERATOR_*` settings, explained in
   `.env.example`. Without them the page shows no form.
6. Switch `callbackForm` on as described in §9. Also write the date into
   `START_PAGE_CHANGED` in `src/lib/content/start-page.ts`.

**Test it right after the deploy, on a phone:**

1. Press the second button on `/`. The form must have "Έχω δουλειές να δώσω"
   chosen. Send your own number and wait for the thank-you text.
2. Send the same number once more from `/en`.
3. Sign in as administrator. The card "Numbers to call" on the dashboard counts
   your number, and `/admin/callbacks` shows it once, with the details of the
   second time. Tap it to call, press "Called", take that back, then delete it.

**Every day:** somebody must look at the list. The product sends no message when
a number comes in. A red mark shows who has waited longer than two days.

**Somebody wants the number deleted:** press "Delete" at `/admin/callbacks` on
the same day. Delete it also where you noted it for the call.

**Automatic deletion:** a job in the database deletes every night at 03:17 UTC
the rows that are older than 175 days, called or not. So no number stays longer
than six months. Check once a month in the SQL editor that the job ran:
```sql
select status, return_message, start_time
from cron.job_run_details
where jobid = (select jobid from cron.job where jobname = 'delete-old-callback-requests')
order by start_time desc
limit 5;
```
Every night has a line with `succeeded`. `DELETE 3` means that three rows were
deleted.

**A visitor reads "That did not work":** the log of the server says why, without
name and number. The line begins with `Call-back request not sent:`, then
follows the reason, for example:

| Reason | Meaning |
|---|---|
| `busy, too many requests came in` | The brake of the database is on. It ends by itself |
| `answer 404, code PGRST202` | The function is not in the database, see step 3 |
| `no usable answer, TimeoutError` | The database gave no answer within eight seconds |
| `no usable answer, TypeError` | The database cannot be reached, or the connection broke |

**To switch it off again:** call or delete the numbers first, because the list
goes together with the form. Then undo step 6 and deploy. What is still in
the table stays there, and the job deletes it when it is old enough.
