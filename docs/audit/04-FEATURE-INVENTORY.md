# 04 Feature inventory

*Which pages and functions exist, and which of them work today? Evidence: repository commit 4684151, structure of the live database (production) read on 24 December 2026, tests in a local copy with invented data ("the copy").*

## 1. In short

1. **Of 121 functions 4 work fully, 35 are broken and 39 are missing.** The others work with faults, work in part, are switched off or could not be tested (chapter 3).
2. **Of 43 pages 1 works fully and 24 are broken.**
3. **What works:** sign-in, publishing a listing, the licence form, community posts, likes, follows, the list of notices.
4. **What does not work is the middle of the product.** After a driver has published, no other driver can see the listing, open it, accept it, chat about it or finish it (BE-01, BE-02, BE-03, UX-02). Behind the first fault of a page waits a second one, so a quick repair is not enough.
5. **No driver can be approved** (BE-08). The licence check and the suspension must be complete before real drivers join (BE-05, details private).
6. **Recommendation, step one: take away what cannot work.** Airport queue, demand map, flights, tax page, upgrade, company and hotel pages (UX-48). Effort: 6 to 12 hours in the first week ([17](17-DEVELOPMENT-ROADMAP.md)). Complete list: [19, chapter 4.1](19-FEATURE-BACKLOG.md).
7. **Step two: repair the middle.** The repair is written and tested in a copy. It is installed only as a complete set and is good for 5 to 10 drivers whom you know ([07, chapter 13](07-BACKEND-AUDIT.md)). You can order it before 4 March 2027. Our advice is to leave it out, because the new core of the app replaces it ([IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md), chapter 6). The large order, the app for all members, comes only after that day.
8. **Many screens hide a failure.** They say "nothing here" although the request failed (FE-03). Probably this is why the project documents call these functions finished (OPS-14).
9. **The office does not help you yet.** Six of its ten pages are broken, two show old figures (BE-17, BE-35).
10. **Money, WhatsApp, AI and flights are not connected.** Production has no key (the password of a service) for any of them.

## 2. How to read this document

Each entry has one of the seven labels of your brief. The label describes what happens with the database as it is in production, not what the code promises.

| Label | Words of your brief | Meaning |
|---|---|---|
| Fully functional | Fully implemented | Does what it promises. Tested |
| Needs improvement | Implemented but requiring improvement | Works in the normal case. A known fault or gap must be closed |
| Partially functional | Partially implemented | One part works, an important part is absent |
| Existing but inactive | Planned but inactive | Code or a table exists, but it is switched off or nothing uses it |
| Broken | Broken | A person can reach it, and it fails |
| Missing | Missing | Does not exist |
| Unable to verify | Unverified due to insufficient access | Needs an account, a key or a service that we did not have |

**How we tested (Verified).** The local copy has the same database structure as production: 406 of 406 objects and 98 of 98 access rules are equal. We called all 34 server addresses as eight people: visitor, driver with a waiting application, person without a licence, two approved drivers, two hotels, administrator. We clicked the main paths in a real browser at phone size. A second AI reviewer tested 38 labels again, and all were right.

**Limits.** The copy has no file storage, no live updates and no keys for payment, WhatsApp, AI or flights. Production was not touched.

**Words.** *Listing*: what a driver publishes today, a free taxi or a job. *After repair*: we removed the first fault in our copy to see what comes next. *Server address* (endpoint): an address that the app calls to read or store data. *Poster*: the person who published the listing. *Office*: the pages for the administrator. *Signature*: the proof of who sent a message. *Web name*: the part of an address that names a hotel.

**Paths.** A path without `src/` starts below `src/app`, a service below `src/lib/services`. A file named without a folder exists only once. The numbers behind the colon are lines.

**Findings.** Numbers such as BE-01 are findings of this audit. Title, priority, hours and solution of each one: [FINDINGS-REGISTER.md](FINDINGS-REGISTER.md).

## 3. Counts per label

| Label | Functions (chapter 5) | Pages (chapter 6) | Server addresses (chapter 7) | Outside services (chapter 10) |
|---|---|---|---|---|
| Fully functional | 4 | 1 | 6 | 0 |
| Needs improvement | 20 | 13 | 6 | 5 |
| Partially functional | 11 | 4 | 1 | 0 |
| Existing but inactive | 8 | 1 | 4 | 4 |
| Broken | 35 | 24 | 12 | 1 |
| Missing | 39 | 0 | 3 | 1 |
| Unable to verify | 4 | 0 | 2 | 4 |
| **Together** | **121** | **43** | **34** | **15** |

Also counted: 33 code modules (chapter 8), 41 database tables and 12 functions (9), 10 switches and scripts (11). The lists overlap, so do not add them.

## 4. Main workflows, from the screen to the database

*Server action*: a small server function that belongs to one page. *Trigger*: a rule that the database runs by itself after a change.

### 4.1 The core path, step by step

Today only steps 1, 2 and 4 work. Step 4 was tested with two test drivers who were already approved.

| Step | Screen | Code and database | What happens today |
|---|---|---|---|
| 1. Create an account | `/auth/login`, "Sign Up" | `auth/login/page.tsx:23-34`, trigger `handle_new_user`, table `profiles` | Works in the copy. Not proven: that the mail reaches strangers (OPS-11). The licence is not mentioned (UX-17) |
| 2. Hand in the licence | `/app/profile/verification` | `POST /api/driver-verification`, table `driver_verification` | Works, state "pending". Photos only by e-mail (UX-17, LEG-08) |
| 3. Approve the driver | `/admin/verifications` | `VerificationsClient.tsx:62-87`, tables `driver_verification`, `profiles` | **Stops.** The list is always empty (BE-08) |
| 4. Publish a listing | `/app/post`, second tab | `POST /api/empty-legs`, `pricing.ts`, `district-resolver.ts`, table `empty_legs` | Works. Afterwards the author cannot find the listing (UX-02, BE-15, BE-16) |
| 5. Find a listing | `/app/rides` | `app/rides/page.tsx:40-53`, from the browser. Asks for a link between `empty_legs` and `profiles` that does not exist | **Stops** (error PGRST200). "No legs available" (BE-02) |
| 6. Open it | `/app/ride/[id]` | `app/ride/[id]/page.tsx:85-93`. Same link, and a column that does not exist | **Stops.** "Page not found" (BE-02) |
| 7. Accept it | button "Claim" | server action `app/ride/[id]/page.tsx:28-39` | **Stops.** Nothing changes, no message (BE-01) |
| 8. Tell the poster | none | trigger `notify_leg_event`, table `notifications` | Works after repair, only inside the app (BE-13) |
| 9. Confirm | button "Confirm" | server action `app/ride/[id]/page.tsx:55-65` | Works after repair (BE-02) |
| 10. Talk | `/app/messages/[id]` | `ChatThread.tsx:151-168`, tables `conversations`, `messages` | **Stops** (error 42P17). The access rules call themselves (BE-03) |
| 11. Drive and finish | no screen | `leg-lifecycle.ts:121-163`, used by nobody | Missing (UX-02) |
| 12. See the income | `/app/earnings` | `app/earnings/page.tsx:17-36`, table `transactions`, function `get_earnings_summary` | **Stops.** Nothing writes the table, the function does not exist (BE-34) |

