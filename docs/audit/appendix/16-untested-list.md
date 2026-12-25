# Appendix to 16: everything without a test, and what the present tests cannot see

This list belongs to [16-TESTING-PLAN.md](../16-TESTING-PLAN.md), chapters 1 to 3 and 13. Chapters 1 to 6 were made with a script over the code (commit 4684151, 24 December 2026). Their statements are **Verified**. Chapter 7 is a **Recommendation**. "Lines" are the lines of the file. Test names such as P1 or B4 are explained in chapter 8 of the plan, finding numbers such as BE-30 in the [register](../FINDINGS-REGISTER.md).

## 1. The 17 test files

All stand under `src/lib/services/`. Together they have 170 checks.

| Test file | Checks | What it checks | What it cannot see |
|---|---|---|---|
| `pricing.test.ts` | 17 | Meter price, night factor, lower and upper price limit | Whether a real listing is limited at all: with Greek place names it is not (BE-16). The limit goes (LEG-02) |
| `pricing.invariants.test.ts` | 4 | 3,000 random price cases stay inside the limits | The same |
| `district-resolver.test.ts` | 4 | English place names lead to a district | Greek, Russian and Turkish names, Coral Bay, Polis, Troodos (BE-16) |
| `whatsapp/parser.test.ts` | 23 | Commands and simple jobs in one line | Normal Greek sentences, weekdays, dates, a price sent alone (BE-30) |
| `whatsapp/voice.test.ts` | 7 | Order of the steps for a voice note, with imitated services | Real sound, real answers, the 15 seconds that the message provider waits |
| `whatsapp/twilio-signature.test.ts` | 7 | The signature of incoming messages | Nothing important is missing |
| `ai/extract.test.ts` | 8 | How the answer of the language model is read | Whether the model understands sentences of real drivers |
| `flight-match/matcher.test.ts` | 9 | Points for a flight and a job that fit | One name says the opposite of its check (QA-03) |
| `flight-match/service.test.ts` | 4 | Suggestions are stored, with an imitated database | On the real structure there are 0 suggestions (BE-24) |
| `peer-handoff/service.test.ts` | 26 | Rules for handing a job over, with an imitated database | On the real structure the first step is refused (BE-29) |
| `concierge/tenant-scope.test.ts` | 7 | Which hotel a person belongs to, with an imitated database | On the real structure hotels cannot be read (BE-03) |
| `heatmap/tiles.test.ts` | 7 | Calculation of the map squares | The map itself always fails (BE-26) |
| `jcc/gateway.test.ts` | 7 | Request and answer of the card gateway | The price is wrong and the plan is never set (BE-19) |
| `jcc/signature.test.ts` | 10 | Signature of the card gateway, by its own rule | Whether the real gateway accepts it. **Needs access** to a test account |
| `tax/compute.test.ts` | 11 | Tax sums from given amounts | There are no amounts: no code ever stores a payment (BE-34) |
| `tax/serialise.test.ts` | 6 | The two export files, CSV and XML | The export is never recorded (BE-34) |
| `unit-econ/model.test.ts` | 13 | A business calculation | It is no part of the product. Only `scripts/run-econ.ts` uses it |

**How much of the services do they run?** 21 of 26 service files run at least partly. Files below 90 percent of their lines: `flight-match/provider.ts` 26, `whatsapp/meter-lookup.ts` 61, `whatsapp/voice.ts` 77, `whatsapp/media.ts` 85, `flight-match/service.ts` 87, `ai/transcribe.ts` 88.

**A warning about this number.** The code for handing a job over reaches 94 percent and still fails at its first step on the real structure. A high share says that lines were run. It does not say that the function works.

## 2. Services without any test: 5 of 26

