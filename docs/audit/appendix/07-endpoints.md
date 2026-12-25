# 07 Appendix: lists for the developer

*Belongs to [07-BACKEND-AUDIT.md](../07-BACKEND-AUDIT.md). Evidence basis: commit 4684151, the structure of the live database on 24 December 2026, and tests in a local copy with invented data. All paths are below `src/`. The server addresses of today are in 07, section 6.2, those of the target are list 11.*

| List | Use it for |
|---|---|
| 1. The 38 database calls that cannot work | Repairing or removing them one by one (BE-21) |
| 2. The second fault behind the first | Planning: a page is not repaired when only its first fault is gone |
| 3. The 30 places that fail silently | Replacing each one by the two helpers of 07, chapter 4 (FE-03) |
| 4. Actions that are a chain of single changes | Moving each one into one database function |
| 5. Unnecessary requests and rules written twice | Cleaning up (BE-41) |
| 6. Test list for the new model | Turning the trial tests into lasting tests |
| 7. The eleven states | What is stored, who sees it, what stops doubles, how it recovers |
| 8. Service by service | What each module does today, and what to do with it |
| 9. Providers compared | Prices of flight data, messages and maps |
| 10. Texts of the messages | What stands on the locked phone or in the SMS |
| 11. The addresses of the target | Building the thin server functions of 07, section 2.2 |

## 1. The 38 database calls that cannot work

A script found all 219 database calls in 64 files, compared every table and column name with the live structure, and ran every reading call once against the copy. **Verified.** The words in brackets are the error codes of the database and of its web interface.

| Reason | Table | Calls | Where |
|---|---|---|---|
| Access rule calls itself (42P17) | `concierge_bookings` | 3 | `app/api/concierge/bookings/route.ts` 46, 135; `app/admin/tenants/page.tsx` 55 |
| Access rule calls itself (42P17) | `conversation_participants` | 4 | `app/app/messages/[id]/page.tsx` 18, 37; `app/app/messages/page.tsx` 26, 47 |
| Access rule calls itself (42P17) | `conversations` | 2 | `app/app/messages/[id]/page.tsx` 28; `app/app/messages/page.tsx` 38 |
| Access rule calls itself (42P17) | `corporate_members` | 2 | `app/app/corporate/page.tsx` 15, 51 |
| Access rule calls itself (42P17) | `counter_offers` | 5 | `app/app/messages/[id]/ChatThread.tsx` 190; `app/app/messages/[id]/page.tsx` 79; `lib/services/counter-offer.ts` 33, 80, 125 |
| Access rule calls itself (42P17) | `messages` | 3 | `app/app/messages/[id]/page.tsx` 68; `app/app/messages/page.tsx` 55, 65 |
| Access rule calls itself (42P17) | `tenant_members` | 3 | `app/admin/tenants/page.tsx` 46; `app/api/payments/jcc/checkout/route.ts` 99; `lib/services/concierge/tenant-scope.ts` 52 |
| Access rule calls itself (42P17) | `tenants` | 3 | `app/admin/tenants/[id]/page.tsx` 30; `app/admin/tenants/page.tsx` 34; `lib/services/concierge/tenant-scope.ts` 127 |
| Table does not exist | `airport_queue` | 6 | `app/app/airport/AirportQueueClient.tsx` 68, 87; `app/admin/page.tsx` 34; `app/app/airport/page.tsx` 17, 28, 40 |
| Link between two tables does not exist (PGRST200) | `driver_verification` | 1 | `app/admin/verifications/page.tsx` 10 |
| Link between two tables does not exist (PGRST200) | `empty_legs` | 2 | `app/app/ride/[id]/page.tsx` 86; `app/app/rides/page.tsx` 41 |
| Link between two tables does not exist (PGRST200) | `profiles` | 1 | `app/app/drivers/page.tsx` 25 |
| Column does not exist: `admin_users.full_name` | `reported_content` | 1 | `app/admin/reports/page.tsx` 10 |
| Column does not exist: `empty_legs.origin_district` | `empty_legs` | 1 | `lib/services/flight-match/service.ts` 201 |
| Column does not exist: `subscription_tier` | `profiles` | 1 | `app/api/payments/jcc/callback/route.ts` 128 |

Five more calls have the same fault with a normal login, but they run with the server key. In addition the function `get_earnings_summary`, which the earnings page calls, does not exist on the live database.

## 2. The second fault behind the first

In the copy the first fault of each page was repaired, to see what comes next. **Verified.**

