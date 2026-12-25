# 06 Lists for the developer: every place in the code, packages, language trial, cost basis

*Belongs to [06-FRONTEND-AUDIT.md](../06-FRONTEND-AUDIT.md). For the developer. State: commit 4684151, 24 December 2026. All lines were checked on this commit (**Verified**). Paths start at `src/`. In the lists 3e to 9 the front part is left out where the file is clear.*

*"Repaired copy" means: the fault becomes visible only after a known defect in front of it is corrected. It was seen in a test copy with invented data. The lists 3 to 6 and 8 can be counted again at any time with [06-code-checks.js](06-code-checks.js).*

| List | Content | Chapter in 06 |
|---|---|---|
| 1 | The folders, and the 43 pages: made by the server or in the phone | 2.2, 2.3 |
| 2 | Problems file by file | 4 |
| 3 | Files and names that nobody uses | 5 |
| 4 | Types: the 59 mismatches, `any`, assertions | 7 |
| 5 | Fields, buttons and links without a name | 8 |
| 6 | Dates, times and amounts written by hand | 12.6 |
| 7 | Places that ask for fresh page data | 2.4 |
| 8 | Visible texts per folder | 12.1 |
| 9 | Logic that exists more than once | 6 |
| 10 | Packages: every version, and what a change means | 9 |
| 11 | The language folder: structure, an example, what the trial showed, three traps | 12.3 |
| 12 | The six ways to build the app: where hours and rates come from | 11.6 |
| 13 | What the prepared repair covers in the code of the screens, and what is left | 13 |

## List 1. The 43 pages and the folders

| Folder below `src/` | Content | Lines |
|---|---|---|
| `app/app` | Driver app, 24 pages behind the login | 6,767 |
| `app/admin` | Administration, 10 pages | 2,110 |
| `app/auth` | Sign-in, registration, first profile, address that the e-mail links open | 996 |
| `app/concierge` | Hotels: 3 pages, 1 widget for hotel websites | 887 |
| `app/api` | 23 server addresses | 2,318 |
| rest of `app`, `middleware.ts` | Landing page, prices, frame, failure pages, list of pages for search engines, page guard | 411 |
| `components` | 10 shared parts: 6 in `ui`, 4 in `feed` | 929 |
| `lib` | Rules, prices, outside services, database clients | 9,008, of which 3,509 tests |
| `types` | Description of the old database, written by hand | 233 |

Together 20,150 lines and 3,509 lines of tests. 24 pages are made by the server, 19 in the phone. In lines the phone part is twice as large: 40 files with 8,179 lines against 42 files with 3,941 lines.

"Loading picture": own, general (the one of the driver app) or none.

| Page | Made by | Lines | Loading picture | Data from | Remark |
|---|---|---|---|---|---|
| `/`, `/pricing` | server, when the site is built | 87, 122 | none needed | none | Fast. Right choice |
| `/auth/login` | phone | 128 | none | login service | Right choice |
| `/auth/onboarding` | phone | 154 | none | 2 calls | FE-20 |
| `/auth/register` | phone | 663 | none | 6 calls with files | Largest screen, linked from nowhere (UX-17) |
| `/app/feed` | server | 96 | own | 3 calls and login check | PERF-02 |
| `/app/rides` (list of jobs) | phone | 230 | own | 1 call | Should come from the server (PERF-03) |
| `/app/ride/[id]` (job) | server | 418 | general | 5 calls | BE-01, BE-02 |
| `/app/post` | phone | 392 | general | 4 calls, `/api/empty-legs` | Two forms in one file |
| `/app/messages` | server | 189 | own | 6 calls, four of them for each conversation | PERF-02 |
| `/app/messages/[id]` | server and phone | 166 + 472 | general | 7 + 10 calls | FE-17 |
| `/app/profile` | server | 193 | own | 2 calls and login check | |
| `/app/profile/verification` | phone | 355 | general | `/api/driver-verification` | Third licence form |
| `/app/profile/trusted-drivers` | phone | 179 | general | `/api/trusted-drivers` | Only with a technical number (UX-50) |
| `/app/notifications` | server | 105 | general | 1 call | |
| `/app/notifications/preferences` | phone | 265 | general | 2 calls | Nothing reads the result (UX-38) |
| `/app/settings` | server and phone | 278 + 259 | general | 1 call, two addresses that do not exist | FE-19, QA-12 |
| `/app/drivers`, `/app/driver/[id]` | server | 151, 201 | own, general | 2 and 5 calls | Directory always empty (BE-32) |
| `/app/earnings`, `/app/earnings/tax` | server, phone | 59, 204 | own, general | 3 calls, `/api/tax/export` | Asks for a function that production does not have (BE-21) |
| `/app/airport` | server and phone | 70 + 302 | own | 3 calls | Table missing in production (LEG-07) |
| `/app/fleet` | server and phone | 24 + 341 | own | 1 call | Editing switches the vehicle off (QA-12) |
| `/app/flights`, `/app/flights/suggestions` | phone | 164, 221 | general | 2 calls, `/api/flight-matches` | No flight service (BE-14, BE-24) |
| `/app/handoff/[legId]` | phone | 264 | general | 1 call and 2 addresses | |
| `/app/heatmap` | phone | 205 | general | `/api/heatmap/...` | BE-26 |
| `/app/corporate`, `/app/upgrade` | server, phone | 118, 273 | general | 2 calls, 3 addresses | Hide for now (UX-48) |
| `/admin` and 9 more | 9 server, 1 phone | 18 to 260 | none | 1 to 10 calls | No own failure page |
| `/concierge`, `/new`, `/settings`, `/embed/[slug]` | phone | 129 to 339 | none | `/api/concierge/...` | No own failure page |

## List 2. Problems file by file

Only problems of the code. Look and wording are in [05](../05-UI-UX-AUDIT.md), access rules in [09](../09-SECURITY-PRIVACY.md). The solution and the test for each finding stand in the [register](../FINDINGS-REGISTER.md).

### Frame, sign-in, public pages