| File | Lines | Why it matters |
|---|---|---|
| `src/lib/services/whatsapp/handler.ts` | 715 | The whole conversation of the bot, with the wrong times of DB-14 |
| `src/lib/services/whatsapp/replies.ts` | 234 | All answers of the bot, one with a link to a page that does not exist (line 163, FE-19) |
| `src/lib/services/leg-lifecycle.ts` | 184 | Steps of a job. No page and no address uses this file |
| `src/lib/services/counter-offer.ts` | 152 | Price offers. No page and no address uses this file |
| `src/lib/services/jcc/config.ts` | 60 | Settings of the card gateway. A test uses only its type |

## 3. Server addresses without any test: all 24

| Address | Method | Lines | What it does | First test that will cover it |
|---|---|---|---|---|
| `/api/empty-legs` | POST | 192 | Publish a listing | The tests with the letter P |
| `/api/driver-verification` | GET, POST | 115 | Licence application | R1, B9 |
| `/auth/callback` | GET | 51 | Return from the confirmation e-mail | R1 |
| `/api/trusted-drivers` | GET, POST, DELETE | 87 | List of trusted colleagues | Four tests of chapter 7.4 |
| `/api/handoff/propose` | POST | 45 | Offer a job to a colleague | Hide it now (BE-29). Tests when it comes back |
| `/api/handoff/[proposalId]` | POST | 57 | Answer such an offer | The same |
| `/api/handoff/expire-stale` | POST | 42 | Close old offers. Nothing calls it | A9 replaces it |
| `/api/flights/check` | POST | 112 | "Track flight" with calculated times | Remove it (BE-14) |
| `/api/flights/poll` | POST | 85 | Fetch arrivals. Nothing calls it | With the airport module (BE-24) |
| `/api/flight-matches` | GET, POST | 105 | Flight suggestions | With the airport module (BE-24) |
| `/api/heatmap/[z]/[x]/[y]` | GET | 102 | Demand map, always fails | Remove it for the start (BE-26) |
| `/api/subscription/create-checkout` | POST | 58 | Start a card payment | Chapter 7.10 |
| `/api/subscription/webhook` | POST | 121 | News from the payment provider | Chapter 7.10 |
| `/api/subscription/cancel` | POST | 37 | End a plan | Chapter 7.10 |
| `/api/payments/jcc/checkout` | POST | 135 | Cypriot card gateway, start | Keep it switched off (BE-19) |
| `/api/payments/jcc/callback` | POST | 140 | Cypriot card gateway, answer | The same |
| `/api/whatsapp/webhook` | GET, POST | 122 | Incoming WhatsApp messages | Before the bot is switched on (BE-30) |
| `/api/tax/export` | GET | 106 | Tax file | When jobs have amounts (BE-34) |
| `/api/concierge/bookings` | GET, POST | 160 | Hotel bookings | Closed for the start (UX-58). Tests before the first hotel |
| `/api/concierge/matching-legs` | GET | 65 | Listings for a hotel | The same |
| `/api/concierge/quote` | POST | 128 | Price for a hotel guest | The same |
| `/api/concierge/tenants` | GET | 30 | Hotels of a person | The same |
| `/api/admin/tenants` | POST | 137 | Create a hotel | The same |
| `/api/admin/tenants/[id]/members` | POST, DELETE | 137 | Hotel staff | The same |

## 4. Pages without any test: all 43