With the prepared repair the whole way works in a copy, also cancelling and rating. Result: 51 of 51 steps in a browser, exactly one winner in 50 of 50 races between two drivers. Not included: step 12.

### 4.2 The other paths

Only the community works from end to end.

| Path | Screen | Code and database | What happens today |
|---|---|---|---|
| Cancel an agreed job | no button | `leg-lifecycle.ts:97-118`, table `empty_legs` | Called directly it works, but the poster is not told when the driver cancels (QA-18) |
| Make a price offer | chat | `ChatThread.tsx:181-258`, table `counter_offers` | **Stops** (42P17). After repair the price stays the same (BE-28) |
| Hand a job to a colleague | `/app/handoff/[legId]` | `peer-handoff/service.ts:49-255`, table `handoff_proposals` | **Stops** when offering and when accepting (BE-29) |
| Publish by WhatsApp | WhatsApp | `api/whatsapp/webhook/route.ts`, `whatsapp/handler.ts`, tables `whatsapp_sessions`, `whatsapp_draft_legs` | Switched off. In the test it publishes, but one "yes" can create several listings (BE-30) |
| Follow a flight | `/app/flights` | `api/flights/check/route.ts:76-100`, table `flight_watches` | Stores an invented time (BE-14) |
| Suggest a listing for a flight | `/app/flights/suggestions` | `flight-match/service.ts:191-236`, tables `tracked_flights`, `flight_leg_matches` | Never finds anything (BE-24) |
| Book for a hotel guest | `/concierge/new` | `api/concierge/bookings/route.ts:76-160`, table `concierge_bookings` | **Stops** for everybody. After repair stored, but no driver sees it (UX-58) |
| Buy a plan with Stripe | `/app/upgrade` | `api/subscription/create-checkout`, `api/subscription/webhook`, table `subscriptions` | No key. Signed test events work in part (BE-20) |
| Buy a plan with JCC | `/app/upgrade` | `api/payments/jcc/checkout`, `api/payments/jcc/callback`, table `jcc_transactions` | Switched off. In the test: paid, but no plan (BE-19) |
| Change the car | `/app/settings` | `app/settings/client.tsx:48-66` | **Stops.** The address does not exist (QA-12) |
| Post, like, comment, follow | `/app/feed` | `FeedClient.tsx`, `LikeButton.tsx`, `CommentSection.tsx`, `FollowButton.tsx`, tables `feed_...`, `follows` | Works from end to end |
| Create a hotel | `/admin/tenants/new` | `api/admin/tenants/route.ts:48-137`, tables `tenants`, `tenant_members` | Stored. List and detail page stay empty (BE-17) |

## 5. All 121 functions, by area

### 5.1 Public site and account (15)

Sign-in works. Sign-out, password reset and legal pages do not.

| Function | Label | Result |
|---|---|---|
| Landing page | Needs improvement | Opens. Says that every member is verified (`src/app/page.tsx:7-10,37,72`). The app cannot keep this promise today (UX-53, LEG-10) |
| Pricing page | Needs improvement | Opens. "No commission games" stands next to commissions of 15, 8 and 3 percent (`pricing/page.tsx:14,27,43,70`) (BE-18) |
| Create an account with e-mail | Needs improvement | Works in the copy. Not proven: that the confirmation mail reaches strangers. Sign-up is only a switch on the login page (`auth/login/page.tsx:23-34`) (OPS-11, UX-20) |
| Sign in with e-mail | Fully functional | All seven test accounts sign in. A wrong password gives a message, only in English (UX-20) |
| Sign in with Google | Unable to verify | The button exists (`auth/login/page.tsx:39-44`), errors are not shown. We could not see the setting in Supabase (UX-20) |
| Forgotten password | Missing | No link, no page (SEC-20, UX-20) |
| Sign out | Broken | Two buttons call `/auth/logout`, which does not exist (`app/profile/page.tsx:184`, `app/settings/page.tsx:257`). The driver stays signed in (BE-06) |
| Profile step after the first sign-in | Needs improvement | Opens after the confirmation link when no phone number is stored (`auth/callback/route.ts:33-42`). A normal sign-in never leads there. Works, but ignores errors (UX-17, UX-19) |
| Driver registration in three steps | Broken | No page links to it (`auth/register/page.tsx`). With e-mail confirmation on, the last step ends in a database error and stores nothing (UX-17, UX-16) |
| Phone number check | Missing | The app does not confirm the number yet (SEC-20, SEC-24) |
| Delete account, export own data | Missing | Only a link that opens an e-mail (LEG-13) |
| Privacy notice, terms, company details | Missing | `/privacy` and `/terms` do not exist on the live site (LEG-06) |
| Greek, English and Russian screens | Existing but inactive | No file uses the list with Greek and English texts (`src/lib/i18n.ts`). Screens mix both languages. Russian does not exist (FE-14, FE-15) |
| Install on the phone | Partially functional | `public/manifest.json` exists, its icons do not exist on the live site. The small background program (service worker) for alerts and offline use is missing (FE-05) |
| Search engine basics | Needs improvement | `robots.ts` and `sitemap.ts` answer. All pages have the same title, the share picture does not exist (GRO-05, GRO-06) |

### 5.2 Papers and trust (15)

A driver can apply, but nobody can be approved.

| Function | Label | Result |
|---|---|---|
| Licence form in the app | Needs improvement | `/app/profile/verification` checks the fields and stores the application as "pending". A second one is refused (UX-17, UX-21) |
| Upload of licence photos | Broken | The registration uses a storage folder that does not exist (`auth/register/page.tsx:186-213`), so photos are lost without a message. The form in the app asks for them by e-mail (UX-17, LEG-08) |
| Status of the own application | Needs improvement | Shows pending, approved, or rejected with the reason. A rejected driver cannot apply again (UX-21) |
| Approval by the office | Broken | `/admin/verifications` shows 0 applications while 1 is waiting (BE-08) |
| Verified badge | Broken | Approval does not switch it on. Buying the Pro plan does, and the end of the plan removes it (BE-08, SEC-25) |
| Licence check of drivers | Partially functional | The state is stored and shown. The check must be complete before real drivers join (BE-05, details private) |
| End dates of licence, insurance and vehicle papers | Missing | No field for a date, no reminder (LEG-05) |
| Suspend a driver, lift it again | Missing | No field, no button (SEC-38, BE-17) |
| Ratings after a trip | Existing but inactive | Table `reviews` and a calculation from the old ride-sharing model. No screen, nothing writes to it (DB-02, DB-32) |
| Report a person or a listing | Partially functional | A table and an office page exist. No screen has a report button (SEC-38, BE-17) |
| Block a person | Missing | Nothing found (SEC-38) |
| Trusted colleagues | Needs improvement | Adding, listing and removing work, but only with a technical number of 36 characters that no screen shows (UX-50) |
| Directory of drivers | Broken | `/app/drivers` is always empty, although the copy has approved drivers (BE-32) |
| Public profile of a driver | Partially functional | `/app/driver/[id]` shows counters and posts. "Message" leads only to the list of chats (`app/driver/[id]/page.tsx:134`) (UX-12) |
| Follow a driver | Fully functional | Tapped in the browser: stored, counter 1 |

### 5.3 Listings and jobs (26)

The heart of the product has most faults: 8 of these 26 functions are broken, 11 are missing.