| File | Lines | Problem | Finding |
|---|---|---|---|
| `middleware.ts` | 15-24 | Every cookie creates a new answer, the cookies set before are lost. Hits logins with two cookie parts (Google) | FE-06 |
| | 33, 39, 48, 54 | Forwarding drops a renewed login cookie and forgets the wanted page | FE-06, FE-20 |
| | 41-45 | One more database call for every administration page | PERF-02 |
| `app/layout.tsx` | 34-37 | Icon files do not exist | FE-05 |
| | 40-45 | `viewport-fit=cover` missing, the safe area of the bottom bar stays 0 | FE-16 |
| | 49 | Page language fixed to English, also for Greek headings. Screen readers read Greek with English sounds | FE-14 |
| `app/app/layout.tsx` | 7-10 | Together with the failure page of the same folder it triggers a fault of the framework: the page is drawn twice now and then | FE-25 |
| `app/globals.css` | 36-38 | The rule for 16 px in fields is overruled by `text-sm` on the fields | FE-16 |
| | 31-33 | The calendar symbol is made visible only for date fields, not for date with time: dark symbol on dark ground in the posting form | FE-12 |
| `app/error.tsx`, `app/app/error.tsx` | 28; 26, 30 | The repeat does not load lost files. Raw technical text on the screen | FE-07 |
| `app/not-found.tsx` | 13, 16 | One text for all wrong addresses, one way out: the feed, which asks visitors to sign in | UX-51 |
| `app/page.tsx` | 41, 74 | "Get Started" and "Create Free Account" lead to the sign-in form, not to a registration | UX-20 |
| | 61 | Heading levels jump from 1 to 3 | FE-21 |
| | 83 | The year is fixed when the site is built. In January it stays 2026 until the next release | FE-13 |
| `app/auth/login/page.tsx` | 34 | Always goes to the feed after signing in | FE-20 |
| | 39-44 | A failing Google sign-in shows nothing. `?error=auth` in the address is never read | FE-20 |
| `app/auth/onboarding/page.tsx` | 28 | Without a session the button stays on "Saving..." for ever (tested 15 seconds) | FE-20 |
| | 44, 47 | Two writes whose result nobody looks at. The driver is sent on even if nothing was stored | FE-03 |
| | 79 | The example phone number is Greek (+30) | UX-19 |
| | 103 | Promises "submit your licence on the next step", line 49 goes to the feed | UX-19 |
| `app/auth/register/page.tsx` | 138-139 | Success page first, saving afterwards | UX-16 |
| | 219, 220, 410, 427 | Type check switched off for district and taxi type | BE-21 |
| | 231 | Language always stored as English | FE-15 |
| | 239 | Raw database text on the screen | SEC-26 |
| | 308 | No form element, the "Go" key of the phone does nothing | FE-12 |
| | 343-353 | Typing the printed example number is refused | UX-18 |

### Jobs

| File | Lines | Problem | Finding |
|---|---|---|---|
| `app/app/rides/page.tsx` | 24 | Starts as "not loading", so "No legs available" is shown before anything was asked | PERF-03 |
| | 37, 113 | Half a second of waiting, also on the first load | PERF-03 |
| | 40-53 | No limit on the number of jobs | PERF-03 |
| | 44 | Asks for the profile of the job giver over a link that the database does not know: the list is always empty | BE-02 |
| | 63-72 | A day is counted from midnight UTC, so jobs between 00:00 and 02:00 or 03:00 fall on the wrong day | DB-14 |
| | 99-109 | A failure is shown as an empty list | FE-03 |
| | 122-126 | Every change of any job loads everything again | PERF-05 |
| | 149-205 | Fields cannot shrink, the page becomes 496 px wide on a 390 px phone and the bottom bar leaves the screen | UX-32 |
| `lib/hooks/useRealtimeLegs.ts` | 22-37 | New live connection whenever a filter changes | PERF-05 |
| `components/ui/LegCard.tsx` | 40-124 | A button inside a link. Screen readers announce both, and the button does the same as the link | FE-21 |
| | 67 | English date, time zone of the device | FE-13 |
| | 112-115 | Reads `rating`, the list delivers `rating_avg`. The rating never appears (repaired copy) | BE-21 |
| `app/app/ride/[id]/page.tsx` | 11-16, 103 | Colour table with names that never occur. The type is always shown as "Standard" (repaired copy) | FE-11 |
| | 28-77 | Own copy of the rules of a job. It does not look whether the job is still free | BE-01 |
| | 41-44 | Empty function for "Edit" | FE-10 |
| | 85-93 | Asks for a phone field that does not exist. Every job page is "not found" | BE-02 |
| | 127, 131, 157, 222, 225 | Five wrong field names: route, seats and passenger wishes stay empty (repaired copy) | BE-21 |
| | 152-153, 409 | Time in UTC: 06:00 instead of 09:00 (repaired copy) | FE-13 |
| | 272, 316-320 | "Message Seller" and "Edit" do nothing | UX-12 |
| | 300-331, 351-372 | After a tap the page stays as it was, no message, no new state | UX-03 |
| `app/app/post/page.tsx` | 69-70, 99-107 | Feed post without a signal: nothing happens. Refused by the server: the driver is sent to the feed, the text is lost | FE-03, FE-04 |
| | 146-173 | A lost connection stops the function, the button stays on "Publishing..." until a reload | FE-04 |
| | 153 | The typed time is read in the time zone of the phone | FE-13 |
| | 171 | Shows codes such as "insert_failed", outside the visible area above the form | FE-03, UX-06 |
| | 310-316 | "Flexible time" still demands an exact time | FE-12 |
| `app/app/handoff/[legId]/page.tsx` | 115, 137, 208 | Greek title on an English page, English date, format of the device | FE-13, FE-14 |

### Chat, alerts, feed