| Page or function | First fault | What appears after its repair | Finding |
|---|---|---|---|
| Job page | Link to the names of the drivers | Still "Page not found": the column `phone_number` does not exist | BE-02 |
| Job page, after that | | Route, seats and wishes stay empty: the field names differ | BE-02 |
| Accept a job | The change is not stored | For several drivers the function answers "success" | BE-01 |
| Chat | Access rule | Only the oldest 50 messages are shown | FE-17 |
| Price offer | Access rule | "Accepted", but the price stays the same | BE-28 |
| Hand a job over | Licence of the colleague cannot be read | The colleague cannot read the job | BE-29 |
| Hotel form on a website | Access rule | The hotel is still not found (404) | UX-58 |
| Hotel booking | Access rule | Stored, but no driver sees it. Sent twice, stored twice | UX-58 |
| Drivers directory | Link to the licence | The filter compares "Larnaca" with "larnaca" | BE-32 |
| Office: reports | Column `full_name` | The list stays empty in its present form | BE-17 |
| Office: subscriptions | None, 0 rows without an error | The list stays empty | BE-17 |
| Flight suggestions | Columns `origin_district`, `destination_district` | The keys of flight and database have different time formats | BE-24 |
| JCC payment | Missing condition "still pending" | The column `subscription_tier` does not exist | BE-19 |

## 3. The 30 places that fail silently

"Silent" means: something failed, and the person sees a normal page or even a success message. 25 were proven in the copy ("tested"), five were read in the code ("read").

| No. | Place | What the person sees | What really happens | Proof | File |
|---|---|---|---|---|---|
| 1 | Accept a job | The page reloads, no message | Nothing stored, the job stays open | tested | `app/app/ride/[id]/page.tsx:28-39` |
| 2 | Confirm, reject, cancel | The page reloads, no message | The result of the change is not looked at | read | `app/app/ride/[id]/page.tsx:46-77` |
| 3 | List of jobs | "No legs available matching your filters" | The request failed (PGRST200) | tested | `app/app/rides/page.tsx:101-103, 223` |
| 4 | Drivers directory | "No drivers registered yet" | The request failed (PGRST200), three driver records exist | tested | `app/app/drivers/page.tsx:25-41` |
| 5 | Chat list | "No messages yet" | The request failed (42P17) | tested | `app/app/messages/page.tsx:26` |
| 6 | Send a chat message | The message appears in the chat | If storing fails, nobody is told | read | `app/app/messages/[id]/ChatThread.tsx:151-168` |
| 7 | Accept a price offer | "accepted! Price updated." | The database refused the price, the old price stays | tested | `app/app/messages/[id]/ChatThread.tsx:224-238`; `lib/services/counter-offer.ts:107-113` |
| 8 | Airport queue | "Queue is empty" | The table does not exist | tested | `app/app/airport/page.tsx:17-40` |
| 9 | Join the airport queue | The form stays open, no message | The request failed (404) | tested | `app/app/airport/AirportQueueClient.tsx:64-83` |
| 10 | Demand map | "No drop activity in this area in the last 30 days" | Every map request failed (500) | tested | `app/app/heatmap/page.tsx:138-156, 199` |
| 11 | Change the car in Settings | The form stays open, no message | The address does not exist (404), the old plate stays | tested | `app/app/settings/client.tsx:48-66` |
| 12 | Change districts or language in Settings | "Coming soon", no button calls it yet | The address does not exist (404), and the code behind it shows no message | tested | `app/app/settings/client.tsx:76-94` |
| 13 | Upgrade button | Nothing happens | The server answered 400 | tested | `app/app/upgrade/page.tsx:97-104` |
| 14 | Accept a flight suggestion | "accepted" | The suggestion does not exist | tested | `app/api/flight-matches/route.ts:91-104` |
| 15 | Flight matching run | "errors: []" | The search for listings failed (42703) | tested | `lib/services/flight-match/service.ts:201-207` |
| 16 | Flight data run, no provider connected | Zero flights, no error | An imitation source was used | tested | `app/api/flights/poll/route.ts:58-66` |
| 17 | Earnings page | EUR 0.00 | The database function does not exist | tested | `app/app/earnings/page.tsx:36` |
| 18 | Tax export | The file is downloaded | The record of the download is never written, 0 rows after 7 downloads | tested | `app/api/tax/export/route.ts:82-96` |
| 19 | Company page | "No Corporate Account" | The request failed (42P17) | tested | `app/app/corporate/page.tsx:15-51` |
| 20 | Registration, photos | "Application submitted" | The storage folder does not exist, the photos are lost | tested | `app/auth/register/page.tsx:186-213` |
| 21 | Sign-up, profile step | Goes on to the start page | Errors when storing phone and district are ignored | read | `app/auth/onboarding/page.tsx:44-49` |
| 22 | Hotel booking | "The guest trip is in the driver queue" | No driver can see it, nobody is told | tested | `app/concierge/(portal)/new/page.tsx:157` |
| 23 | JCC payment | "succeeded" | No plan is stored | tested | `app/api/payments/jcc/callback/route.ts:104-140` |
| 24 | Stripe event | 200 "received" | Database errors are not looked at, the event is lost | read | `app/api/subscription/webhook/route.ts:27-100` |
| 25 | Office: applications | "No pending verifications. All caught up!" | The request failed (PGRST200), one is waiting | tested | `app/admin/verifications/page.tsx:9-12` |
| 26 | Office: approve | The driver leaves the list | The licence record changes, the driver profile does not | tested | `app/admin/verifications/VerificationsClient.tsx:62-87` |
| 27 | Office: reports | "No reports" | The request failed (42703), one exists | tested | `app/admin/reports/page.tsx:9-13` |
| 28 | Office: subscriptions | "No subscriptions" | One exists, but it is not shown | tested | `app/admin/subscriptions/page.tsx:8-12` |
| 29 | Office: hotels | "No tenants yet" | The request failed (42P17), four exist | tested | `app/admin/tenants/page.tsx:33-62` |
| 30 | WhatsApp: tariff lookup | The price is accepted | An error of the lookup counts as "no tariff" | read | `lib/services/whatsapp/meter-lookup.ts:30-50` |