| Function | Label | Result |
|---|---|---|
| Publish a free taxi or a job | Needs improvement | Form `/app/post`. A correct listing is stored. A date in the past or the same listing twice is stored as well (BE-15, UX-06) |
| Passenger data in a listing | Partially functional | Name, phone, number of people, wishes. After repair the other driver sees them when the job is agreed. The wishes are read under a wrong name (BE-02, BE-11, UX-08) |
| Price limits from the taxi tariff | Needs improvement | 40 and 90 percent of 18 stored fares, all marked as stand-in figures ("placeholder", `pricing.ts`). Skipped for Greek and many local place names. We found no law that supports the limits. They should go (BE-16, LEG-02) |
| Suggested price | Partially functional | Calculated, but shown only on the hotel page (`concierge/(portal)/new/page.tsx:251`). It should go too (LEG-14) |
| List of open listings | Broken | `/app/rides` always says "No legs available", because the request fails (BE-02) |
| Filters on the list | Broken | From, to, date, type, order (`app/rides/page.tsx:24-75`). Useless while the list fails. The date filter also cuts the day at the wrong hour (BE-02, DB-14) |
| Live refresh of the list | Unable to verify | Each change loads the whole list again (`useRealtimeLegs.ts:23`). The copy has no live update service (PERF-05, SEC-37) |
| Job page | Broken | `/app/ride/[id]` says "Page not found" for every listing. After the first repair still so, after the second one route and seats stay empty (BE-02) |
| Accept a listing (button "Claim") | Broken | Changes nothing and says nothing (`app/ride/[id]/page.tsx:28-39`). A simple repair would let several drivers win the same job (BE-01) |
| Confirm or reject the other driver | Broken | The page does not open. After repair both work (`app/ride/[id]/page.tsx:55-77`), but the screen does not change, and a second tap can undo the agreement (BE-02, UX-03) |
| Edit a listing | Missing | The button exists, its function is empty (`app/ride/[id]/page.tsx:41-44`) (UX-12) |
| Withdraw or cancel a listing | Broken | The page does not open. After repair the state changes, but time and reason are not stored (`app/ride/[id]/page.tsx:46-53`) (QA-18) |
| Start, finish, dispute | Existing but inactive | Written in `leg-lifecycle.ts:121-184`, used by no screen. Called directly it works. A dispute stores no reason (UX-02) |
| Own listings and jobs | Missing | No page. The author of a listing finds it nowhere (UX-02) |
| Price offers in the chat | Broken | Every attempt fails (`ChatThread.tsx:181-258`). After repair "accepted" does not change the price (BE-28) |
| Hand a job to a colleague | Broken | `/app/handoff/[legId]`. Refused when offering and when accepting, also for approved colleagues (BE-29) |
| Listings end by themselves | Missing | Nothing sets the state "expired". Three live listings are still open months after departure (BE-09) |
| Separate lists for free taxis and jobs | Missing | One table and one list for both. For a passenger job the app says that the wrong person gets the money (BE-11, LEG-03) |
| Cover for a booking, wish for a return trip, fleet work | Missing | Three of the five situations of your brief have no form (BE-11) |
| Matching for the way home | Missing | Nothing compares the plan of a driver with the open jobs (BE-12) |
| Saved routes, repeated posting | Missing | Nothing is remembered (UX-07) |
| Regular availability | Missing | Nothing found (BE-12) |
| Protection against duplicates | Missing | No rule in the code or the database (BE-15) |
| Protection against overlapping jobs | Missing | No rule. In a repaired copy one driver took two jobs that overlap (QA-16) |
| Cancellation rules, no-show | Missing | No reason, no deadline, no consequence (UX-02) |
| Old ride-sharing model | Existing but inactive | Tables `rides` and `bookings`. Only office pages still read them (DB-02) |

### 5.4 Community, chat, notices, WhatsApp (13)

The community works, the chat does not.

| Function | Label | Result |
|---|---|---|
| Community posts | Needs improvement | Writing, reading and deleting work (`/app/feed`, first tab of `/app/post`). Deleting does not ask first. Pictures could not be tested (UX-05) |
| Likes | Fully functional | Like and unlike change row and counter |
| Comments | Needs improvement | Stored and counted. The author of the post is not told (BE-13) |
| Chat between two drivers | Broken | "No messages yet", because the request fails. After repair it works, but shows the oldest 50 messages (BE-03, FE-17) |
| List of notices | Fully functional | `/app/notifications` shows the newest 50. "Mark all read" works |
| Creating notices | Partially functional | Six of 14 kinds are never created, two more never arrive. When the driver cancels, the poster is not told (BE-13, QA-18) |
| Settings for notices | Partially functional | Eight switches, reminder time and quiet hours are stored and shown again. No sender reads them (BE-13, UX-38) |
| Alert on the locked phone (push) | Missing | No code (BE-13) |
| SMS | Missing | No code (BE-13) |
| E-mail to drivers | Missing | Only the sign-up mails of the database provider (BE-13, OPS-11) |
| Call the other driver | Missing | The number of the colleague is shown nowhere. The number of the passenger is plain text without a call link (`app/ride/[id]/page.tsx:240-245`) (UX-02) |
| Publish by WhatsApp text | Existing but inactive | Dialogue in Greek and some English, switched off. In the test its own example works, many normal sentences fail, and one "ΝΑΙ" (yes) sent five times creates five listings (BE-30) |
| Publish by WhatsApp voice | Unable to verify | Speech to text and reading by AI services, switched off, needs keys (BE-30, AI-07) |

### 5.5 Airport, flights and map (10)

Nothing here helps a driver today.

| Function | Label | Result |
|---|---|---|
| Airport queue | Broken | `/app/airport`: its table does not exist in production, joining fails without a message. The page should go, it can look like the sale of official places (LEG-07) |
| Track a flight | Broken | `/app/flights` accepts a flight that does not exist and shows an invented arrival time (BE-14) |
| Read flights from a provider | Existing but inactive | For AviationStack, switched off, no key. Tested with an imitation: only the first 100 flights, flights after midnight missed, cancelled ones never seen, no time limit (BE-24) |
| Suggest listings that fit a flight | Broken | 2 flights and 3 fitting listings give 0 suggestions (BE-24) |
| Notice for a late or cancelled flight | Missing | Nothing found (BE-24) |
| Check-in and check-out at the airport | Missing | Nothing except the queue page (LEG-07) |
| Location check with consent | Missing | The app never asks for the location ([07, chapter 10](07-BACKEND-AUDIT.md)) |
| Waiting time and demand forecast at the airport | Missing | Nothing found ([07, chapter 10](07-BACKEND-AUDIT.md)) |
| Map of drop-off places ("heatmap") | Broken | `/app/heatmap`: every request fails, and the page says that there is no activity (BE-26) |
| Map with route, distance and driving time | Missing | Listings store place names without coordinates (BE-16, BE-12) |

### 5.6 Money (10)

No money moves today.