| File | Lines | Problem | Finding |
|---|---|---|---|
| `app/app/messages/page.tsx` | 37-41 | Sorted by the age of the conversation, not by the last message. A new message in an old conversation stays at the bottom (repaired copy) | FE-24 |
| | 44-82 | Four calls for each conversation, one after the other, no limit | PERF-02 |
| | whole file | `?new=` from the driver profile is not read | FE-19 |
| `app/app/messages/[id]/page.tsx` | 74-75 | The oldest 50 messages instead of the newest | FE-17 |
| | 117 | Full screen height plus the bottom bar: the input lies under the bar | UX-15 |
| | 148 | Time in UTC, English | FE-13 |
| `app/app/messages/[id]/ChatThread.tsx` | 98, 151, 163 | The number that the phone gives a message is not sent along. So the driver's own message is not recognised and appears twice | FE-17 |
| | 143 | New live connection after every message | FE-17 |
| | 163-168 | Result ignored, a failed message looks sent | FE-17 |
| | 218-241 | Accepting a price: three writes, nobody looks at the results | FE-17 |
| | 277-290 | Accept and reject: 28 x 28 px, name only as a tooltip | UX-30 |
| | 445 | 14 px text in the input, the iPhone zooms | FE-16 |
| `app/app/notifications/page.tsx` | 70-91 | Buttons inside a link. Opening an alert does not mark it as read (5 unread before, 5 after) | FE-24, FE-21 |
| `app/app/notifications/preferences/page.tsx` | 45-46, 69 | Without a session "Loading preferences..." for ever | FE-03 |
| | 88-92 | A refused saving shows nothing | FE-03 |
| | 95-117 | The switch is built inside the page, without name and state, and is built anew with every tap | FE-21 |
| `app/app/feed/page.tsx` | 12, 15, 29, 40 | Four calls, one after the other | PERF-02 |
| | 62 | Link that loads the map library in the background | PERF-04 |
| `components/feed/FeedClient.tsx` | 146-149 | Deletes without asking and without looking at the result. If refused, the post comes back after a reload | FE-03 |
| | 205-210 | Bin symbol without a name | FE-21 |
| | 227 | Picture without a size, the text below jumps when it loads | [11](../11-PERFORMANCE.md) |
| `components/feed/CommentSection.tsx` | 62-77 | A refused comment shows nothing | FE-03 |

### Profile, licence, plans, further pages

| File | Lines | Problem | Finding |
|---|---|---|---|
| `app/app/profile/page.tsx` | 118 | Button "Pro features" without a function | UX-12 |
| | 168 | Link that loads the map library in the background | PERF-04 |
| | 184 | Sign Out leads to an address that does not exist | FE-19, BE-06 |
| `app/app/profile/trusted-drivers/page.tsx` | 110-132 | Adding a colleague needs a technical number that no screen shows | UX-50 |
| `app/app/profile/verification/page.tsx` | 54, 327-329 | Other default language than the registration, offers Turkish instead of Russian | FE-15 |
| `app/app/settings/client.tsx` | 52, 80 | Two addresses that do not exist. The first should save the car and fails without a message, the second is called by no button | FE-19, QA-12 |
| | 28-29, 46, 68-97 | Half of the file is never reached | FE-10 |
| `app/app/settings/page.tsx` | 181-238 | Areas and language are shown but locked | UX-25 |
| | 257 | Sign Out without a target. Account deletion only opens an e-mail | FE-19, LEG-13 |
| `app/app/drivers/page.tsx` | 12, 48 | Compares "Paphos" with the stored "paphos". Every district filter gives an empty list. Names Kyrenia as a district | BE-32, FE-11 |
| | 33, 47-49 | Filters only among the first 50 drivers | BE-32 |
| `app/app/driver/[id]/page.tsx` | 134 | "Message" opens the message list without starting a conversation | FE-19 |
| | 158, 161, 188, 190 | Empty values are not handled, for example a profile without a rating | BE-21 |
| `app/app/airport/page.tsx`, `AirportQueueClient.tsx` | 17-43; 68, 87 | The table does not exist in production. Joining fails without a message (77-82) | LEG-07 |
| | 37-38 | The list is copied once and never renewed | FE-11 |
| `app/app/earnings/page.tsx` | 36 | Asks for a function that production does not have | BE-21 |
| `app/app/earnings/EarningsClient.tsx` | 129, 152, 155 | First and last date of the chart are swapped against the bars. The bars are built like those of the statistics page, which are 0 px high (**Observation**, no data to test with) | FE-22 |
| `app/app/fleet/FleetClient.tsx` | 83 | Editing a vehicle always switches it to inactive | QA-12 |
| | 139-141 | A refused deletion shows nothing | FE-03 |
| `app/app/flights/page.tsx` | 24-28, 60-61 | No loading picture. Deleting shows success even when refused | FE-03 |
| `app/app/heatmap/page.tsx` | 19-20, 53, 152, 181, 183, 191 | The map can never appear, its area has the height 0. Line 152 turns every server failure into "No drop activity" | BE-26 |
| `app/app/upgrade/page.tsx` | 97-104 | A refused card payment shows nothing | FE-03, BE-19 |
| | 134-135 | Cancelling shows "Free" even when the server refused | FE-03 |

### Administration and hotels

| File | Lines | Problem | Finding |
|---|---|---|---|
| `app/admin/page.tsx` | 11-60 | Ten questions one after the other | PERF-02 |
| | 34 | Counts a table that does not exist | BE-21 |
| | 15, 53 | Shows the old table "rides", which no screen fills any more, instead of jobs | BE-17 |
| `app/admin/verifications/page.tsx` | 11 | Asks over a link that the database refuses. The list is always empty | BE-08, BE-21 |
| `app/admin/verifications/VerificationsClient.tsx` | 75, 102 | The result of the second write is not looked at | BE-08, FE-03 |
| `app/admin/analytics/AnalyticsClient.tsx` | 85-97, 111-123 | Bars get a height in percent of a box without a height: 0 px | FE-22 |
| `app/admin/tenants/new/page.tsx` | 131 | The web address is made from the first typed letter and never completed | FE-22 |
| `app/admin/tenants/[id]/TenantMembersClient.tsx` | 32, 54 | A new member stays invisible until a reload | FE-22 |
| `app/concierge/(portal)/new/page.tsx` | 92, 134 | Pick-up time in the zone of the device | FE-13 |
| | 69-76 | Visitors without a hotel see the whole form | UX-58 |
| `app/concierge/(portal)/settings/page.tsx` | 29, 45 | "Loading..." for ever for people without a hotel | FE-03 |
| `app/concierge/embed/[slug]/page.tsx` | 75 | Pick-up time in the zone of the guest's device: 30 percent too much in the test | FE-13 |
| | 80 | Says "not configured" for every hotel, because hotels cannot be read | UX-58, BE-03 |