## 4. Actions that are a chain of single changes

Each action changes two or more tables with single requests. When the second step fails, the first one stays. **Verified**, read in the code.

| Action | Steps today | What remains when the second step fails | File |
|---|---|---|---|
| Approve a driver | Licence record, then profile | "Approved" without the badge. Happens today every time (BE-08) | `app/admin/verifications/VerificationsClient.tsx:62-87` |
| Accept a hand-over | Job, then proposal | Job moved, proposal still "waiting" | `lib/services/peer-handoff/service.ts:212-255` |
| Accept a price offer | Offer, then price | "Accepted" with the old price (tested) | `lib/services/counter-offer.ts:97-111` |
| Full registration | Account, profile, licence, photos | Account without an application | `app/auth/register/page.tsx:186-243` |
| Create a hotel | Hotel, then owner | Hotel without an owner, the answer is still "created" | `app/api/admin/tenants/route.ts:96-136` |
| JCC payment | Payment, then plan | Paid without a plan (tested) | `app/api/payments/jcc/callback/route.ts:89-113` |
| Publish by WhatsApp | Listing, then draft, then dialogue | Listing published, the dialogue still asks for the yes | `lib/services/whatsapp/handler.ts:460-500` |

## 5. Unnecessary requests and rules written twice

| Where | What happens | Better | Finding |
|---|---|---|---|
| Chat list | About four questions per conversation, one after the other. 30 conversations: about 120 | One function, one question | FE-17, PERF-02 |
| List of jobs | All open listings, again after every change of any listing | First 30, more on demand, a sign for new ones | PERF-03, PERF-05 |
| Demand map | Up to 16 requests per move, all fail | Hide | BE-26 |
| Page numbers in a list | Counting all 2,000 open jobs took 480 ms in the copy | Show no total, only "more jobs" | PERF-03 |
| Tax page | A full export at every change of year or quarter | One button | BE-34 |
| Voice messages | The whole file is loaded before its size is checked | Look at the size first | BE-36 |
| Steps of a job | In `leg-lifecycle.ts` and again in `ride/[id]/page.tsx:28-77` | One database function per step | BE-41 |
| Price offers | In `counter-offer.ts` and again in `ChatThread.tsx:181-258` | One database function | BE-41 |
| Names of places | Five lists: `district-resolver.ts`, `whatsapp/parser.ts`, the instructions in `ai/extract.ts`, `constants/locations.ts`, and districts typed into several forms | One table of places | BE-16 |
| Prices of the plans | Two lists with different numbers | One table | BE-18 |
| Tariff lookup | One file used by five others, but it lies in the WhatsApp folder | One lookup for official fares, as information only | BE-41, LEG-02 |

## 6. Test list for the new model

These cases were tried with [07-target-model.sql](07-target-model.sql), [07-messages.sql](07-messages.sql) and [07-routes-and-plans.sql](07-routes-and-plans.sql). All gave the answer in the last column. The word in `code` is the reason the function returns. Every line should become a lasting test.