| Function | Label | Result |
|---|---|---|
| Plans and upgrade | Existing but inactive | `/app/upgrade` opens. The button does nothing visible, because no price number is set. The page shows 4.99 and 14.99 euros, JCC would charge 9.99 and 29.99 (BE-18) |
| Payment with Stripe | Unable to verify | Checkout, cancel and event address exist. There is no key (BE-20) |
| Stripe events | Needs improvement | The signature check works. Failed payments are ignored, an unknown price means "free" (BE-20) |
| Payment with JCC | Broken | Switched off. With an invented secret the signature check works, but a paid order gives no plan (BE-19) |
| Commission | Missing | Written in three places, but nothing calculates or collects it (BE-18, LEG-10) |
| Earnings page | Broken | `/app/earnings` always shows 0.00 euros. Its database function does not exist, and no code writes money records (BE-34) |
| Tax file | Partially functional | `/app/earnings/tax` gives a file, always with zeros. The page should go (BE-34, LEG-11) |
| Savings on fuel and empty kilometres | Missing | Nothing found (BE-34) |
| Trial period, promotional codes | Missing | Nothing found ([13](13-MONETIZATION.md)) |
| Invoices and receipts | Missing | Nothing found. Stripe could create them (reported), the JCC code does not (LEG-18) |

### 5.7 Vehicles, fleets and companies (5)

Only the list of own cars works.

| Function | Label | Result |
|---|---|---|
| List of own vehicles | Needs improvement | `/app/fleet`, linked from no page. Adding, changing and "set as active" work, but changing the car in use switches it off (`FleetClient.tsx:83`) (QA-12) |
| Change the car in Settings | Broken | The button calls `/api/settings/vehicle`, which does not exist (`app/settings/client.tsx:52`). Nothing is stored, no message (QA-12) |
| Change districts and language in Settings | Broken | Shown, but locked with "Coming soon". The code behind it calls an address that does not exist (`app/settings/client.tsx:80`) (QA-12, FE-15) |
| Drivers of a fleet, sharing out work | Missing | No table links a driver to a fleet (BE-11) |
| Company accounts | Broken | `/app/corporate`, linked from no page, always says "No Corporate Account". Nothing can create a company (BE-03, BIZ-01) |

### 5.8 Hotels and agencies (6)

Nothing works for a hotel today.

| Function | Label | Result |
|---|---|---|
| Overview of the hotel | Broken | `/concierge`: refused, also for the owner of the hotel (UX-58) |
| Booking for a guest | Broken | Refused. After repair it is stored, but no driver can see it (UX-58) |
| Price quote | Broken | Refused for everybody, also after the first repair (UX-58) |
| Form for the website of a hotel | Broken | `/concierge/embed/[slug]` opens, the quote fails. It would show guests a "regulated" price (UX-58, LEG-16) |
| Settings of the hotel | Broken | Stays at "Loading" (UX-58) |
| Monthly statement for hotels | Missing | Nothing found |

### 5.9 Office (administration) (11)

You can look, but hardly act.

| Function | Label | Result |
|---|---|---|
| Dashboard | Needs improvement | Rides, bookings and income come from old tables. "Active drivers" means approved drivers (BE-35) |
| Applications of drivers | Broken | Always 0. After the first repair the list works (BE-08) |
| People | Partially functional | List, search, filter. No action: no change, no suspension, no link to jobs (BE-17) |
| Listings and jobs | Broken | Reads the old table: "No rides found" while the copy has 46 listings (BE-17) |
| Reports | Broken | "No reports" while 1 exists, also after the first repair (BE-17, SEC-38) |
| Subscriptions | Broken | 0 while 1 exists, also after the first repair (BE-17) |
| Statistics | Needs improvement | Opens. Mostly old tables (BE-35) |
| Create a hotel | Needs improvement | Stored, but the list of hotels stays empty (BE-17) |
| Hotel details and staff | Broken | "Page not found". After repair, adding and removing staff work (BE-17) |
| Disputes, record of decisions, message to all, support questions, promotional codes, data export, maintenance mode | Missing | None of them exists (BE-17, SEC-30) |
| Settings of the platform | Existing but inactive | Table `platform_config` holds commission and prices. No code reads it (DB-31) |

### 5.10 Technical foundation (10)

The app runs, but nothing warns you when it breaks.

| Function | Label | Result |
|---|---|---|
| Login guard for pages | Needs improvement | `src/middleware.ts`: visitors go to the login page, a driver who opens `/admin` goes to the feed. After signing in nobody reaches the page they wanted (FE-20, FE-06) |
| Access rules in the database | Needs improvement | 98 rules. They need tightening before real drivers join ([09](09-SECURITY-PRIVACY.md), details private) |
| Pages for errors and loading | Needs improvement | They exist. "Try Again" helped in 0 of 11 cases after a lost file (FE-07) |
| Scheduled jobs | Missing | Two addresses wait for a caller, nothing calls them (BE-09) |
| Automatic tests | Partially functional | 17 files, 170 checks, only for calculations. All pass, no command runs them. Of the 31 tests for the main paths 3 pass today, 19 with the prepared repair (QA-01, QA-02, QA-03) |
| Check before a change goes online | Missing | None (OPS-01) |
| Error reports | Missing | 16 places write to the console, 8 of them in the browser of the driver, where nobody reads them (OPS-10, BE-36) |
| Usage statistics | Missing | No tool (GRO-07, BE-35) |
| Limits for repeated requests | Missing | Must be set up before real drivers join (SEC-22, details private) |
| Rebuild the database from the repository | Broken | Of the 17 files 007 and 014 stop on an empty database, 015 as a consequence (OPS-02) |

## 6. Route map: all 43 pages

"Nowhere": no link leads there, one must type the address.

**For everybody: 6 pages**

| Page | Linked from | Label | What happens |
|---|---|---|---|
| `/` | start | Needs improvement | Opens (UX-53) |
| `/pricing` | landing page | Needs improvement | Opens, contradicts the app (BE-18) |
| `/auth/login` | landing page, prices | Needs improvement | Works, no way back for a forgotten password (UX-20) |
| `/auth/register` | nowhere | Broken | Last step fails (UX-17) |
| `/auth/onboarding` | confirmation link, profile | Needs improvement | Works, ignores errors (UX-19) |
| `/concierge/embed/[slug]` | website of a hotel | Broken | Opens, quote fails (UX-58) |

**After signing in: 24 pages**

| Page | Linked from | Label | What happens |
|---|---|---|---|
| `/app/feed` | bottom bar, after login | Needs improvement | Works (UX-05) |
| `/app/rides` | bottom bar | Broken | Always empty (BE-02) |
| `/app/ride/[id]` | list, notices | Broken | "Page not found" (BE-01, BE-02) |
| `/app/post` | bottom bar, feed | Needs improvement | Works, opens on the wrong tab (UX-06) |
| `/app/messages` | bottom bar | Broken | "No messages yet" (BE-03) |
| `/app/messages/[id]` (members of the chat) | chat list | Broken | "Page not found" (BE-03, FE-17) |
| `/app/notifications` | feed | Fully functional | Works |
| `/app/notifications/preferences` | settings | Partially functional | Stores, nobody reads it (BE-13) |
| `/app/profile` | bottom bar | Needs improvement | Works, "Sign Out" does not (BE-06, UX-12) |
| `/app/profile/verification` | profile | Needs improvement | Works, photos by e-mail (LEG-08) |
| `/app/profile/trusted-drivers` | profile, hand-over | Needs improvement | Works with a technical number (UX-50) |
| `/app/driver/[id]` | feed, profile | Partially functional | Opens, "Message" is a dead end (UX-12) |
| `/app/drivers` | feed | Broken | Always empty (BE-32) |
| `/app/airport` | profile, flights | Broken | Table missing (LEG-07) |
| `/app/flights` | feed | Broken | Invented times (BE-14) |
| `/app/flights/suggestions` | flights | Broken | Always empty (BE-24) |
| `/app/heatmap` | feed, profile | Broken | Every request fails (BE-26) |
| `/app/earnings` | profile | Broken | Always zero (BE-34) |
| `/app/earnings/tax` | earnings | Partially functional | File with zeros (LEG-11) |
| `/app/fleet` | nowhere | Needs improvement | Works, one harmful fault (QA-12) |
| `/app/corporate` | nowhere | Broken | "No Corporate Account" (BE-03) |
| `/app/upgrade` | profile | Existing but inactive | Opens, button without effect (BE-18) |
| `/app/settings` | profile | Broken | Nothing can be stored (QA-12) |
| `/app/handoff/[legId]` (driver of the job) | job page | Broken | Opens after repair, sending is refused (BE-29) |