### Shared code that the screens use

| File | Lines | Problem | Finding |
|---|---|---|---|
| `lib/supabase-browser.ts`, `lib/supabase-server.ts` | 22; 7-29 | No description of the tables, outdated cookie functions | BE-21, FE-06 |
| `types/database.ts` | 1-233 | Written by hand, describes old tables, `Database` is used nowhere | BE-21 |
| `lib/constants.ts` | 10-20 | Prices that differ from the second price list in the payment address | BE-18 |
| | 56 | Sends the full name of the driver to a picture service of another company | SEC-27 |
| `lib/services/whatsapp/replies.ts` | 163 | Link to an address that does not exist | FE-19 |
| `components/ui/Toast.tsx` | 20 | Finished part for short messages, mounted on every page, used by no screen | FE-03, FE-10 |

## List 3. Files and names that nobody uses

Counted from 86 starting points (pages, server addresses, special files) through every import, over 161 files. 135 names are offered to other files although no other living file takes them. The six files with their lines are in chapter 5 of 06.

**3a. Used nowhere, in the six unreachable files (29): delete with the file**

| File | Name and line |
|---|---|
| `components/ui/RideCard.tsx` | RideCard 12 |
| `lib/config/beta.ts` | BETA_MODE 6, BETA_CONFIG 8, isBetaGated 33 |
| `lib/i18n.ts` | Locale 1, t 175, useTranslation 181 |
| `lib/services/counter-offer.ts` | createCounterOffer 11, acceptCounterOffer 74, rejectCounterOffer 119 |
| `lib/services/leg-lifecycle.ts` | LegStatus 3, canTransition 17, claimLeg 22, confirmLeg 48, rejectClaim 72, cancelLeg 97, startLeg 121, completeLeg 142, disputeLeg 166 |
| `lib/services/unit-econ/model.ts` | PEAK_MONTHS 17, OFF_PEAK_MONTHS 18, DriverMix 20, UnitEconInput 26, MonthlyBreakdown 62, UnitEconScenario 77, computeUnitEcon 145, PESSIMISTIC 202, BASE 224, OPTIMISTIC 246 |

**3b. Used nowhere, in living files (23): delete.** The script prints 19. The other four are the lists at the top of `locations.ts`, which only serve unused names of the same file. `CYPRUS_AIRPORTS` and `CYPRUS_KEY_LOCATIONS` are a good start for the list of places (BE-16): keep the content, delete the unused form.

| File | Name and line |
|---|---|
| `components/ui/Toast.tsx` | useToast 20 |
| `lib/constants.ts` | APP_DESCRIPTION 2, MAX_SEATS 23, MIN_RIDE_PRICE 24, DEFAULT_CURRENCY 25, LUGGAGE_OPTIONS 27 |
| `lib/constants/locations.ts` | CYPRUS_CITIES 4, CYPRUS_AIRPORTS 15, CYPRUS_KEY_LOCATIONS 20, CYPRUS_DISTRICTS 33, CYPRUS_ALL_LOCATIONS 42, CyprusCity 48, CyprusDistrict 49, TaxiType 57 |
| `lib/hooks/useRealtimeLegs.ts` | useRealtimeNotifications 48 |
| `lib/types/empty-leg.ts` | AirportQueueListing 96, PostLegFormData 109 |
| `lib/types/messaging.ts` | Message 23, CounterOffer 37, Notification 55, NotificationPreferences 66 |
| `types/database.ts` | AdminRole 9, Database 213 |

**3c. Used only by tests (25): keep**

| File | Name and line |
|---|---|
| `lib/services/ai/extract.ts` | ANTHROPIC_VERSION 28 |
| `lib/services/concierge/tenant-scope.ts` | TenantScope 33 |
| `lib/services/flight-match/matcher.ts` | scoreMatch 54 |
| `lib/services/jcc/gateway.ts` | JCC_VERSION 30, JCC_SIGNATURE_METHOD 31, EUR_CURRENCY_CODE 32, EUR_CURRENCY_EXPONENT 33, formatPurchaseAmount 53 |
| `lib/services/jcc/signature.ts` | REQUEST_SIGNATURE_FIELDS 22, RESPONSE_SIGNATURE_FIELDS 35, canonicalise 60, signHmacSha256Base64 78, signaturesEqual 86 |
| `lib/services/peer-handoff/service.ts` | canProposeHandoff 49 |
| `lib/services/pricing.ts` | PRICING_FLOOR_MULTIPLIER 21, PRICING_CEILING_MULTIPLIER 22, PRICING_SUGGESTED_BASE_MULTIPLIER 23, computeRegulatedMeterEur 96 |
| `lib/services/tax/compute.ts` | SOCIAL_INSURANCE_RATE 26, GESY_RATE 27, VAT_REGISTRATION_THRESHOLD_EUR 28, VAT_STANDARD_RATE 29, quarterRange 64 |
| `lib/services/whatsapp/parser.ts` | normaliseText 364 |
| `lib/services/whatsapp/twilio-signature.ts` | computeTwilioSignature 15 |

**3d. Used only inside their own file (58): the word `export` can go, no hurry**

| File | Name and line |
|---|---|
| `lib/services/ai/cache.ts` | AiCacheHit 24 |
| `lib/services/ai/extract.ts` | ExtractOptions 47 |
| `lib/services/ai/transcribe.ts` | TranscriptionResult 14, TranscribeOptions 20 |
| `lib/services/concierge/tenant-scope.ts` | TenantType 21, TenantMemberRole 22, TenantSummary 24, PublicTenant 115 |
| `lib/services/flight-match/provider.ts` | FlightProvider 14, AviationStackOptions 54, MockArrival 128, normaliseFlightNumber 150 |
| `lib/services/flight-match/service.ts` | PollWindow 39, PollCycleInput 46, PollCycleSummary 55 |
| `lib/services/heatmap/tiles.ts` | TileCoord 15, BBox 21, ValidatedTile 50 |
| `lib/services/jcc/gateway.ts` | BuildCheckoutInput 35, CheckoutRequest 40, CallbackVerdict 93, RawCallback 106 |
| `lib/services/peer-handoff/service.ts` | CanResult 27, WriteResult 31, ProposeResult 35, TrustedDriverLink 39 |
| `lib/services/whatsapp/handler.ts` | HandlerContext 70, resolveDeparture 667 |
| `lib/services/whatsapp/media.ts` | MediaDownloadOptions 15, MediaPayload 25 |
| `lib/services/whatsapp/replies.ts` | ConfirmationContext 94 |
| `lib/services/whatsapp/voice.ts` | ProcessVoiceOptions 42 |
| `lib/types/empty-leg.ts` | LegType 3, LuggageCapacity 4, LegStatus 5, VerificationStatus 6 |
| `lib/types/messaging.ts` | MessageType 3, CounterOfferStatus 5, NotificationType 7 |
| `types/database.ts` | Json 1, RideStatus 3, BookingStatus 4, TransactionType 6, LuggageSize 7, CorporateRole 8, Profile 11, Ride 35, Booking 63, Conversation 83, ConversationParticipant 93, Message 101, Review 111, FeedPost 124, FeedComment 139, Subscription 149, Transaction 162, CorporateAccount 174, CorporateMember 187. The whole file is replaced by a generated one (BE-21) |