| Area | What is tried | Answer that must come |
|---|---|---|
| Winner | 50 drivers take the same job at the same moment, 40 rounds | One yes per round. The stored driver is the one who was told yes. All others `already_taken` |
| Winner | One driver taps 50 times, with one and with 50 request numbers | 50 times yes, the same job number |
| Winner | Two drivers each tap two overlapping jobs, all four taps at once, 100 rounds | 200 yes, no overlap, no job with two drivers, 400 of 400 answers come back |
| Overlap | One driver takes two overlapping jobs at the same moment, 20 rounds | One yes, one `overlaps_your_other_job` |
| Who may take | Licence pending, suspended, paper missing, paper ends before the trip, own listing, not signed in | Refused with the reason, the job stays free |
| Base area, strict | Four trips: Paphos hotel to Larnaca Airport, Larnaca Airport to Paphos, Larnaca Airport to Limassol, Limassol hotel to Paphos | The Paphos taxi gets the first two, the Limassol taxi the last two. Otherwise `outside_base_area` |
| Base area, start or end | The same four trips | The Paphos taxi also gets Limassol hotel to Paphos. Everything else as before |
| Base area, off | The same four trips | Both taxis may take all four |
| Car | Six seats needed. Wheelchair. Insurance missing or ending before the trip. Two cars | `no_vehicle_with_enough_seats`, `no_accessible_car`, `vehicle_papers_missing_or_expired`. The smallest car that fits is stored |
| Papers | Early renewal, renewal still waiting, a new kind of paper from a later date | An early renewal never blocks. The new paper counts from its date |
| Publishing | Company member posts a passenger job, a free taxi, a wish, and takes a job | Only the passenger job works. A suspended member, a stranger and a company without approval are refused |
| Publishing | 19 wrong entries. **Free taxi or wish:** with a price, with a passenger fare, with an answer time, a wish with a price. **Job:** without the kind of fare, without the amount between the two drivers, with an amount but without saying who pays it, fixed airport fare without the fare, "already paid" although the driver should collect, confirmed at once although the customer was not asked, answer needed after the start of the trip, offer for one colleague without naming them, fleet job without a company. **Every kind:** five child seats, nine seats, unknown district, empty place name, same place as start and end, the same trip a second time by accident | All refused by the database |
| Publishing | The same form sent twice. The same trip again. "Yes, a second car" | Stored once. Refused. Stored |
| Consent | The job giver says yes without the tick "my customer agrees" | `ask_your_customer_first` |
| Reservation | It runs out, and the clean-up job has not run | The next driver gets the job, the first one is `released` |
| Reservation | The job giver declines, then answers a second time | Job free again. `not_waiting_for_your_answer` |
| Job giver suspended, or the own paper ended, after a colleague took the job | The job giver says yes, or says no. The reservation runs out. The driver cancels. Nobody came and the job giver wants another driver | A suspended job giver gets `account_suspended` for the yes. After the three next ones the job waits as a draft, nobody else sees it or can take it. The last one goes to the office. For a job of a company only a suspension counts |
| Driver suspended after taking a job, or one of the two has blocked the other | The job giver says yes | `driver_not_available`. The reservation ends, the job is on the list again |
| Hand-over | Ten taps at once. A busy colleague. An old offer. A colleague of another base area | One transfer. `overlaps_your_other_job`. `offer_not_open`. `outside_base_area`. The first driver keeps the job |
| Steps | All 72 possible changes of state | 20 allowed, 52 refused |
| Start | A week too early. A stranger. A driver suspended since the agreement | `too_early`, `not_your_job`, `account_suspended` |
| Finish | Without the answer "on my way home", the answer later, then another answer | Finished. Stored. The first answer stays |
| Second yes | A stranger, the driver, the job giver twice, before the end | Only the job giver, only after "Finished", one line in the history |
| Cancel | Without a reason. Driver 26 hours before. Job giver 1.5 hours before. While driving. After the agreed time | `reason_missing`. Back on the list. Ended. `already_started_or_closed`. `too_late_report_a_problem` |
| Limits, with the private people module | A fourth open request. A new job after three given back within 24 hours. An eleventh new job. Publishing after ten cancelled jobs. The same job again within an hour after a "no" | `too_many_open_requests`, `too_many_given_back`, `too_many_new_jobs`, `too_many_cancelled`, `ask_the_giver_first` |
| Job giver not allowed any more | A colleague takes a job whose giver was suspended, or whose company was switched off | `giver_not_available`. The entry leaves the list within 15 minutes |
| Old request number | The same number for another job. The same number after the turn has ended | `request_id_used_before`, `turn_is_over` |
| Own job | The job giver takes over the own job through a hand-over | `own_listing` |
| No-show | After 5 minutes, ten taps after 15 minutes, after 30 hours | `too_early`, one new listing, `too_late` |
| Problem | Two days too early, during the trip, closed without a note, after nine days, a sixth answer | `too_early_use_cancel`, stopped, `note_missing`, `too_late`, `too_many_answers` |
| Nobody presses anything | 24 hours after the planned end | Finished, marked "closed by the system" |
| Passenger details | Other drivers, a driver with a reservation, the driver after the agreement, 20 and 27 hours after the start | No, no, yes, yes, no |
| Direct access | A browser writes into a table or calls an inner function | "Permission denied" |
| Free taxi | A colleague tries to take it. A job for this one driver. The job is agreed | `answer_with_a_job`. Only this driver sees it. The free taxi leaves the list by itself |
| "I need an answer by" | Five clean-up runs at the same moment after this time | The job giver is asked once |
| Clean-up | Five runs at once with 30 old reservations and 20 departed listings | Each one is handled once, nothing is left |
| Regular trips | A week in which the clocks change. Five runs at once. Skipped day, pause, end, own booking, suspension, old paper | 06:00 Cyprus time on every day. Nothing twice. Not published, with the reason |
| Messages | The same event 20 times. 600 messages and 5 senders. A sender stops. The provider refuses. An old alert | One message. None twice. Taken over after two minutes. Failed after five tries. Never sent |
| Quiet hours | 22:00 to 06:00 in winter and summer time, with an urgent message | Waits until 06:00. The urgent one goes at once |