**Hotel area (data only for hotel staff): 3 pages**

| Page | Linked from | Label | What happens |
|---|---|---|---|
| `/concierge` | hotel area | Broken | Data refused (UX-58) |
| `/concierge/new` | hotel area | Broken | Form opens, sending is refused (UX-58) |
| `/concierge/settings` | hotel area | Broken | Stays at "Loading" (UX-58) |

**Office (administrator): 10 pages**

| Page | Linked from | Label | What happens |
|---|---|---|---|
| `/admin` | nowhere | Needs improvement | Works, old figures (BE-35) |
| `/admin/verifications` | menu | Broken | Always 0 (BE-08) |
| `/admin/users` | menu | Partially functional | List without actions (BE-17) |
| `/admin/rides` | menu | Broken | Old table, empty (BE-17) |
| `/admin/reports` | menu | Broken | Always "No reports" (BE-17) |
| `/admin/subscriptions` | menu | Broken | Always 0 (BE-17) |
| `/admin/analytics` | menu | Needs improvement | Works, old figures (BE-35) |
| `/admin/tenants` | menu | Broken | "No tenants yet" (BE-17) |
| `/admin/tenants/new` | list of hotels | Needs improvement | Stores the hotel (BE-17) |
| `/admin/tenants/[id]` | list of hotels | Broken | "Page not found" (BE-17) |

Not counted: `robots.txt`, `sitemap.xml`, the "not found" page, two error pages and nine loading screens. The back arrow of the demand map leads to `/app`, which has no page (`app/heatmap/page.tsx:183`, FE-19).

## 7. Server addresses (endpoints)

31 exist, in 24 files. The code names 3 more that do not exist. **Results:** "all" includes visitors. Where "all" is not written, a visitor got 401, and the result belongs to the seven others of chapter 2. 200 to 202 mean done, 400 wrong input, 401 not signed in, 403 not allowed, 404 not found, 409 already there, 500 and 503 server fault.

| Method and address | Who may call it | What it does and checks | Result | Label |
|---|---|---|---|---|
| POST `/api/empty-legs` | drivers | Stores a listing. Impossible values are not refused: date in the past, equal or empty places, more passengers than seats | approved driver 201 | Needs improvement (BE-15, BE-16) |
| GET `/api/driver-verification` | signed in | Own application | 200 | Fully functional |
| POST `/api/driver-verification` | signed in | Stores an application. Checks number, district, type, plate, seats, year. Text in "seats" gives a raw database error | first 201, second 409, wrong values 400 | Needs improvement (SEC-26) |
| GET `/api/trusted-drivers` | signed in | Own list | 200 | Fully functional |
| POST `/api/trusted-drivers` | signed in | Adds a colleague | 200, oneself 400 | Needs improvement (UX-50, SEC-26) |
| DELETE `/api/trusted-drivers` | signed in | Removes a colleague | 200 | Fully functional |
| POST `/api/handoff/propose` | driver of the job | Offers the job to a colleague | 400, also when everything is correct | Broken (BE-29) |
| POST `/api/handoff/[proposalId]` | one of the two drivers | Accept, decline, cancel | unknown offer 400. Accepting is always refused, the other two work | Broken (BE-29) |
| POST `/api/handoff/expire-stale` | a timer | Ends old offers | all 503 without a stored secret, wrong secret 401, right one 200 | Existing but inactive (BE-09) |
| GET `/api/flight-matches` | signed in | Own flight suggestions | 200, always empty | Broken (BE-24) |
| POST `/api/flight-matches` | signed in | Accepts or rejects a suggestion | 200 "accepted", although nothing is stored | Broken (FE-03, BE-24) |
| POST `/api/flights/check` | signed in | Stores a flight with an invented time | 200, wrong date 500 | Broken (BE-14) |
| POST `/api/flights/poll` | a timer | Reads flights, builds suggestions | switched off: all 200 "skipped" | Existing but inactive (BE-24) |
| GET `/api/heatmap/[z]/[x]/[y]` | signed in | Map data, zoom 6 to 14 | 500 | Broken (BE-26) |
| GET `/api/tax/export` | signed in | File for one quarter | 200, amounts always zero | Partially functional (BE-34) |
| GET `/api/whatsapp/webhook` | everybody | Sign of life | all 200 | Fully functional |
| POST `/api/whatsapp/webhook` | Twilio | Dialogue of the bot. Checks the signature | switched off: all 200, empty answer. Switched on: no or wrong signature 403 | Existing but inactive (BE-30) |
| POST `/api/payments/jcc/checkout` | signed in, for hotels the owner | Prepares a payment. Checks kind, plan, 1 to 1,000 seats | switched off: all 202 "skipped". Switched on: unknown plan 400 | Existing but inactive (BE-18, BE-19) |
| POST `/api/payments/jcc/callback` | JCC | Stores the result of a payment. Checks signature and order number | switched off: all 200 "skipped". Switched on: wrong signature 401, unknown order 404 | Broken (BE-19) |
| POST `/api/subscription/create-checkout` | signed in | Opens the Stripe checkout | 500 without a connection to Stripe | Unable to verify (BE-20) |
| POST `/api/subscription/cancel` | signed in | Ends a plan at the end of its period | 400 "No active subscription" | Unable to verify (BE-20) |
| POST `/api/subscription/webhook` | Stripe | Stores changes of a plan. Checks the signature | all 400 without a signature, signed test events 200 | Needs improvement (BE-20) |
| GET `/api/concierge/bookings` | hotel staff | Bookings of the hotel | all 403, also the hotel | Broken (UX-58) |
| POST `/api/concierge/bookings` | hotel staff | Stores a booking. Checks name, places, time, price limits | all 403, also the hotel | Broken (UX-58) |
| GET `/api/concierge/matching-legs` | hotel staff | Listings that fit a guest | all 403, also the hotel | Broken (UX-58) |
| POST `/api/concierge/quote` | hotel staff, everybody with the web name of a hotel | Price quote | all 404 with the web name, all 403 with the hotel number | Broken (UX-58) |
| GET `/api/concierge/tenants` | signed in | Own hotels | 403, also the hotel | Broken (UX-58) |
| POST `/api/admin/tenants` | administrator | Creates a hotel. Checks name, type, web name, district, e-mail | administrator 201, others 403 | Fully functional |
| POST `/api/admin/tenants/[id]/members` | administrator | Adds hotel staff by e-mail. The page shows the person only after a reload | administrator 201, twice 409, others 403 | Needs improvement (BE-17) |
| DELETE `/api/admin/tenants/[id]/members` | administrator | Removes hotel staff | administrator 200, others 403 | Fully functional |
| GET `/auth/callback` | link in the e-mail | Ends the sign-in | without a code all go to the login page, without an explanation | Needs improvement (FE-20) |
| POST `/auth/logout` | button "Sign Out" | Does not exist | all 404 | Missing (BE-06) |
| POST `/api/settings/vehicle` | button in Settings | Does not exist | all 404 | Missing (QA-12) |
| POST `/api/settings/preferences` | no button calls it | Does not exist | all 404 | Missing (QA-12) |