**3e. Unused names inside files (22), found with the check for unused names of the TypeScript compiler**

`VerificationsClient.tsx:5 Clock`; `AirportQueueClient.tsx:6 Users, 37 setLcaQueue, 38 setPfoQueue, 92 myPosition`; `drivers/page.tsx:5 Search`; `notifications/page.tsx:5 CheckCheck`; `profile/page.tsx:6 Star`; `ride/[id]/page.tsx:41 editLeg, legId`; `rides/loading.tsx:1 SkeletonRow`; `settings/client.tsx:18 DISTRICTS, 28 isEditingPreferences, 29 isEditingLanguage, 46 setLanguagePreference, 68 handleDistrictToggle, 76 handlePreferencesSubmit`; `register/page.tsx:8 TAXI_TYPES, CYPRUS_PHONE_PREFIX, 37 router`; `LikeButton.tsx:3 useOptimistic`; `RideCard.tsx:2 MapPin`.

## List 4. Types

**4a. The 59 mismatches in 24 files.** Found by a type check with a description generated from the production structure (BE-21).

| Kind | Number | Where |
|---|---|---|
| Table, column, link or function does not exist in production | 34 | Job page 16 (`ride/[id]/page.tsx:127, 131, 157, 222, 225, 254, 260, 261, 263, 266, 343, 347`), airport 14 (`airport/page.tsx:16-43`, `AirportQueueClient.tsx:68, 87`), dashboard 2 (`admin/page.tsx:34, 36`), earnings 1 (`earnings/page.tsx:36`), payment answer 1 (`api/payments/jcc/callback/route.ts:129`) |
| Empty value not handled | 16 | `driver/[id]/page.tsx:158, 161, 166, 182, 188, 190`, `profile/page.tsx:112`, `messages/page.tsx:89`, `messages/[id]/page.tsx:162`, `flights/page.tsx:28`, `fleet/page.tsx:21`, `FleetClient.tsx:102`, `earnings/page.tsx:52`, `notifications/page.tsx:81`, `app/rides/page.tsx:105`, `upgrade/page.tsx:72` |
| Free text where only certain values are allowed, or an unclear set of fields | 9 | `admin/rides/page.tsx:28`, `api/admin/tenants/route.ts:98`, `api/concierge/bookings/route.ts:137`, `api/driver-verification/route.ts:89`, `api/payments/jcc/checkout/route.ts:124`, `onboarding/page.tsx:44`, `register/page.tsx:236`, `notifications/page.tsx:65`, `ChatThread.tsx:121` |

**4b. `any` (32).** `admin/page.tsx:18, 114, 148`; `admin/reports/ReportsClient.tsx:57`; `admin/reports/page.tsx:16`; `admin/rides/page.tsx:79`; `admin/subscriptions/page.tsx:14, 52`; `admin/users/page.tsx:94`; `admin/verifications/page.tsx:15`; `AirportQueueClient.tsx:29`; `airport/page.tsx:47` (twice); `drivers/page.tsx:42, 48, 98`; `feed/page.tsx:48`; `post/page.tsx:297, 330`; `app/rides/page.tsx:23`; `register/page.tsx:219, 220, 410, 427`; `CommentSection.tsx:46, 71` (three times in 71); `FeedClient.tsx:84, 90, 93, 126`.

**4c. Assertions.** 137 times `as ...`, most in `flight-match/service.ts` (10), `messages/[id]/page.tsx` (9) and `api/tax/export/route.ts` (8). Four are double (`as unknown as`): `messages/page.tsx:88`, `messages/[id]/page.tsx:43`, `useRealtimeLegs.ts:33`, `tenant-scope.ts:73`. 14 times a value is declared "never empty" (`!`), mainly settings of the environment.

## List 5. Fields, buttons and links without a name

**5a. Fields without a tied label (96 of 125).** 65 visible labels stand near a field but are not connected with it.

| File | Number | Lines |
|---|---|---|
| `auth/register/page.tsx` | 14 | 316, 328, 340, 360, 373, 395, 408, 425, 507, 520, 531, 544, 555, 567 |
| `app/post/page.tsx` | 14 | 226, 259, 285, 291, 297, 310, 322, 330, 341, 357, 362, 367, 372, 380 |
| `app/profile/verification/page.tsx` | 10 | 198, 211, 223, 241, 254, 264, 274, 286, 296, 322 |
| `auth/onboarding/page.tsx` | 7 | 61, 73, 85, 111, 118, 125, 132 |
| `app/fleet/FleetClient.tsx` | 7 | 190, 198, 208, 217, 224, 234, 243 |
| `admin/tenants/new/page.tsx` | 7 | 123, 143, 154, 168, 188, 198, 210 |
| `app/settings/client.tsx` | 6 | 158, 169, 179, 191, 201, 212 |
| `app/rides/page.tsx` | 5 | 150, 157, 168, 174, 190 |
| `app/airport/AirportQueueClient.tsx` | 5 | 171, 182, 196, 206, 218 |
| `app/notifications/preferences/page.tsx` | 3 | 202, 224, 233 |
| Two each | 8 | `auth/login/page.tsx:81, 92`; `ChatThread.tsx:391, 445`; `flights/page.tsx:95, 103`; `TenantMembersClient.tsx:100, 108` |
| One each | 10 | `trusted-drivers/page.tsx:112`; `drivers/DriverSearch.tsx:24`; `handoff/[legId]/page.tsx:222`; `CommentSection.tsx:127`; `admin/users/page.tsx:54`; `ReportsClient.tsx:127`; `VerificationsClient.tsx:265`; `concierge/(portal)/page.tsx:104`; `(portal)/new/page.tsx:322`; `(portal)/settings/page.tsx:59` |