**The 19 inputs of today's posting address (BE-15).** Each one was sent once by a signed-in driver in the copy. **Verified.** Eight wrong ones were stored. The last column is the answer the new form and the server function must give (**Recommendation**).

| No. | What was sent | Answer today | Right answer |
|---|---|---|---|
| 1 | Text that is not JSON | Refused, 400 | The same |
| 2, 3 | Price 0, price minus 5 | Refused, 400 | Minus 5 refused. 0 is allowed as the amount between the two drivers |
| 4, 5 | Price below 40 percent and above 90 percent of the meter | Refused, 422 | Stored. Dromos sets no limits (LEG-02) |
| 6 | A date that does not exist | Refused, 400 | The same |
| 7 | Departure in 2020 | **Stored** | Refused, `departure_passed` |
| 8 | Same place as start and end | **Stored** | Refused, the message names the field |
| 9, 10 | 12 seats, 0 seats | Refused, 422, but the text speaks about the price | Refused, the message names the seats |
| 11 | Unknown kind of listing | Error 500 | Refused, the message names the field |
| 12 | Empty places | **Stored** | Refused, the message names the field |
| 13 | Start missing | Error 500 | Refused, the message names the field |
| 14 | Greek place names with 500 euros | **Stored**, but the places are not recognised | Stored, with the place from the fixed list (BE-16) |
| 15 | Unknown places with 500 euros | **Stored** | Refused, `place_unknown` |
| 16 | 99 passengers in four seats | **Stored** | Refused, the message names the seats |
| 17, 18 | The same listing twice | Both **stored** | The first one stored, the second refused, unless "a second car" |
| 19 | A note that is too long | **Stored** | Refused, at most 1,000 characters |

## 7. The eleven states

Who brings a job into a state, and when, stands in 07, section 8.2. Who is told stands in 11.2. This is the technical half. (**Recommendation**, tested where list 6 says so)

| State | What is stored | Who sees it | What stops doubles | If something is interrupted |
|---|---|---|---|---|
| Draft | Listing, passenger details in a second table | Poster | Number of the form | The form keeps its number, sending again changes nothing |
| Published | A line in the history, the first moment on the list | All approved drivers, or first only the chosen circle. Never the passenger details | The same trip twice is refused | Leaves the list by itself when the time is over |
| Reserved | One turn with driver, car and busy time, end of the reservation | Job giver and this driver. For all others it is gone | One active driver per job, one trip per driver and time | After 10 minutes, or 3, it is free again, even if the clean-up job does not run |
| Agreed | Moment of the customer's consent | Both sides. The driver now also sees passenger, phone and pick-up point | A second answer is refused | Own free taxis for the same time leave the list by themselves |
| Under way | Time of the start | Both sides | The second tap gets the same answer | Nobody presses "Finished": closed after 24 hours |
| Finished | End time, who closed it, "on my way home", the yes of the job giver | Both sides. Passenger details disappear for the driver 24 hours after the trip | The second tap gets the same answer | A problem can still be reported for 7 days |
| Expired | A line in the history | Poster | Once, also with five clean-up jobs at the same moment | Runs again a minute later |
| Cancelled | Who, why, how many hours before | Both sides | Only until the agreed time | Nothing left to do |
| Declined | The turn ends with "declined" | Job giver and this driver | Only while the job is reserved | The job is published again in the same step, or waits as a draft if the job giver is suspended (list 6) |
| Problem | Kind, answers of both sides, result and note of the office | Both sides and the office. Passenger details stay visible until it is closed | One open problem per job | Stays on the list of the office until it is closed |
| Reassigned | Old turn, new turn, link between them | The first driver sees that it was handed on, the new driver sees everything | Ten taps gave one hand-over | One step. If the colleague may not take it, the first driver keeps the job. The question to the job giver before it is still to write |

## 8. Service by service

All modules in `src/lib` were read completely and called with the live structure where that is possible without foreign accounts. (**Verified**)