**Most screens do not use these addresses.** The browser speaks directly with the database: the code contains 219 database calls in 64 files, the addresses included. That is normal for this kind of system, but then every access rule must be right ([09](09-SECURITY-PRIVACY.md)). 38 of the 219 calls cannot work with the present database (BE-21).

## 8. Code modules in `src/lib`

Here paths start below `src/lib`. What to do with each service: [07, chapter 3](07-BACKEND-AUDIT.md).

- **Fully functional (5)**
  - `services/pricing.ts`: calculates the price limits as written. The rule itself should go (LEG-02)
  - `services/heatmap/tiles.ts`: map squares to coordinates
  - `services/whatsapp/twilio-signature.ts`: refuses wrong signatures
  - `services/jcc/config.ts`: reads the JCC settings
  - `supabase-browser.ts` with `supabase-server.ts`: connection to the database
- **Needs improvement (11)**
  - `services/district-resolver.ts`: place to district. 13 of 20 test names are not recognised (BE-16)
  - `services/flight-match/matcher.ts`: gives points. No listing can ever fall below the limit (BE-24)
  - `services/whatsapp/parser.ts`: reads place, time and price. Normal sentences fail (BE-30)
  - `services/whatsapp/replies.ts`: texts of the bot. Recommends words that it does not understand, wrong link (BE-30)
  - `services/whatsapp/meter-lookup.ts`: reads the tariff. A database error counts as "no tariff" (FE-03)
  - `services/ai/cache.ts`: keeps answers, also short failures (BE-36)
  - `services/tax/compute.ts`: tax rates of 2024, quarters cut at the wrong hour (LEG-11, DB-14)
  - `services/unit-econ/model.ts`: business calculation, used by a script. Counts with 19 and 29 euros, the app shows 4.99 and 14.99 (BE-18)
  - `constants.ts`: prices and commission. JCC has its own prices (BE-18)
  - `constants/locations.ts`: districts, taxi types and 20 places. Nobody uses the places, 3 of them give no district (BE-16)
  - `types/empty-leg.ts`, `types/messaging.ts` and `src/types/database.ts`: tables described by hand. They do not match the database (BE-21)
- **Partially functional (1)**
  - `services/tax/serialise.ts`: the simple table file (CSV) works. The XML form is a placeholder (BE-34)
- **Existing but inactive (6)**
  - `services/leg-lifecycle.ts`: all steps of a job, used by nobody. The job page has its own version (BE-41)
  - `services/counter-offer.ts`: price offers, used by nobody. The chat has its own version (BE-28)
  - `config/beta.ts`: switch "everything is free", used by nobody (BE-18)
  - `i18n.ts`: Greek and English texts, used by nobody (FE-14)
  - `services/flight-match/provider.ts`: reads AviationStack or an imitation (BE-24)
  - `services/whatsapp/handler.ts`: dialogue of the bot (BE-30)
- **Broken (3)**
  - `services/peer-handoff/service.ts`: hands a job over. Refused at both ends (BE-29)
  - `services/flight-match/service.ts`: stores flights. Never finds a suggestion (BE-24)
  - `services/concierge/tenant-scope.ts`: finds the hotel of a person. Always "no hotel" (BE-03, UX-58)
- **Unable to verify (7)**
  - `services/whatsapp/media.ts`: loads a voice file from Twilio (BE-36)
  - `services/whatsapp/voice.ts`: voice message to listing (BE-30)
  - `services/ai/transcribe.ts`: speech to text (OpenAI)
  - `services/ai/extract.ts`: text to fields (Anthropic)
  - `services/jcc/gateway.ts`: payment form (BE-19)
  - `services/jcc/signature.ts`: signs and checks. A comment in the file says that the order of the fields "needs JCC confirmation" (BE-19)
  - `hooks/useRealtimeLegs.ts`: live refresh. The second half is unused (PERF-05)

## 9. Database tables and functions

40 tables exist in production, one more only in the code. Fields, links and our decision for each table: [08](08-DATABASE-AUDIT.md).

- **Fully functional (6)**
  - `admin_users`: who is administrator
  - `trusted_driver_links`: trusted colleagues, in one direction
  - `feed_posts`, `feed_likes`, `feed_comments`, `follows`: community
- **Needs improvement (5)**
  - `profiles`: one row per person (BE-08)
  - `driver_verification`: licence applications, without end dates (LEG-05)
  - `empty_legs`: listings of both kinds in one table (BE-01, BE-11)
  - `regulated_meter_rates`: 18 placeholder fares. The pair Paphos and Famagusta is missing (BE-16)
  - `vehicles`: own cars (QA-12)
- **Partially functional (4)**
  - `notifications`, `notification_preferences`: no sender reads the settings (BE-13)
  - `reported_content`: reports, but no driver can write one (SEC-38)
  - `subscriptions`: one row per person, no price, no history (BE-20)
- **Existing but inactive (13)**
  - `rides`, `bookings`, `reviews`: old ride-sharing model (DB-02)
  - `transactions`: money records. Nothing writes them (BE-34)
  - `corporate_accounts`: companies (BE-03)
  - `airport_queue_listings`: older airport queue (LEG-07)
  - `tracked_flights`: flights from a provider (BE-24)
  - `jcc_transactions`: JCC payments (BE-19)
  - `platform_config`: commission and prices (DB-31)
  - `whatsapp_sessions`, `whatsapp_draft_legs`, `whatsapp_messages`: bot (BE-30)
  - `ai_extractions`: stored answers of the AI (BE-36)
- **Broken (12)**
  - `conversations`, `conversation_participants`, `messages`: chat (BE-03)
  - `counter_offers`: price offers (BE-28)
  - `handoff_proposals`: handing a job over (BE-29)
  - `corporate_members`: people of a company (BE-03)
  - `tenants`, `tenant_members`, `concierge_bookings`: hotels (BE-03, UX-58)
  - `flight_watches`: invented times (BE-14)
  - `flight_leg_matches`: always empty (BE-24)
  - `tax_exports`: a record that is never stored (BE-34)
- **Missing (1)**
  - `airport_queue`: in the code, not in production (LEG-07)

**12 functions inside the database**

- **Fully functional (4)**
  - `handle_new_user`: creates the profile after sign-up
  - `update_updated_at_column`: date of the last change
  - `update_post_likes_count`, `update_comments_count`, `update_follow_counts`: counters, counted as one
  - `rls_auto_enable`: helper of the provider that switches access rules on for new tables. Not in the repository