**5b. Buttons without any name (12 of 99).** `FleetClient.tsx:153`; `flights/page.tsx:85, 145`; `ChatThread.tsx:361, 386, 461` (461 is "send"); `preferences/page.tsx:107` (all switches); `post/page.tsx:243, 253`; `CommentSection.tsx:135`; `FeedClient.tsx:205`; `Toast.tsx:65`. Seven more have only a tooltip: `FleetClient.tsx:302, 311, 319`; `ChatThread.tsx:277, 284, 415, 432`.

**5c. Links without any name (22 of 106), mostly the back arrow of the page header.** `airport/page.tsx:55`, `driver/[id]/page.tsx:75`, `drivers/page.tsx:64, 100`, `earnings/tax/page.tsx:73`, `flights/page.tsx:74`, `flights/suggestions/page.tsx:94`, `handoff/[legId]/page.tsx:111`, `heatmap/page.tsx:183`, `messages/[id]/page.tsx:121`, `preferences/page.tsx:130`, `post/page.tsx:179`, `profile/page.tsx:46`, `trusted-drivers/page.tsx:89`, `verification/page.tsx:131`, `ride/[id]/page.tsx:111`, `app/settings/page.tsx:88, 107`, `admin/tenants/[id]/page.tsx:74`, `admin/tenants/new/page.tsx:103`, `CommentSection.tsx:100`, `FeedClient.tsx:176`.

**5d. Fields with text under 16 px (53 of 110 for typing or choosing).** The iPhone enlarges the page when one is tapped (FE-16). `verification/page.tsx` 10; `FleetClient.tsx` 7; `admin/tenants/new/page.tsx` 7; `app/rides/page.tsx` 5; `AirportQueueClient.tsx` 5; `concierge/embed/[slug]/page.tsx` 4; `ChatThread.tsx`, `preferences/page.tsx`, `TenantMembersClient.tsx` 2 each; one each in `handoff/[legId]/page.tsx`, `trusted-drivers/page.tsx`, `DriverSearch.tsx`, `CommentSection.tsx`, `admin/users/page.tsx`, `ReportsClient.tsx`, `VerificationsClient.tsx`, `concierge/(portal)/page.tsx`, `(portal)/settings/page.tsx`. The script prints the lines.

## List 6. Dates, times and amounts written by hand (36 places)

- **Date patterns (22):** `VerificationsClient.tsx:173`; `admin/rides/page.tsx:106`; `admin/tenants/[id]/page.tsx:88, 173`; `ReportsClient.tsx:105`; `driver/[id]/page.tsx:166`; `profile/page.tsx:112`; `EarningsClient.tsx:152, 155, 187`; `ride/[id]/page.tsx:152, 153, 409`; `flights/page.tsx:141, 142`; `flights/suggestions/page.tsx:175, 185`; `messages/[id]/page.tsx:148`; `handoff/[legId]/page.tsx:137`; `concierge/(portal)/page.tsx:145`; `LegCard.tsx:67`; `RideCard.tsx:36`.
- **"3 hours ago" (8):** `AirportQueueClient.tsx:293`; `driver/[id]/page.tsx:182`; `notifications/page.tsx:81`; `ChatThread.tsx:323, 342`; `messages/page.tsx:144`; `CommentSection.tsx:115`; `FeedClient.tsx:197`.
- **Format of the device (6):** `admin/users/page.tsx:128`; `admin/page.tsx:78`; `admin/subscriptions/page.tsx:69`; `AnalyticsClient.tsx:73`; `trusted-drivers/page.tsx:160`; `handoff/[legId]/page.tsx:208`.
- **Amounts:** 56 places put the euro sign and two decimals together by hand.
- **Time zone:** `Europe/Nicosia` is named in four files, none of them a screen.

## List 7. Places that ask for fresh page data with `router.refresh()` (12)

`VerificationsClient.tsx:84, 112`; `TenantMembersClient.tsx:54, 74`; `ReportsClient.tsx:53`; `AirportQueueClient.tsx:57, 80, 89`; `MarkReadButton.tsx:21`; `HandoffActions.tsx:40`; `FleetClient.tsx:107, 122`.

## List 8. Visible texts per folder

Counted by script. About 5 percent of the entries are not real texts. Texts for screen readers, examples in fields and page titles are included. "Words" counts every text. A text that is used in several folders counts as "different" in each of them.

| Folder below `src/` | Files | Texts | Different | Words | Language |
|---|---|---|---|---|---|
| `app/app` driver app | 33 | 544 | 431 | 1,496 | 6 Greek, 1 mixed, others English |
| `app/admin` administration | 15 | 185 | 144 | 379 | English |
| `app/auth` sign-in, registration | 3 | 107 | 96 | 316 | English |
| `app/concierge` hotels | 5 | 98 | 81 | 353 | English |
| `app` landing page, prices, frame, failure pages | 5 | 71 | 65 | 424 | 4 Greek, others English |
| `components` | 6 | 41 | 37 | 81 | English |
| **The screens together** | **67** | **1,046** | **773** | **3,049**, in the different texts 2,676 | |
| `app/api` texts sent by the server | 13 | 45 | 44 | 242 | English |
| `lib` constants and types | 4 | 45 | 45 | 126 | 3 Greek, others English |
| `lib/services/whatsapp` | 3 | 84 | 84 | 617 | 39 Greek, 45 English |
| `lib/services` other | 9 | 25 | 25 | 133 | English |
| **Total** | **96** | **1,245** | **965** | **4,167** | **1,192 English, 52 Greek, 1 mixed, 0 Russian** |