| Module (lines) | What it does and what is wrong | What to do | Finding |
|---|---|---|---|
| `leg-lifecycle.ts` (184) | All steps of a job, with a good table of allowed steps. Used by no page. It looks at the error but not at the number of changed rows, and it reads first and writes later | Replace by the functions of the target model, then delete | BE-01, UX-02, BE-41 |
| `counter-offer.ts` (152) | Price offers. Used by nobody, the chat has a second version. Offers that ran out and offers for cancelled jobs can be accepted, five offers at once are all stored | One amount per job at the start | BE-28 |
| `peer-handoff/service.ts` (418) | Hands a job to a colleague. Careful code, but refused at both ends, because each side needs a row that the other side may not read. Its tests are green because their imitation has no access rules (QA-02) | One function: `accept_reassignment` | BE-29 |
| `pricing.ts` (245) | Meter price, limits of 40 and 90 percent, a suggestion from 60 percent. Correct calculation of a rule for which we found no legal basis (our reading): between Paphos and Larnaca it refuses everything above 91.76 euros, and the official day fare from Paphos Airport to Larnaca is 105 | Remove limits and suggestion. Keep a table of official fares with source and date | LEG-02, LEG-14 |
| `district-resolver.ts` (46) | Finds the district of a typed place. 13 of 20 test names fail, among them Λάρνακα, Πάφος and Coral Bay. "Vulcan" is read as Larnaca, because it contains "lca" | One fixed list of places | BE-16 |
| `whatsapp/meter-lookup.ts` (50) | Reads the tariff. An error counts as "no tariff", and the day is taken in UTC instead of Cyprus time | One lookup, as information only | FE-03, DB-14 |
| `flight-match/` (165, 114, 325) | Reads flights and suggests listings. Never a suggestion: it asks for two columns that do not exist. At most 100 flights, nothing after midnight, no cancelled flights, no time limit | Do not repair. Build the small module of 07, chapter 10 | BE-24 |
| `heatmap/tiles.ts` (100) | Correct calculation of map squares. The database function behind it always fails | Hide the page | BE-26 |
| `whatsapp/` bot (handler 715, parser 376, replies 234) | A complete dialogue with a correct signature check. It fails on "από Πάφο" and "Λεμεσό", forgets the answer when a price is missing, does not know words that it recommends, says "today" and stores tomorrow, sends a link to a page that does not exist, and stores one yes five times | Keep it switched off | BE-30 |
| `whatsapp/voice.ts`, `media.ts`, `ai/` | Voice to text, text to fields. A good idea is inside: the same recording is not paid twice. But a short failure is kept as final, no call has a time limit, and the size is checked after loading | Later, only with proof ([15](../15-AI-AUTOMATION.md)) | BE-36 |
| `concierge/tenant-scope.ts` (133) | Finds the hotel of a person. Always answers "no hotel", because the table of members cannot be read | Switch the portal off. A hotel becomes a company that posts normal jobs | UX-58, BE-03 |
| `jcc/` (60, 142, 108) | Card payments. A wrong signature is refused. But a paid order stores no plan, and three of ten identical messages at once counted as the first. The order of the fields needs a confirmation by JCC | Leave it off | BE-19 |
| `tax/` (156, 108) | Tax estimate from tax rates of 2024, without any data behind it. The XML form is a placeholder | Remove. A plain list of finished trips is enough | BE-34 |
| `unit-econ/model.ts` (266) | A business calculation with 19 and 29 euros a month. The app shows 4.99 and 14.99 | Replaced by [18](../18-FINANCIAL-PROJECTIONS.md) | BE-18 |
| `constants.ts`, `config/beta.ts` | Prices fixed in the code, the JCC checkout has others. The switch "free in the beta" is read by no file | One price table | BE-18 |
| `i18n.ts` (186) | Greek and English texts, used by no screen | Use or remove with the language work | FE-14 |
| `constants/locations.ts` | A list of 20 places that the form does not use | Becomes the table of places | BE-16 |
| `hooks/useRealtimeLegs.ts` | Any change of any listing makes every open list load everything again. The second half, live notices, is used by nobody | 07, section 6.14 | PERF-05 |
| `supabase-server.ts` | Two connections: with the rights of the person, and with the server key, which stands above the access rules | Keep both. Change the cookie functions to the new form | FE-06 |
| `types/*.ts` | Description of the tables, written by hand. It does not match the database | Create it from the database | BE-21 |

## 9. Providers compared

Prices in euros, **Reported**, collected on 24 December 2026. Prices in US dollars were changed at 1.0678 dollars for one euro, the [rate of the European Central Bank](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) of 23 December 2026. Most pages could be read only as search results, so open the link and compare before signing. The choice of plans is in [12-INFRASTRUCTURE.md](../12-INFRASTRUCTURE.md).