| Area | Pages and their lines |
|---|---|
| Public (2) | `/` 87, `/pricing` 122 |
| Sign-in and registration (3) | `/auth/login` 128, `/auth/onboarding` 154, `/auth/register` 663 |
| Jobs (4) | `/app/rides` 230, `/app/ride/[id]` 418, `/app/post` 392, `/app/handoff/[legId]` 264 |
| Messages and notices (4) | `/app/messages` 189, `/app/messages/[id]` 166, `/app/notifications` 105, `/app/notifications/preferences` 265 |
| People (4) | `/app/feed` 96, `/app/drivers` 151, `/app/driver/[id]` 201, `/app/profile/trusted-drivers` 179 |
| Account and money (6) | `/app/profile` 193, `/app/profile/verification` 355, `/app/settings` 278, `/app/upgrade` 273, `/app/earnings` 59, `/app/earnings/tax` 204 |
| Airport and map (4) | `/app/airport` 70, `/app/flights` 164, `/app/flights/suggestions` 221, `/app/heatmap` 205 |
| Companies (2) | `/app/fleet` 24, `/app/corporate` 118 |
| Hotels (4) | `/concierge` 193, `/concierge/new` 339, `/concierge/settings` 129, `/concierge/embed/[slug]` 189 |
| Administration (10) | `/admin` 176, `/admin/analytics` 18, `/admin/reports` 28, `/admin/rides` 146, `/admin/subscriptions` 90, `/admin/tenants` 152, `/admin/tenants/[id]` 193, `/admin/tenants/new` 260, `/admin/users` 170, `/admin/verifications` 26 |

**Page parts that run in the browser (14):** `ChatThread` 472, `FleetClient` 341, `AirportQueueClient` 302, `VerificationsClient` 302, `settings/client` 259, `EarningsClient` 203, `ReportsClient` 180, `TenantMembersClient` 168, `AnalyticsClient` 135, `HandoffActions` 70, `DriverSearch` 34, `MarkReadButton` 33, and the two files for search engines, `robots.ts` 14 and `sitemap.ts` 12.

The first suite opens ten of these pages: `/auth/login`, `/app/feed`, `/app/rides`, `/app/ride/[id]`, `/app/post`, `/app/messages`, `/app/profile`, `/app/settings`, `/admin/verifications` and, with test R1, `/auth/register`.

## 5. Everything else without a test

- **Components (10):** `FeedClient` 258, `CommentSection` 145, `LegCard` 126, `Toast` 76, `FollowButton` 71, `RideCard` 71 (used nowhere), `LikeButton` 67, `BottomNav` 55, `Skeleton` 43, `VerifiedBadge` 17.
- **Other library files (9):** `i18n.ts` 186 (used nowhere), `types/empty-leg.ts` 124, `types/messaging.ts` 90, `hooks/useRealtimeLegs.ts` 77, `constants/locations.ts` 62, `constants.ts` 56, `supabase-server.ts` 46, `config/beta.ts` 42 (used nowhere), `supabase-browser.ts` 23.
- **Middleware (1):** `src/middleware.ts` 62. It decides who may open protected pages.
- **Database:** 98 access rules, 17 triggers, 13 own functions, 40 own tables.

## 6. Dead addresses (FE-19)

| Address in the code | Where | What the user sees |
|---|---|---|
| `/app` | `heatmap/page.tsx:183` | The way back from the map leads to an error page |
| `/auth/logout` | `profile/page.tsx:184`, `settings/page.tsx:257` | "Sign Out" does not sign out (BE-06) |
| `/api/settings/vehicle` | `settings/client.tsx:52` | The car is never saved, without a message (QA-12) |
| `/api/settings/preferences` | `settings/client.tsx:80` | No button calls it |
| `/app/rides/<id>` | `whatsapp/replies.ts:163` | The link in an answer of the bot. The right address is `/app/ride/<id>` (BE-30) |

The icon and preview pictures named in `src/app/layout.tsx` and `public/manifest.json` do not exist either. Test L1 finds such faults in one second.

## 7. New tests that have no line in chapter 8 of the plan

| Finding | The test passes only if |
|---|---|
| BE-14, BE-26, UX-58 | The removed pages and addresses ("Track flight", demand map, hotels) cannot be reached |
| BE-24 | One flight and one job that fit give exactly one suggestion, on the real structure of the database |
| BE-30 | The bot finds the last of 1,200 accounts by its phone number |
| BE-32 | Two approved drivers appear in the directory, and the filter for their area finds them |
| BE-34 | After three finished jobs the earnings page shows the same three amounts as the jobs |