By kind: text on the page 700, names in lists and tables 201, WhatsApp answers 80, failure and status messages 77, names for screen readers and tooltips 64, examples in fields 63, server texts 45, page titles and descriptions 15.

**First package** (without the pages of UX-48, administration and hotels in English): 33 files, 550 texts, 438 different, about 1,520 words. Largest files: registration 75, posting 53, licence 45, job page 40, settings 34 and 29, prices 32, alert settings 30, landing page 25, profile 22.

Not counted: sentences inside the database (`supabase/migrations/005_messaging_notifications.sql:168` first chat message, `188-231` alerts) and the e-mails of the sign-in service.

**Greek words on English pages:** `app/page.tsx:33, 70` (landing page), `app/pricing/page.tsx:68`, `app/app/profile/trusted-drivers/page.tsx:93`, `app/app/handoff/[legId]/page.tsx:115, 225`, `app/app/upgrade/page.tsx:175, 178`.

## List 9. Logic that exists more than once

The first six do the most damage. Chapter 6 of 06 explains them.

| Subject | Where | Consequence today |
|---|---|---|
| Rules of a job (take, confirm, reject, cancel) | `ride/[id]/page.tsx:28-77` and `leg-lifecycle.ts` | The page uses its own copy and does not look whether the job is still free (BE-01) |
| Price offers | `ChatThread.tsx:181-258` and `counter-offer.ts` | The careful version is not the one in use (FE-17) |
| Districts | 13 files, all named below, among them `locations.ts`, `drivers/page.tsx:12`, `settings/client.tsx:18-24`, `embed/[slug]/page.tsx:25-31` | The filter in the directory of drivers finds nobody. One list names Kyrenia (BE-32) |
| Licence and vehicle form | `register/page.tsx`, `onboarding/page.tsx`, `verification/page.tsx`, vehicle again in `settings/client.tsx` and `FleetClient.tsx` | Three ways to register, vehicle stored in three places (UX-17) |
| Prices of the plans | `lib/constants.ts:12-13` and `api/payments/jcc/checkout/route.ts:34-38` | Another price for each way of paying (BE-18) |
| Look of buttons and page headers | 36 versions of the blue button in 58 places (UX-46), the same header written 25 times | Contrast and size must be corrected in dozens of places |
| Colours of the job state | `ride/[id]/page.tsx:18-26`, `messages/page.tsx:98-105`, `messages/[id]/page.tsx:107-114` | "Expired" has a colour in one place only |
| Colours and names of the job type | `LegCard.tsx:20-26` (right names), `ride/[id]/page.tsx:11-16` (names that never occur) | The job page always says "Standard" |
| Vehicle types | `AirportQueueClient.tsx:206-215`, `FleetClient.tsx:29-34` | The same list typed twice |
| Price information of the hotel forms | `concierge/embed/[slug]/page.tsx:33-40`, `concierge/(portal)/new/page.tsx` | Must be changed twice |
| Repair of "list or single value" in database answers | 15 places in 10 files, for example `drivers/page.tsx:43`, `feed/page.tsx:50`, `CommentSection.tsx:48, 71` | Goes away with the type file (BE-21) |

**The 13 files that hold all districts by name** (row "Districts"): `lib/constants/locations.ts`, `lib/types/empty-leg.ts`, `lib/services/district-resolver.ts`, `lib/services/whatsapp/parser.ts`, `lib/services/ai/extract.ts`, `app/api/concierge/quote/route.ts`, `app/api/concierge/bookings/route.ts`, `app/auth/register/page.tsx`, `app/app/settings/page.tsx`, `app/app/settings/client.tsx`, `app/app/drivers/page.tsx`, `app/concierge/embed/[slug]/page.tsx`, `app/concierge/(portal)/new/page.tsx`.

## List 10. Packages: every version, and what a change means

State of 24 December 2026. "Newest" is the newest version of all. "Migration" means: a new main version that can break existing code. When and in which order: chapter 9 of 06. Which release notes were read directly: [06-SOURCES.md](06-SOURCES.md).

| Package | Now | Safe step | Newest | What the next main version changes | Advice |
|---|---|---|---|---|---|
| next | 15.5.15 | **15.5.31** | 16.5.3 | Migration. Needs Node 20.9, TypeScript 5.1, Safari 16.4, Chrome 111 or later. `middleware` is renamed `proxy` (the old name still works), `next lint` is gone. Cookies and addresses are read only in the new way, this code already does | **Patch now** (rated critical). 16.2 or newer by 31 January 2027 (FE-09) |
| react, react-dom | 19.2.5 | 19.3.1 | 19.3.1 | No main version. The announcement of 19.3 names nothing that breaks | With the patch. The screens do not change, they use the copy inside Next.js |
| @supabase/supabase-js | 2.103.0 | 2.121.0 | 2.121.0 | Same main version. From 2.110 it needs Node 22 (the live server has 24, the pipeline and the computer of the developer need it too). 2.107, 2.110 and 2.119 changed the renewal of the login and the sign-out | With the patch. Test sign-in, confirmation link, renewal after one hour, two tabs, sign-out, list, chat |
| @supabase/ssr | 0.10.2 | 0.10.3 | 0.12.7 | Nothing up to 0.12.7 is marked as breaking. The three cookie functions used here are outdated and will be gone in the next main version | 0.10.3 now, 0.12 with FE-06 |
| maplibre-gl | 5.24.0 | **5.24.2** | 6.23.1 | Migration: only the new module format, needs WebGL2 | **Patch now** (rated critical), or remove it with the map page |
| postcss | 8.5.10 | **8.5.35** | 8.5.35 | none | Patch now |
| autoprefixer | 10.4.27 | 10.7.1 | 10.7.1 | none | With the patch |
| tsx | 4.21.0 | 4.23.16 | 4.23.16 | none. Removes the warning about esbuild | With the patch |
| browserslist, nanoid, sharp, source-map-js, ws, postcss-selector-parser, qs, semver, baseline-browser-mapping, esbuild | come with others | corrected versions exist | | none | `npm audit fix`, without `--force` |
| tailwindcss | 3.4.19 | none needed | 4.3.5 | Migration: other configuration, renamed classes, other default borders, Safari 16.4 or later | **Stay.** No benefit for drivers |
| typescript | 5.9.3 | none needed | 7.1.2 | Migration. It refuses the setting `target: es5` used here | **Stay** until the framework names version 7 as supported (not confirmed) |
| date-fns | 3.6.0 | none needed | 4.4.0 | Small, only types change. Time zones come as an extra package | **Stay.** Chapter 12.6 needs no package |
| lucide-react | 0.470.0 | none needed | 1.96.0 | Small. Brand symbols are gone, symbols are hidden from screen readers by default | Later, with UX-46 |
| stripe | 14.25.0 | none needed | 23.4.0 | Migration. From version 18 the end of the paid period moved, `api/subscription/webhook/route.ts:45, 73` would read nothing. Version 23 needs Node 20 and changes the time limit of the signature check. The notes of 15 to 22 were not read completely | Only when payments are built |
| @stripe/stripe-js | 2.4.0 | remove | 10.5.1 | | **Remove**, not used |
| @types/node | 20.19.39 | 20.19.43 | 26.6.12 | Descriptions only | Set to the version of the server (24) when convenient |