| Need | Provider | Price | Verdict | Source |
|---|---|---|---|---|
| Flight times | **AeroDataBox** | Test plan 7.02 a month (5,000 units), Starter 17.79 (40,000), Growth 92.71 (400,000). One question about one airport costs 2 units: the test plan is enough for a question every 30 minutes, Starter for every 5 minutes | **First choice.** Business use allowed, can report changes by itself. Data may be kept 7 days at most. A page with live times for Larnaca exists, Paphos is not confirmed | [Test plan](https://aerodatabox.com/pricing), [other plans](https://aerodatabox.com/direct-subscriptions), [terms](https://aerodatabox.com/2026-09-terms-update), [Larnaca](https://aerodatabox.com/airports/LCLK) |
| Flight times | AviationStack (in the code today) | Free for private use only, 46.82 (10,000 calls, 100 rows each), 140.47 | More expensive, two pages needed for Larnaca in summer | [Prices](https://aviationstack.com/pricing) |
| Flight times | FlightAware | From 93.65, from 936.50 | The small plan excludes business to business | [Prices](https://www.flightaware.com/commercial/aeroapi) |
| Flight times | Flightradar24 | 8.43 (30,000 credits), 84.29 | Raw data may not be passed on. Possible second choice | [Prices](https://fr24api.flightradar24.com/docs/credit-overview), [terms](https://www.flightradar24.com/terms-of-service) |
| Flight times | OpenSky | 0 | Not for businesses | [Terms](https://github.com/openskynetwork/opensky-api/blob/master/docs/free/index.rst) |
| Flight times | Websites of the airports | 0 | A link yes. Automatic copying needs permission | Our reading |
| Distances | Own table between about 60 places | 0 | **First choice at the start** | |
| Distances | Google Routes | 10,000 requests a month free, then 4.68 per 1,000 | Later, for exact roads | [Prices](https://developers.google.com/maps/billing-and-pricing/pricing) |
| Distances | Mapbox | 100,000 free, then 1.87 per 1,000 | Later, cheaper for many requests | [Prices](https://www.mapbox.com/pricing) |
| Map picture | Button that opens the map app of the phone | 0 | **First choice at the start** | [Google](https://developers.google.com/maps/architecture/maps-url) |
| Map picture | OpenFreeMap or an own map file | 0 | If a map is needed one day | [OpenFreeMap](https://github.com/hyperknot/openfreemap), [Protomaps](https://github.com/protomaps/docs/blob/main/pmtiles/index.md) |
| Map picture | MapTiler | 28.10 a month | With a contract | [Prices](https://www.maptiler.com/cloud/pricing/) |
| Map picture | Public OpenStreetMap server (in the code today) | 0 | Not for a business, it may block the app without notice | [Rules](https://github.com/openstreetmap/owg-website/blob/main/policies/tiles.md) |
| Alerts on the phone | **Web push**, sent by the app itself | 0 | **First choice** | [Apple](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers.md) |
| Alerts on the phone | Firebase, OneSignal | 0. OneSignal free up to 1,000 app users, then from 17.79 a month | Not needed | [Firebase](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans), [OneSignal](https://onesignal.com/blog/understanding-onesignals-pricing/) |
| SMS | **Prepaid pack of a Cyprus gateway**, for example WebSMS | 30 for 1,200, so 0.025 each. Greek text above 70 characters counts double | **First choice** | [Prices](https://www.websms.com.cy/en/packages) |
| SMS | SMS.to, BudgetSMS, BulkGate, Twilio | 0.0215, 0.024, from 0.0093, 0.0809 each | Compared | [SMS.to](https://sms.to/gateway/cyprus/), [BudgetSMS](https://www.budgetsms.net/sms-gateway-pricing/cy/cyprus/), [BulkGate](https://www.bulkgate.com/en/pricing/sms/cy/cyprus/), [Twilio](https://www.twilio.com/en-us/sms/pricing/cy) |
| Phone check | The same pack | 0.025 per code | **First choice** | As above |
| Phone check | Twilio Verify | 0.128 per check | Compared | [Prices](https://www.twilio.com/en-us/verify/pricing) |
| E-mail | **Resend** | 0 up to 3,000 a month and 100 a day, then 18.73 a month | **First choice** | [Prices](https://resend.com/docs/knowledge-base/what-is-resend-pricing) |
| E-mail | Brevo, Postmark | From 7, 14.05 a month | Compared | [Brevo](https://www.brevo.com/facts/), [Postmark](https://postmarkapp.com/pricing) |
| WhatsApp, automatic | Meta with Twilio | Meta 0.0072 per message, 1,000 answers a month free, plus Twilio 0.0047 per message in both directions. That Cyprus is billed in the group "Other" is an **Assumption** | Not at the start | [Price list of Meta, October 2026](https://www.gupshup.ai/resources/wp-content/uploads/2026/11/USD_Oct2026.pdf), [Twilio](https://www.twilio.com/en-us/whatsapp/pricing) |
| WhatsApp, automatic | 360dialog | 49 a month without the fee per message | Not at the start | [Prices](https://360dialog.com/whatsapp-api) |
| WhatsApp, by hand | Link that opens WhatsApp with a ready text | 0 | From the first day | |
| Calls | Button that opens the dialler | 0 | **First choice** | |
| Calls | Computer calls | 0.157 a minute | Not needed | [Prices](https://www.twilio.com/en-us/voice/pricing/cy) |
| Error reports | Sentry | 0 for one person up to 5,000 errors a month, then 27.16 a month | **First choice** | [Prices](https://sentry.io/pricing/) |

## 10. Texts of the messages

A proposal (**Recommendation**). Who gets which message on which channel stands in 07, section 11.2. No text contains the name, number or address of a passenger. Under 70 characters if it may go out as SMS. The Greek texts must be checked by a native speaker, the Russian ones come later.

| Event | English | Greek |
|---|---|---|
| Job for the way home | Larnaca Airport to Paphos 15:00. 73 euros more than driving home empty. | Αεροδρόμιο Λάρνακας προς Πάφο, 15:00. 73 ευρώ παραπάνω από το να γυρίσεις χωρίς πελάτη. |
| Free taxi that fits an open job | A colleague is free from Larnaca to Paphos at 15:00. | |
| A driver takes the job | A colleague takes your job at 15:00. Answer within 10 minutes. | Συνάδελφος παίρνει τη δουλειά στις 15:00. Απάντησε σε 10 λεπτά. |
| Job agreed | Agreed: Larnaca Airport to Paphos, today 15:00. | Έκλεισε: Αεροδρόμιο Λάρνακας προς Πάφο, σήμερα 15:00. |
| Declined, or time ran out | Not agreed. The time ran out, you are free again. | |
| Job giver cancels | Cancelled: job today 15:00. Reason in the app. | Ακυρώθηκε: η δουλειά σήμερα στις 15:00. Ο λόγος είναι στην εφαρμογή. |
| Driver cancels | Your driver cannot come. The job is on the list again. | Ο οδηγός σου δεν μπορεί να έρθει. Η δουλειά είναι πάλι στη λίστα. |
| 24 and 2 hours before | Today 15:00, Larnaca Airport to Paphos. | |
| Driver starts | Your driver is on the way. | |
| Flight late | Flight 55 minutes late. New pick-up 15:55? | |
| Flight cancelled, or the next trip is in danger | Flight cancelled. Please look at the job at 15:00 now. | |
| Flight landed | Landed at 14:12. | |
| Trip finished | Finished. Did the trip take place? Open between you: 20 euros. | |
| No-show or problem | A problem was reported. Please answer. | |
| Hand-over asked | A colleague asks: can you take the job at 15:00? | |
| Hand-over accepted | A new driver has your job at 15:00. | |
| Chat message | New message about the job at 15:00. | |
| Nobody took it by the time you need an answer | Nobody took your job yet. Keep it open or take it back? | |
| Listing expired | Nobody took it. Publish again for tomorrow? | |
| Paper ends | Your car insurance ends in 14 days. | Η ασφάλεια του αυτοκινήτου σου λήγει σε 14 μέρες. |
| Papers checked | Welcome. You can take jobs now. | |
| Account suspended | Your account is suspended. Reason and objection in the app. | |
| Three days before a pass ends | Your pass brought you 3 jobs. It ends on Friday. Nothing renews. | |
| Announcement of the office | Free text, at most 120 characters. | |

## 11. The addresses of the target

One address per step, and each one calls one database function (**Recommendation**). Reading goes through the access rules. `{id}` is the number of the listing. "To write" means: the function does not exist yet.

| Address | Who | Database function |
|---|---|---|
| POST `/api/listings` | Approved driver, member of an approved company | To write, one transaction with the passenger details |
| POST `/api/listings/{id}/accept` | Approved driver | `accept_listing` |
| POST `/api/listings/{id}/answer` | Job giver, yes or no | `answer_reservation` |
| POST `/api/listings/{id}/start`, `/finish` | Driver of the job | `move_job` |
| POST `/api/listings/{id}/confirm-trip` | Job giver | `confirm_trip` |
| POST `/api/listings/{id}/cancel` | Job giver or driver, with a reason | `cancel_job` |
| POST `/api/listings/{id}/no-show`, `/problem`, `/problem-answer` | Both sides | `report_no_show`, `report_problem`, `answer_problem` |
| POST `/api/listings/{id}/take-back`, `/keep-open` | Poster | To write |
| POST `/api/listings/{id}/hand-over`, `/api/hand-overs/{id}/accept` | Driver of the job, job giver, colleague | Offer to write, `accept_reassignment` |
| GET `/api/ways-home` | Driver | Matching (07, chapter 9), own data only |
| POST `/api/application`, `/api/papers`, `/api/me/...`, `/auth/logout` | Signed in | Own data (07, section 12.4) |
| GET `/job/{link}` | Everybody: direction, day, hour, "still free" or "taken", "for licensed taxi drivers". No amount, no name | One read function, to write |
| POST `/api/office/...` | Administrator, role checked in the function | `close_problem`. Approving papers and suspending are ready in the people part (07, section 8.12), others to write (07, section 12.3) |
| GET `/api/office/figures` | Administrator | `owner_metrics`, `owner_routes`, `filled_returns`, `return_cohorts`, `direction_health` |
| POST `/api/incoming/{service}` | Outside services with a signature | 07, section 6.10 |

**Old numbers.** Several findings were reported twice. The register keeps one number: BE-05 (also LEG-04), BE-16 (DB-12), BE-17 (DB-35, UX-56), BE-02 (UX-01), BE-13 (QA-21), BE-21 (QA-05), BE-29 (QA-28), DB-14 (QA-36), FE-14 (UX-40), LEG-02 (UX-09), LEG-07 (UX-47), PERF-01 (OPS-08), PERF-02 (DB-17), PERF-03 (DB-18), PERF-05 (DB-19).