- **Needs improvement (3)**
  - `create_conversation_on_claim`: opens a new chat for every new acceptance (BE-03)
  - `set_active_vehicle`: only one active car (QA-12)
  - the function behind the statistics page: counts mostly old tables (BE-35)
- **Partially functional (1)**
  - `notify_leg_event`: notices for accepted, confirmed, rejected, cancelled. Only in English, without time and price (BE-13, QA-18)
- **Existing but inactive (2)**
  - `update_profile_rating`, `update_seats_on_booking`: old model (DB-32, DB-02)
- **Broken (1)**
  - `heatmap_drop_density`: stops with "column reference is ambiguous" (BE-26)
- **Missing (1)**
  - `get_earnings_summary`: in the code and in migration 007, not in production (BE-34)

## 10. Outside services

Five work with a known fault, none without.

| Service | Label | Result |
|---|---|---|
| Supabase, database | Needs improvement | Works. The free project went to sleep (OPS-05, OPS-06) |
| Supabase, sign-in and confirmation mails | Needs improvement | Works in the copy. Delivery to strangers is not proven (OPS-11) |
| Supabase, storage for licence photos and pictures | Broken | The code uses a folder name that does not exist (UX-17) |
| Supabase, live updates of list, chat and queue | Unable to verify | The copy has no such service (SEC-37) |
| Google sign-in | Unable to verify | Setting not visible to us (UX-20) |
| Vercel, hosting | Needs improvement | Works. The plan is for private, non-commercial use (reported, OPS-07) |
| Stripe, card payments | Existing but inactive | No key. Signed test events work in part (BE-20) |
| JCC, card payments in Cyprus | Existing but inactive | No contract data (BE-19) |
| Twilio, WhatsApp bot | Existing but inactive | No account data (BE-30) |
| OpenAI, speech to text | Unable to verify | No key ([15](15-AI-AUTOMATION.md)) |
| Anthropic, text to listing | Unable to verify | No key ([15](15-AI-AUTOMATION.md)) |
| AviationStack, flights | Existing but inactive | No key. Nobody has confirmed that it covers Larnaca and Paphos (BE-24) |
| OpenStreetMap, pictures of the map | Needs improvement | Free public server without a promise (reported, OPS-15) |
| DiceBear, drawn profile pictures | Needs improvement | Receives the full name of the person (SEC-27) |
| Push, SMS, e-mail, error reports, statistics | Missing | Not connected (BE-13, OPS-10) |

## 11. Switches and scripts

A switch (feature flag) turns a function on or off without new code. Four are settings of the server, the fifth stands in the code. There is no switch per driver and no page for them. A change needs a new publication.

- **Existing but inactive (5):** `WHATSAPP_BOT_ENABLED`, `WHATSAPP_VOICE_ENABLED`, `FLIGHT_MATCH_ENABLED` and `JCC_ENABLED` are off in production. `BETA_MODE` (`src/lib/config/beta.ts:6`) is on and should make everything free, but no file reads it (BE-18).
- **Fully functional (2):** `npm run dev`, `build` and `start`, `npx tsx scripts/run-econ.ts` (prints three business scenarios).
- **Needs improvement (1):** `npm run smoke`, a quick check after a release, reports success on a copy where nobody can use the marketplace (QA-04).
- **Partially functional (1):** the test files `src/**/*.test.ts` pass, but no command runs them (QA-03).
- **Broken (1):** `npm run lint`, the check of the code style, was never set up (OPS-03).

## 12. Settings (environment variables)

Only names, never values. In production only those in the first three rows are set. Nothing checks the settings when the app starts (OPS-16), so a forgotten one shows up only when a person needs the function.