## List 11. The language folder: structure, an example, what the trial showed, three traps

The trial ran in a separate copy with a stand-in of 20 lines instead of `next-intl` (**Verified** for the structure, not for the package).

**The folders:**

```
messages/el.json  en.json  ru.json     the texts, nothing else
src/app/[locale]/...                   all pages, unchanged inside
src/app/api/...                        stays where it is
src/lib/format.ts                      day, time, money (chapter 12.6)
src/middleware.ts                      chooses the language folder
```

**A text before and after:**

```tsx
// before
<h1>Available Legs</h1>
<p>{count} {count === 1 ? 'leg' : 'legs'} available</p>

// after
<h1>{t('title')}</h1>
<p>{t('count', { count })}</p>
// el.json   "count": "{count, plural, one {# δουλειά} other {# δουλειές}}"
// ru.json   "count": "{count, plural, one {# заказ} few {# заказа} other {# заказов}}"
```

**What the trial showed**

- All pages were only moved. Five files changed: page frame, app frame, landing page, bottom bar, page guard. One small file with texts was new.
- `/` and `/pricing` forward to the language. `/ru` answers with `lang="ru"`. The pages that are prepared in advance stay so, now three times.
- The same address `/app/feed` showed Greek, Russian or English, depending only on the choice of the person. No new sign-in was needed.
- The five words of the bottom bar fit at 360 px in all three languages.
- The code shared by all pages stayed at 102 kB.

**Three traps**

1. After the move every app page also has an inner address with the language (`/ru/app/feed`). The page guard must treat it like the normal one. In the trial it forwards to the address without the language. Write a test for it.
2. For wrong addresses the framework showed its own English page "This page could not be found". The page "not found" of Dromos needs one more file.
3. If the page frame read the language from a cookie, no page could be prepared in advance, and every page would become slower. The folder avoids that.

## List 12. The six ways to build the app: where hours and rates come from

All hours are estimates for one experienced developer, no offers.

| Way | Hours | Made of |
|---|---|---|
| 1. Responsive website | 0 to 4 | Only details of the layout, on top of the repairs |
| 2. Installable web app | 28 to 46 | FE-05 (20 to 34) plus queue and sender of the alerts on the server (8 to 12) |
| 2b. The same in Google Play | 6 to 12 more | The small official wrapper of Google, on top of way 2 |
| 3. Shell for both stores (Capacitor) | 70 to 130 more | Shell and signing 10 to 16, alerts of both makers 10 to 16, server pages turned into pages inside the app 30 to 55, sign-in and links 8 to 16, stores 8 to 16, devices 6 to 12 |
| 4. React Native | 330 to 550 | 20 screens of 12 to 20 hours each, foundation, alerts, stores. Types and rules can be used again |
| 5. Flutter | 380 to 650 | As 4, but nothing of the present code can be used again |
| 6. Two native apps | 650 to 1,100 | As 4, twice, with small savings in the second one |

- **Why way 3 costs so much.** Eight to ten pages for drivers are built on the server today. In the shell they must fetch their data from server addresses. Showing a website from the internet in it is, in the words of its makers, ["not intended for use in production"](https://capacitorjs.com/docs/v5/config) (**Reported**).
- **"Time to market"** counts one person with 20 to 25 working hours a week (**Assumption**).
- **45 to 85 euros an hour** is the planning range of this audit, the middle is 60. Reported middle values for senior developers: about 37 euros in [Cyprus](https://lemon.io/rate-calculator/cyprus/) (17 contracts of one platform) and about 66 in [Eastern Europe](https://freelancedesk.online/blog/freelance-web-developer-rate-survey-2026). Ask for your own offers before you decide.

## List 13. What the prepared repair covers in the code of the screens, and what is left

One main and two smaller database files and 29 app files, only as a complete set. Plan and conditions: [IMPLEMENTATION-PLAN.md](../IMPLEMENTATION-PLAN.md).

| Finding | With the repair | Left |
|---|---|---|
| BE-01 | Take, start, finish, cancel and rate are database functions | Delete the two old rule files `leg-lifecycle.ts` and `counter-offer.ts` (FE-10) |
| FE-03 | List of jobs, chat, job page and registration show a failure, posting shows it at the button | All other screens, one helper for reading and one for writing |
| FE-04 | Taking a job or sending a chat message without a signal brings a plain sentence, and the next try works (tested) | An app that opens without a signal, a list that loads again by itself, posting, a form that survives a reload |
| BE-21, FE-13 | Right names and Cyprus time on the job page and on the card | Description of the database for all screens, all other dates and amounts |
| BE-32, FE-11 | The directory shows approved drivers | Its district filter still finds nobody |
| FE-16 | Height of the chat | Safe areas, text of 16 px in the fields, height of the map |
| FE-17 | Own message shown once, a failed message comes back into the field | A long chat still shows the oldest 50 messages. Price offers are switched off |
| FE-12, UX-16 | The registration is stored also when the e-mail address is not confirmed yet. "Application Submitted" appears only after the server has answered. The check of this document found this last fault, and it was corrected and tested. A failure brings a plain sentence, and the entries stay | One description per form, real form elements, hints for the keyboard |
| FE-05, FE-14, FE-19, PERF-03 and all others | Not touched | Everything |