| Name | Read by | What happens without it |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | all pages | Nothing works |
| Server key of the database (`.env.example`, line 4) | hotel pages of the office, bot, payments, scheduled addresses | They stop. This key must never reach the browser |
| `NEXT_PUBLIC_APP_URL` | links | The code uses a default address, not the same one everywhere |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | Stripe | Payments answer 500 or 400, every event is refused |
| `NEXT_PUBLIC_STRIPE_PLUS_MONTHLY_PRICE_ID` and three more price names | upgrade page, Stripe events | The button does nothing visible. An unknown price sets the plan to free |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | nobody | Nothing. The name can be deleted |
| The four switches of chapter 11 | bot, voice, flights, JCC | The function is off, which is safe |
| `TWILIO_AUTH_TOKEN` | bot | Every message is refused |
| `TWILIO_ACCOUNT_SID`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` | voice | No voice file, no speech to text, no reading of free sentences |
| `TWILIO_WEBHOOK_URL` | signature check | The address of the request is used, mostly right |
| `WHATSAPP_DEV_STUB` | bot | For development only. Must stay unset in production |
| `AVIATIONSTACK_ACCESS_KEY` | flights | An imitation is used without a warning: 0 flights |
| `FLIGHT_MATCH_CRON_SECRET`, `HANDOFF_EXPIRE_CRON_SECRET` | scheduled addresses | Set both before anything runs by itself (BE-09). The second name is missing in `.env.example` |
| `JCC_MER_ID`, `JCC_ACQ_ID`, `JCC_SECRET`, `JCC_RETURN_URL` | JCC | The checkout answers 503 when the switch is on |
| `JCC_GATEWAY_URL` | JCC | The test address of JCC is used |

## 13. The other points of section 3 of your brief

Workflows: chapter 4. Pages: 6. Endpoints: 7. Backend services: 8. Database: 9. Outside services: 10. Feature flags: 11. Settings: 12. Roles: 14.1. Tests, logging, analytics and error pages: 5.10. Use on the phone: 5.1. Unfinished features: labels "Partially functional" and "Existing but inactive" in 5.

| Point | Result |
|---|---|
| Repository | One Next.js project. Pages and server addresses in `src/app`, services in `src/lib`, 17 database files in `supabase/migrations`, 2 scripts, 8 documents and 2 design notes in `docs`. Some files do not belong there (FE-23) |
| Architecture | One web app and one database, no separate backend server ([07, chapter 2](07-BACKEND-AUDIT.md)) |
| Layouts | Four: whole site, driver app with the bottom bar, office, hotel area |
| Navigation | Bottom bar with five entries: Feed, Legs, Post, Chat, Profile (`BottomNav.tsx:8-14`). No link leads to the registration, the own cars and the company page (FE-19) |
| Components | 10 shared parts in `src/components`: 4 for the community, 6 general ones such as bottom bar and listing card. Nobody uses `RideCard.tsx` (FE-10) |
| Frontend and business logic | 40 files run in the browser. Business rules stand partly in the pages, partly in services that nobody uses (BE-41) |
| State management | React state in each page, one shared context for short messages. Right for this size |
| Server actions | Only in `app/ride/[id]/page.tsx`: accept, edit, cancel, confirm, reject |
| Middleware | One file (`src/middleware.ts:29-62`), the login guard for `/app`, `/admin` and `/auth` |
| Authentication | Supabase with e-mail and password, Google prepared. The sign-in needs stronger protection (SEC-20, details private) |
| Authorization | Access rules in the database, plus checks in the server addresses ([09](09-SECURITY-PRIVACY.md)) |
| Migrations | 17 numbered files that cannot rebuild the database. Production has changes that stand in no file, and never received file 007 (OPS-02) |
| Hosting | `next.config.js` with two entries. The server stands in the United States, the database in Ireland (PERF-01) |
| Deployment | The hosting publishes every change of `main` by itself after about a minute. No check before (OPS-01), no test environment (OPS-04) |
| Dependencies | 10 packages for the app, 8 for development. Nobody uses `@stripe/stripe-js` (FE-10). 13 packages have known weaknesses (OPS-13) |
| Documentation | README, security policy, runbook, specification and settings example: 59 statements are wrong or misleading (OPS-14). Also there: strategy, legal brief, economics, 90-day plan and two more |
| Error handling | 72 of 73 reads and 23 of 39 writes on the screens never look at the result (FE-03) |
| Live website | We read the four public pages. The part behind the login: same code, tested in the copy (chapter 16) |

## 14. Roles, companies and office: what exists today

### 14.1 Who can do what

A passenger has no account. The word "Passenger" in the office list is a leftover of the old model.

| Role | How the system knows it | Works today | Does not work |
|---|---|---|---|
| Visitor | not signed in | Landing page, prices, login, registration form, hotel form (without a price) | Everything else asks for a login |
| Person without a licence | account without an application | Community, own profile, licence form | An application is never decided (BE-08) |
| Driver, application waiting | state "pending" | The same, and sees "pending" | No message about the decision (UX-21) |
| Approved driver | state "approved" | Publishes listings, community, trusted colleagues | Sees no other listing, cannot accept, chat or finish |
| Trusted colleague | row in `trusted_driver_links` | Can be added | Cannot receive a job (BE-29) |
| Fleet owner | no such role | List of own cars | No drivers, no sharing out of work (BE-11) |
| Company member | row in `corporate_members` | Nothing | Page always says "No Corporate Account" (BE-03) |
| Hotel owner, hotel staff | row in `tenant_members` | Nothing | All hotel addresses answer 403 or 404 (UX-58) |
| Administrator | row in `admin_users`, set by hand | Dashboard, list of people, create a hotel | Applications, listings, reports, plans, hotels (BE-08, BE-17) |
| Super administrator, support | no such roles | Nothing | Recommendation for later: support reads, only the owner suspends and refunds |

The separation between hotels must be corrected before the first hotel joins (SEC-08, details private).

### 14.2 Your list for companies (section 13 of the brief)

- **Accounts:** independent drivers have one. Fleet owners have only a list of cars. Hotels and travel agencies share the hotel area, which is broken (UX-58). Taxi dispatchers, transportation companies, tour operators and destination management companies have none (BIZ-01).
- **There:** several cars and a private list of trusted colleagues (both with a fault, QA-12, UX-50), trips planned for a later day.
- **Broken:** corporate accounts, handing a job over, giving a job to outside drivers (published, but nobody can accept it, BE-01).
- **Missing:** several drivers under one company, dispatcher screen, sharing out work, jobs only inside one company, preferred groups of drivers, rights of staff (only a table for hotels), booking calendar, recurring trips, customer list, vouchers, booking references, financial reports, CSV import and export (only the tax file), interface for other systems (API), white label.

What is worth building, with date and hours: [02, chapter 10](02-BUSINESS-MODEL.md).

### 14.3 Your list for the office (section 14 of the brief)

When each part comes: [07, chapter 12.2](07-BACKEND-AUDIT.md).

- **There, but only to look at:** people, statistics from old tables. Creating a hotel works.
- **Broken:** driver approval, listings, reports, subscriptions, companies (only hotels).
- **Only in the code or on the server:** switches, the five districts, prices, platform settings (a table that nobody reads, DB-31).
- **Missing:** check of papers (photos, end dates), vehicles, fleets, money records, disputes, suspending and lifting, price changes, promotional codes, free trial, message to all, support questions, editing of texts and translations, record of decisions, data export, airport settings, maintenance mode.
- **Owner figures:** today's data cannot give them (BE-35). The calculation for each one: [07, chapter 12.6](07-BACKEND-AUDIT.md).

## 15. Missing functions, and when they come

The order by commercial importance, with reason, date and hours: [19, chapter 3](19-FEATURE-BACKLOG.md). Your eight own wishes: [19, chapter 2](19-FEATURE-BACKLOG.md). Five points in short:

- **Companies that give jobs.** A simple account comes with the first app for all members (10 to 18 hours, BIZ-01). Own pages for hotels do not come in 2027. They need 100 active drivers in one corridor and 60 percent of the jobs filled for eight weeks (40 to 64 hours).
- **Forgotten password.** The reset comes before the app opens for all members (SEC-20, UX-20). A code to the phone comes with the new registration, before the commercial launch (UX-17).
- **Airport queue.** A note takes its place: "I am free near the airport from 14:00". It has no number, no order and no price (LEG-07).
- **Reading a pasted booking message** is planned with fixed rules on the phone, without AI. **Posting by voice** has priority P4 and comes only with proof ([15](15-AI-AUTOMATION.md)).
- **Demand map, forecast, two jobs in a row** need data that does not exist yet (BE-26, BE-43).

## 16. What could not be checked, and what is missing for it

| Subject | What is missing (**Needs access**) |
|---|---|
| Google sign-in | A view of the sign-in settings of the Supabase project |
| Delivery of confirmation mails to strangers | One test with an address outside the team, after you agree (OPS-11) |
| Stripe checkout, cancel, customer page | A Stripe test account with keys and four price numbers |
| JCC | A test account and the written description of the signature fields |
| WhatsApp with the real service | A test number of Twilio or Meta |
| Speech to text and reading by AI | Keys for OpenAI and Anthropic with a small spending limit |
| Flight data | A test key, and the written answer of the provider about Larnaca and Paphos |
| Upload of pictures and licence photos, live refresh of list and chat | A copy with file storage and live updates |
| The live app behind the login | Not allowed in this audit. A separate test project would make it possible (OPS-04) |

## 17. Findings named here

- **P0, blocks safe or reliable operation (18):** BE-01, BE-02, BE-03, BE-05, BE-08, LEG-02, LEG-03, LEG-05, LEG-06, LEG-07, LEG-08, OPS-02, OPS-05, OPS-06, OPS-11, SEC-06, UX-02, UX-03.
- **Older numbers of the same findings, in brackets:** BE-16 (DB-12), BE-17 (UX-57), BE-18 (UX-54), DB-14 (QA-15), FE-03 (BE-22), FE-14 (UX-40), FE-15 (UX-41), FE-17 (BE-27), LEG-02 (UX-09), LEG-05 (DB-07), LEG-07 (BE-25), LEG-13 (SEC-29), OPS-02 (DB-01), OPS-13 (SEC-28), OPS-14 (BE-42), PERF-01 (OPS-08), PERF-05 (DB-19), QA-12 (BE-33), SEC-06 (BE-04), SEC-22 (BE-37), SEC-26 (BE-39), SEC-27 (UX-45), SEC-38 (BE-38), UX-02 (BE-10), UX-17 (BE-07), UX-50 (BE-40), UX-58 (BE-31).
- **Named only here:** BE-23, service entry points must refuse by default (details private). FIX-05, FIX-06 (details private) and FIX-07 concern the prepared repair ([07, chapter 13](07-BACKEND-AUDIT.md)).
