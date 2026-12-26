# 16 Testing plan: what is tested, what is not, and what must pass before real drivers join

What do the tests of Dromos prove today? What happens in the 20 situations of your brief? Which tests must pass before which step?

*Basis: the code (saved state 4684151, a "commit") and the structure of the production database, both read on 24 December 2026. All tests ran in a local copy with invented data. On the live site only the speed of four public pages was measured. Statements about today are **Verified**, statements about the future are **Recommendations**, unless a line says otherwise. **Reported** means: from an outside source. Numbers like QA-01 are findings, all in the [register](FINDINGS-REGISTER.md).*

## In short

1. **The code is healthy, the product does not work.** It builds, and all 170 checks of its 17 test files pass. But they check calculations. No page, no server address and no database rule has a test (QA-01).
2. **For the tests, order first:** one command that runs them all (QA-03, 2 to 4 hours, in January). Then automatic checks before a change goes live (OPS-01, 8 to 14 hours, by 4 March). In the small order both wait for gate 3 ([plan, chapter 6](IMPLEMENTATION-PLAN.md)).
3. **Four steps.** The phone trial uses no app and needs no test. The trial version for known drivers needs green tests on the repaired path and a written list of the red ones. The app opens for all members when 31 tests and seven more pass, with one exception (8.1). At the commercial launch they run by themselves on every change.
4. **The 31 tests exist** (chapter 8). Today 3 of 31 pass, with the prepared repair 19 of 31. Ask for this number: it shows how far the repair is.
5. **None of your 20 situations ends as it should** (chapter 5). Three work in part. Five need functions that do not exist yet.
6. **Accepting a job gives no answer.** Two drivers tapped at the same moment, 25 times. Each time nobody had the job, and the page showed nothing to either of them (BE-01).
7. **An agreed job is not safe yet.** A cancellation stores no time, person or reason, and the job giver is not told when the driver cancels (QA-18). When an account is deleted, the other driver loses the job without a notice (LEG-13). The licence check must be complete before real drivers join (BE-05, details private).
8. **Weak signal.** When the connection drops while posting, the button stays blocked without a message (FE-04). A second try can store the job twice (BE-15).
9. **Two nights a year times can be one hour wrong:** 28 March and 31 October 2027 (DB-14). A corrected function passed 25 of 25 tests (chapter 6).
10. **Not tested:** Safari, real phones, real e-mail, real payments, real drivers (chapter 14).

**Words used here:**

- **Test suite:** a list of checks that a computer runs. Green means passed, red means failed.
- **Access rule:** a rule inside the database: who may read or change a row.
- **Test copy:** the whole system a second time, with invented data. Developers say "staging".
- **Pipeline:** checks that run by themselves after every change ([12, chapter 4](12-INFRASTRUCTURE.md)).
- **UTC:** world time. Cyprus is 2 hours ahead in winter, 3 in summer.

## 1. The state of testing in one table

| Question or command | Result today | Finding |
|---|---|---|
| Test files | 17 files, 3,509 lines, 170 checks. **All pass** in 12 s, started one by one with `npx tsx` | QA-01 |
| How much code do they run? | 1,753 of 14,149 executable lines, **12.4 percent**: services 1,753 of 2,827 (62 percent), pages 0 of 8,663, server addresses 0 of 1,548, components (building blocks of pages) 0 of 686, the rest 0 of 425 | QA-01 |
| Without any test | All 43 pages, 24 server addresses, 10 components and 14 page parts. In the database all 98 access rules, 17 triggers (steps that start by themselves) and 13 functions | QA-01 |
| Do they run by themselves? | No. No `.github` folder, no other automatic run | OPS-01 |
| `npm test` | **"Missing script"**. With the command of 7.2 all pass in 2 s, and it fails when one expectation is changed on purpose | QA-03 |
| Type check, `npx tsc --noEmit` | App: pass in 6 to 11 s. Test files, left out today: **6 errors**, `peer-handoff/service.test.ts:261`, `whatsapp/voice.test.ts:64, 138, 174, 205, 221` | QA-03 |
| `npm run build` | Pass in 26 to 45 s. 29 fixed pages, first load 102 to 178 kB per page, demand map 380 kB, gatekeeper (`middleware`) 87.6 kB | - |
| Build without settings, as a preview has today | The build passes, then `/auth/login` and `/app/rides` answer with error 500 | OPS-04 |
| `npm run lint` | **Cannot run**, never set up. [Next.js 16](https://nextjs.org/docs/app/guides/upgrading/version-16) no longer has this command (**Reported**) | OPS-03 |
| `npm run smoke` | **"23 ok, 0 warn, 4 skip, 0 fail"** on a copy where nobody can use the marketplace (`scripts/smoke.ts:104-262`) | QA-04 |
| `npm audit` | 13 packages with known weaknesses: 2 critical, 6 high, 4 moderate, 1 low. All have a corrected version | OPS-13 |
| All migration files (numbered changes of the database) on an empty database | **Fail** at 007, 014 and 015 | OPS-02 |
| Accessibility, program axe-core 4.14.1, 13 pages, phone size | **12 of 13 pages** have serious or critical faults. The 13th, the job page, only shows "not found" | UX-29, FE-21 |
| Lighthouse (program of Google), live site, four public pages, three runs each | Speed 98 to 99 on a phone, 100 on a computer. Accessibility 89 to 93, best practices 96, search 100 | PERF-07 |
| Backup and restore of the copy | Into an **empty project** the official command left out four parts without a message. Our restore program brings them back: all control numbers equal in four states of the database ([12, chapter 9](12-INFRASTRUCTURE.md)) | OPS-06 |

**What it means.** Four daily tools are missing or broken: one test command, lint, a database that can be built from the repository, and an honest smoke test. Lint finds typical mistakes. A smoke test is a short check after a release. Today's only asks whether tables and addresses answer.

## 2. What has no test

The complete list, with the first test that will cover each part, is in [16-untested-list](appendix/16-untested-list.md). The largest gaps:

- **The conversation of the WhatsApp bot:** `whatsapp/handler.ts` (715 lines) and `whatsapp/replies.ts` (234). No test runs these two, nor `leg-lifecycle.ts`, `counter-offer.ts` and `jcc/config.ts`: 5 of 26 service files.
- **Posting** (`/api/empty-legs`, 192 lines) and **the gatekeeper of the protected pages** (`src/middleware.ts`, 62).
- **Dead addresses (FE-19).** The code uses five that do not exist, among them Sign Out and saving the car. The icon and preview pictures are missing too (chapter 6 of the list). Test L1 finds them all in one second.

## 3. The 17 test files

**Observation.** They are worth keeping. But they stop too early:

- 13 check calculations and texts: prices, tax, map squares, signatures, reading a message.
- 1 imitates the outside services of a voice note.
- 3 imitate the database (37 checks). They pass although the functions fail on the real structure.

What each file checks, and what it cannot see, is in the [same list](appendix/16-untested-list.md). The 21 checks in `pricing.test.ts` and `pricing.invariants.test.ts` test the price limit and go together with it (LEG-02). Tests for the official fares take their place (7.3).

## 4. Why everything is green and the product does not work

Five causes, each with its proof and the rule from now on:

1. **Tests use an imitation of the database.** It accepts every name and knows no access rules: `flight-match/service.test.ts:28-109`, `peer-handoff/service.test.ts:35-190`, `concierge/tenant-scope.test.ts:26-65`. The tests for handing a job over run 94 percent of that code, but the real database refuses the first step. Flight matching: 87 percent, 0 suggestions. **Rule:** every test that reads or writes data uses a local copy of the real database (QA-02).
2. **The description of the database in the code is written by hand** (`src/types/database.ts`). 14 database calls name a table, a column, a link or a function that does not exist. 25 more stop at access rules that call themselves. That is 38 of 219 table calls and 1 of 5 function calls ([07, chapter 5](07-BACKEND-AUDIT.md)). The type check notices none of them. **Rule:** the description is generated from the database. The pipeline stops when the two differ (BE-21).
3. **"No error" is taken as "it worked".** When a rule forbids a change, the database changes 0 rows and reports no error. 52 of all 102 writes in the code never look at the error, on the screens 23 of 39 (FE-03). **Rule:** every change reads the changed row back. No row means "it did not work".
4. **A name can lie.** The name in `flight-match/matcher.test.ts:100-109` says that a job is dropped. The check inside says that it is kept, with 0.6 points. **Rule:** the reviewer reads name and check together (QA-03).
5. **The tests stop before the user:** 0 of 43 pages. **Rule:** the first suite starts at the driver: see, accept, post, write (chapter 8).

## 5. The 20 situations of your brief

The scripts used the real server addresses, statements and access rules. Where a rule of today stops a step, it was allowed in the copy, to test the next one (1, 2, 6, 7). Everything ran twice with the same result. "Not testable": the function does not exist. Severity: P0 blocks safe use, P1 is needed before the commercial launch, P2 has high value.

| Situation: start and steps | Should happen | Happens today | Severity, finding | Repair, and test in future |
|---|---|---|---|---|
| **1. Two drivers accept at the same moment.** One open job, two approved drivers, 25 rounds | One gets the job, the other reads "already taken" at once | **Tested.** Right in 0 of 25. Nobody had the job, and the page showed nothing to either. With the most obvious repair the database has one winner, but both pages stay unchanged until a reload | P0 BE-01 | One database function gives the job away once and answers "won" or the reason ([07, chapter 8.4](07-BACKEND-AUDIT.md)). Tested: right in 25 of 25. A1 to A5 |
| **2. Internet lost right after accepting.** (a) Answer lost, second tap. (b) "Publish" while offline. (c) Stored, answer lost, entered again | The phone says "saved" or "not saved". A second try makes no second record | **Tested.** (a) One job, one notice, but the driver is told nothing. (b) "Publishing..." for ever, no message, form empty after a reload. (c) Two equal listings. When one code file is lost, "Try Again" helped in 0 of 11 cases, a full reload in 11 | P1 FE-04, BE-15, FE-07 | Message, free button, form kept, the same request number counts once. A3, B7, P5 |
| **3. Flight two hours late.** Job from Larnaca Airport at 10:45, landing 10:00, then 12:00, imitated airline feed | Both sides read the new time and confirm it | **Partly tested.** The flight record says 12:00, the job stays at 10:45, nobody is told. The matching asks for a column that does not exist (`flight-match/service.ts:202`). "Track flight" shows invented times, also for the year 2020 (`api/flights/check/route.ts:74-84`). Production reads no flights: no key, no timer | P1 BE-14, P2 BE-24 | "Track flight" goes now, the airport module comes later ([07, chapter 10](07-BACKEND-AUDIT.md)). New test: a delay of 20 minutes or more is told within 20 minutes |
| **4. Cancelled five minutes before pick-up,** (a) by the job giver, (b) by the driver | A warning, a question for the reason. Who, when and why are stored. The other side is told at once, also outside the app | **Tested.** Accepted both times. Time, person and reason are not stored. (a) The driver gets a notice in the app. (b) The notice goes to the driver who cancelled, none to the job giver. After acceptance the page has no cancel button (`ride/[id]/page.tsx:46-53, 314-333`) | P1 QA-18 | One cancel function for both sides. The job can go back to the list. A7 |
| **5. Licence expires during a paid plan.** Approved driver, paid plan, last day of the licence. Database searched for end dates, effect of a plan tested | Warnings 30, 14 and 3 days before. No new jobs after the last day. Later agreed jobs are marked. You decide whether the pass pauses | **Not testable.** No end date of a licence, an insurance or a car is stored. Related fault, tested: a paid plan switches the verified badge on, its end takes it away (`subscription/webhook/route.ts:50-52, 99`) | P0 LEG-05, P1 SEC-25 | Papers with end dates, checked daily. Badge only from the licence check. New test: an expired paper takes the listings offline the same day |
| **6. Overlapping jobs.** Paphos to Larnaca 09:00 and Limassol to Nicosia 09:30, the same driver takes both | "Overlaps with your job at 09:00", and a refusal. With too little driving time between two jobs: a warning and a deliberate yes | **Tested.** Both taken. No warning, no check anywhere | P2 QA-16 | In the new model the database refuses it ([07, chapter 8.8](07-BACKEND-AUDIT.md)). New test with the same two jobs |
| **7. A listing expires while somebody looks at it.** The departure has passed, the page is still open, the driver accepts | "Already departed". It leaves the list by itself | **Tested.** Accepted without a word. Nothing ever expires: the three live listings departed on 18 April, 9 May and 22 May 2026 and are still open | P1 BE-09 | The accept function checks the time, a timer closes old listings every minute. A5, A9 |
| **8. A fleet removes a driver with agreed jobs.** Code and database searched for a link between company and driver. Nearest test: a hotel removes a staff member | The operator first gives these jobs to somebody else. All are told. Access ends at once | **Not testable.** "My Fleet" lists one driver's own cars, no table links a company and its drivers. In the hotel test the booking stayed with the removed person, nobody was told | P1 UX-58 (hotels). Fleets: before the first one joins | Hotel area offline now. Fleets come later, with this test: two agreed jobs, driver removed |
| **9. A notice does not arrive.** Storing it was made to fail, then the job giver confirmed | The job is confirmed anyway. The notice is repeated, an urgent one on a second channel after 3 or 5 minutes | **Tested.** The confirmation itself fails, and the page says nothing. There is no push, e-mail or SMS. 6 of 14 kinds of notices are never created | P1 BE-13 | A waiting list for notices, written together with the change, and a sender that repeats ([07, chapter 11.5](07-BACKEND-AUDIT.md)). A8, 7.11 |
| **10. Renewal payment fails.** Approved driver with a paid plan. Signed test events, an unknown price, the database switched off | A refused card gives a clear reason and a new link; from day 8 no new job until it is paid. What cannot be stored is answered with an error, so that it is sent again | **Tested.** Events are answered "received" and nothing changes: the plan goes on after its end, nobody is told. An unknown price means "free". With the database off the event is lost. Right: a wrong signature is refused | P1 BE-20, SEC-25 | The new pass never renews by itself. Each event is stored once. Payment never touches the badge. 7.10 |
| **11. Phone number changes.** A driver who is linked with the bot gets a new number | A code confirms the new number, the old one is cut off, one number belongs to one account | **Tested, details private.** Not as expected. The settings have no field for the number, not all parts of the product follow | P1 QA-25 | Private test. It must pass before the bot is switched on |
| **12. An active driver is suspended.** One open listing, one agreed job. The office withdraws the approval (further steps private) | No posting, no accepting. Open listings disappear. The driver reads reason and end date and can object. Each agreed job is decided, all are told | **Partly tested, details private.** A suspension does not exist. A licence can only be waiting, approved or rejected | P0 BE-05, P1 SEC-38 | One question, "may this driver work now?", at every step. Then a suspension with reason, end date and notice |
| **13. A trip around midnight.** Listings on 16 June at 00:30, 02:59, 03:00, 09:00 and on 17 June at 01:00. List filtered by 16 June | The four of 16 June | **Tested.** It shows 03:00, 09:00 and 01:00 of the next day, because the day is cut in UTC (`rides/page.tsx:63-72`) | P1 DB-14 | Days in Cyprus time. B4 |
| **14. A booking in the night of the clock change.** Times typed into the form and sent to the bot, in these nights and the evening before | The stored time is the time on the driver's clock. If a time does not exist or exists twice, the app asks | **Tested.** Bot: one hour wrong for "tomorrow 01:00" to "02:30", and for "18:30" written the evening before. Form on a phone with Cyprus time: right, but it never asks. See chapter 6 | P1 DB-14 | One function for every time. T1, B8 |
| **15. The same listing twice.** (a) Three equal requests at once, a fourth a second later. (b) Ten double taps. (c) Three taps kept by a slow phone. (d) "ΝΑΙ" (yes) twice to the bot, ten rounds | One listing each time | **Tested.** (a) 3 stored, then 4. (b) Right, 10 of 10. (c) 3 stored. (d) 2 stored in 10 of 10. No text confirms the posting, which invites a second try | P1 BE-15, P2 BE-30 | A request number that counts once, and the question "A second car for the same trip?". P5 |
| **16. Account deleted with agreed jobs:** (a) job giver, (b) driver, (c) a driver who once handed a job over | Closing is refused while a job is open or agreed. Afterwards a record without personal data stays | **Tested.** (a) The job is gone for the other driver too. (b) It stays "confirmed" without a driver. (c) Refused with a database error. No notice in any case. The app offers deletion only by e-mail | P1 LEG-13 | One deletion function. D2 |
| **17. Map service down.** Map pictures and data cannot be reached. Open the map, then post a listing | The map says that it cannot load. Posting works without it | **Tested.** The page says "No drop activity in this area in the last 30 days", although 9 requests had failed. Posting works, it needs no map service | P2 BE-26, P1 BE-16 | The map page goes. A fixed list of about 60 places needs no service |
| **18. Flight cancelled.** As in 3, the imitated feed reports the flight as cancelled | Both sides are told. The job is marked "flight cancelled, please decide" | **Partly tested.** The record says "cancelled", the job stays open, nobody is told. The app would not even learn of it: it asks only for planned and active flights of one UTC date. From a stand-in feed one of four flights of a night came. The real feed **needs access** (a key) | P1 BE-14, P2 BE-24 | The airport module asks for all states and both dates of the night |
| **19. Agreed price changed.** Confirmed job, 55 euros, one side wants another price | A change is a proposal and counts after the yes of the other side. Old and new value, person and time are stored | **Tested, details private.** After the agreement there is no step for proposing a change. The file for price offers (`counter-offer.ts`) is used by no page | P0 SEC-06 | Amounts, time and places are fixed at the agreement, a change needs both sides. Private test |
| **20. Another driver must take over.** Confirmed job, approved colleague. Offer, accept. Then a late yes, and a withdrawal at the same moment, 25 rounds | The job giver agrees first, then the colleague accepts within 30 minutes. The first driver is released, all are told | **Tested.** Every offer is refused ("The recipient is not a verified driver"), and so is accepting one placed by hand. An offer was accepted two hours late. When one withdraws while the other accepts, both read "ok" (25 of 25). The job giver is never told | P2 BE-29 | Hide the button now. Later one function with the yes of the job giver, a deadline and notices. New test |

## 6. Clock change and midnight, with the real dates

### 6.1 The two nights

- **Sunday 28 March 2027:** after 02:59 comes 04:00. The times 03:00 to 03:59 **do not exist**. The day has 23 hours.
- **Sunday 31 October 2027:** after 03:59 comes 03:00 again. These times **exist twice**. The day has 25 hours.

Both changes happen at 01:00 UTC (time zone data 2026e). **Assumption:** the European rule for summer time stays. If it ends, only this data has to be updated.

### 6.2 What is stored in these nights

| Where | Written or typed | Stored |
|---|---|---|
| Bot (`whatsapp/handler.ts:667-700`), the day before | "tomorrow 01:00", "01:30", "02:00", "02:30" | March: **one hour early**, 00:00 to 01:30. October: **one hour late**, 02:00 to 03:30 |
| Bot, the day before | "tomorrow 03:30" | March: 02:30. October: the second 03:30. Both without a question |
| Bot, at 20:00 the evening before | "18:30" without a day | **19:30** in March, **17:30** in October |
| Form (`app/post/page.tsx:153`), phone on Cyprus time | 03:30 | March: 04:30. October: the first 03:30. Both without a question |
| Form, phone on another time zone | 20 June 2027, 09:00 | Athens: right. London: **11:00**. UTC: **12:00**. Dubai: **08:00** |

Stored right: "tomorrow 00:30", "04:30", "18:30", "23:45" at the bot, 01:30 and 04:30 in the form.

The bot makes two mistakes. With "tomorrow" it reads the time difference for a moment two to three hours too late. Without a day, when the hour has already passed, it adds exactly 24 hours. On these days tomorrow is 23 or 25 hours away, so normal evening jobs are hit too. The form uses the time zone of the phone. A phone set to another country publishes a wrong pick-up time, and the driver does not notice.

### 6.3 Around midnight

**Right at the bot:** "00:15" written at 23:50. "Tomorrow 09:00" written at 00:10, or on 31 December at 23:30.

**Wrong:**

- Bot, "today 00:15" written at 23:50: stored 1,415 minutes in the past, without a question.
- Pages made on the server show UTC (FE-13).
- Tax quarter: 100 euros received on 1 January 2027 at 00:30 count for the old year.
- Test with an invented tariff from 1 January 2027: a departure at 00:30 still gets the old one, at 02:30 the new one.

**Night tariff:** right to the minute for the hours in the code, also in the two nights. But these hours are out of date: night starts at 20:30, not at 23:00 (MKT-02, **Reported**, [10, chapter 3](10-COMPLIANCE.md)). The whole trip gets the tariff of its first minute.

### 6.4 The correction: one function for every time

1. Store the exact moment in UTC, as today.
2. Convert between the clock on the wall and this moment in **one** function, on the server, always with `Europe/Nicosia`.
3. "Tomorrow" is the next calendar day, never 24 more hours.
4. A day goes from 00:00 to 24:00 Cyprus time, for filters, tariffs and quarters.
5. When a time does not exist or exists twice, ask.
6. In the code, name the time zone wherever a time is shown. Hosting servers work in UTC.

The function is in [16-cyprus-time.ts](appendix/16-cyprus-time.ts), its tests in [16-cyprus-time.test.ts](appendix/16-cyprus-time.test.ts). 25 of 25 passed on computers set to Cyprus, London, UTC and Dubai. One of them goes through every hour of 2027 and back. The queries for the database, with eight test times, are in [08, chapter 8](08-DATABASE-AUDIT.md).

## 7. Testing strategy

### 7.1 The 13 kinds of tests

| Kind | The question it answers | Tool | When |
|---|---|---|---|
| Unit | Is the calculation right? | Test runner built into Node | Every change, seconds |
| Integration | Does the server store the right thing and refuse the wrong one? | Same runner, local copy of the database | Every change, 2 to 4 minutes |
| End-to-end | Can a driver do it in a browser? | Playwright 1.66.1, taps in a real browser | Every change, 3 to 6 minutes |
| Mobile usability | Can a driver do it without help? | At least 5 drivers, a phone, a stopwatch | Before the app opens for all |
| Browser compatibility | Does it work on their phones? | Playwright with the engines of Chrome (Chromium) and Safari (WebKit), real phones | Every change, phones before a release |
| Accessibility | Can everybody read and use it? | axe-core 4.14.1 in Playwright, a check by hand | Every change |
| Database consistency | Are there impossible rows? | 12 questions in SQL that only read | Every night |
| Functional permission | May this person do this? | Tests inside the database (tool pgTAP), permission table | Every change |
| Notification | Does the right person get exactly one notice? | Integration tests with a test receiver | Every change |
| Subscription | Does the pass follow the payment? | Signed events, test mode of the provider | Before the first card payment |
| Regression | Does an old fault come back? | All of the above and one rule (7.11) | Every change |
| Recovery | Can we come back after a loss? | Practice runs | Every quarter |
| Controlled performance | Is it still quick with many rows? | Script, at most 50 parallel requests | Before larger releases |

All tools are free. A good size after three months: about 200 unit checks, 60 integration, 40 database and 25 end-to-end tests.

### 7.2 The base that is missing today

Part of the 40 to 70 hours of QA-01:

- **Local copy of the database.** `supabase init` creates the settings (`supabase/config.jsonc` in version 3.8.0). The proven starting file (OPS-02) builds the database, `supabase start` runs it on the developer's computer.
- **`scripts/local-env.mjs`, `scripts/seed-test-data.mjs`:** the settings of the local copy, the invented people of chapter 12 and a few listings.
- **`tsconfig.tests.json`:** type check for the test files, four lines, tried.
- **`playwright.config.ts` and `e2e/`:** phone size 360 x 740, Greek and English, Cyprus time zone, Chromium and WebKit.

The commands in `package.json`:

```json
{
  "scripts": {
    "lint": "eslint src scripts",
    "test": "node --import tsx --test \"src/**/*.test.ts\"",
    "test:db": "supabase test db",
    "test:e2e": "playwright test",
    "check": "tsc --noEmit && tsc --noEmit -p tsconfig.tests.json && npm run lint && npm test && npm run test:db && npm run test:e2e"
  }
}
```

The `test` line was run and needs no new package. The other lines need the parts above and the packages named in the [set-up steps, part 6](appendix/12-SETUP-STEPS.md). Lint also needs its rules (OPS-03).

### 7.3 Unit tests

Correct the 6 type errors and the misleading name. Then add:

- **Time:** the 25 tests of chapter 6.
- **Places:** each of about 60 places is found in Greek, English and Russian and in common spellings ("Limasol", "Λεμεσό", "LCA"). An unknown word leads to a question, never to a guess (BE-16).
- **Official fares:** the right amount for every pair, by day and from 20:30. The airport is its own place, and the tariff of the day of the trip counts (MKT-02).
- **Base area:** a Paphos taxi may take Larnaca Airport to Paphos, not Larnaca Airport to Limassol. Strict rule until the lawyer has answered question L1 ([10, chapter 2](10-COMPLIANCE.md)).
- **Overlap:** two jobs overlap or not, with the way between them (QA-16).
- **Real messages:** one shared set of 120 from at least 10 people, with their consent, without names, numbers and plates. 60 stay locked away for the last check: at least 54 are understood or answered with one clear question, none is stored wrongly (BE-30).

### 7.4 Integration tests: server and database together

Each server address gets at least four tests: the normal case, not signed in, wrong data, sent twice. Posting also gets the 19 wrong entries of [07-endpoints](appendix/07-endpoints.md). The local database is real. Only outside services (payment, messages, flights) are replaced by a stand-in with stored answers. Every test looks at the rows afterwards, not only at the answer.

### 7.5 End-to-end tests

Only complete journeys belong here:

1. Register, confirm the e-mail, send the licence, get approved, see the list.
2. Post an empty car, find it under "My trips", edit it, withdraw it.
3. Find a job, accept it, write to each other, start, finish. Once with "first colleague at once", once with "I confirm".
4. Cancel a confirmed job. The other side is told, the job is back on the list.
5. The administrator approves, rejects and suspends.

An example with two phones: [16-two-phones.test.ts](appendix/16-two-phones.test.ts), tried only against a stand-in page.

### 7.6 Mobile usability with real drivers

At least 5 drivers in their own parked car, phone in its holder, in daylight. **Never while driving.** At least two are older than 55, two have a cheap Android phone, one has an iPhone. Pictures or sound only with written consent.

Method and tasks: [05, chapter 12](05-UI-UX-AUDIT.md), with a [sheet to print](appendix/05-DRIVER-TEST.md). For example: publish the first empty car in under 45 seconds. **Pass mark:** 4 of 5 drivers finish each task without help.

### 7.7 Browsers

**Safari was not tested**, only Chromium was available. Almost every browser on an iPhone uses its engine (**Reported**), so one real iPhone is a must. Playwright's WebKit is close to Safari, but does not replace it. Phones: chapter 10.

### 7.8 Accessibility

axe-core found (standard WCAG 2.2, level AA): 57 texts with too little contrast on 12 pages, most on Settings (14) and Profile (8). Without a name: 3 links (posting, profile, settings), 3 fields (list of jobs) and 1 button (posting). 1 link differs only by colour (registration).

**Rule:** no serious and no critical fault on a page that drivers use (test B10). By hand before each release: text size 200 percent, and the list in sunlight. Also a screen reader on one iPhone and one Android phone, for "find and accept" and "post". Law: [10, chapter 11](10-COMPLIANCE.md). Design: [05, chapter 9.4](05-UI-UX-AUDIT.md).

### 7.9 Database consistency

Twelve questions must all answer 0. They only read, every night on production and after every test run. A number above 0 is an alarm ([12, chapter 8](12-INFRASTRUCTURE.md)).

- **Jobs:** C01 agreed job without a driver. C02 driver and job giver are the same person. C03 still open 15 minutes after departure. C04 cancelled without a time. C05 the same open listing twice. C06 one driver with two agreed jobs within 60 minutes.
- **Price limit:** C07 price above the limit. C08 open listing without a limit. Both go together with the limit (LEG-02).
- **The rest:** C09 account without a profile. C10 agreed job without a conversation. C11 open hand-over offer after its deadline. C12 badge and licence decision differ.

In the local copy eleven answered 0, C08 found the three sample listings. Queries: [16-consistency-checks.sql](appendix/16-consistency-checks.sql).

### 7.10 Payment tests

Today no payment key is set, so nobody can pay. The tests follow the recommended pass: 9.99 euros including VAT for 30 days, starts with a job after two free jobs, never renews by itself ([13](13-MONETIZATION.md)).

- **Jobs one and two, then job three:** the first two start no pass. The third asks for one.
- **First payment, later a second pass:** active within one minute, one receipt and one notice each time.
- **Card refused:** a clear reason and a new link. The pass runs on for seven days, from day 8 no new job until it is paid ([13, chapter 4.3](13-MONETIZATION.md)). Looking, posting and giving jobs go on.
- **First job of a pass cancelled, no other in the 30 days:** the pass is given back, with a line in the history.
- **The same event twice, or events in the wrong order:** counted once. The newest state wins.
- **Database not available:** the answer is an error, so that the provider repeats. Later stored once.
- **Unknown price:** alarm. No change of the pass.
- **Wrong signature:** refused (works today).
- **Any of the above:** the sign "papers checked" does not change (SEC-25).
- **Page, payment link and invoice:** the same price, for each payment way. Also before the Cypriot card gateway (JCC) is ever switched on (BE-19).

If automatic renewal ever comes: a notice, some days of grace, then the free state.

### 7.11 Notices, the regression rule and your rules for phase 2

**Notices.** All events and channels are in [07, chapter 11.2](07-BACKEND-AUDIT.md). The first tests:

- Job accepted, agreed, declined, run out of time or cancelled, or a new pick-up time proposed: **exactly one** notice for the other side. None for the person who acted. Chat messages: one notice per chat until it is opened.
- Accepted, agreed, cancelled and a reported problem are urgent: second channel after 3 or 5 minutes.
- Reminder 24 hours and 2 hours before, licence decided, paper ends in 30, 14 or 3 days: one notice for the driver only.
- A notice that cannot be stored does not stop the job (A8). One without a receipt goes out again. A kind that is switched off stays silent. Cancellations cannot be switched off.

**Regression rule.** Every repaired fault gets a test **before** the repair. The test must fail first, then pass.

**Your rules for phase 2.** Lint, type check and tests run with one command (7.2), later with the build in the pipeline. Phone layouts: B3 and chapter 10. Existing journeys: the suite and 7.5. Test copy first, documentation, way back, change log: chapter 11. A test that was not run is called "not run", never "should pass". All rules with their proof: [implementation plan, chapter 4](IMPLEMENTATION-PLAN.md).

### 7.12 Permission tests

Each table and each function gets a line: role, own or foreign row, read, create, change, delete, expected answer. This permission table exists. It is delivered privately, because it describes access in detail (test X1). In the pipeline it runs with `supabase test db`. An example: [16-accept.test.sql](appendix/16-accept.test.sql), tried only without pgTAP.

### 7.13 Recovery tests

| Practice run | How | Pass condition | How often |
|---|---|---|---|
| Restore the database | Newest backup into an empty project ([12, chapter 9](12-INFRASTRUCTURE.md)) | The restore program reports all control numbers as equal. A test driver signs in and uploads a photo | Before known drivers join, then every quarter |
| Back to the last version | Publish and go back on the test copy | The old version is live within 5 minutes, no data lost | The same |
| Database not reachable | A dead address on the test copy | Clear message, alarm within 10 minutes | Every quarter |
| The connection drops at any saving step | The browser test switches the network off | Message, form kept, no second record | Every change (B7) |
| An outside service is down | A stand-in that hangs or fails | Posting and accepting still work | Before a service is switched on |
| Rehearsal of the [incident plan](appendix/09-INCIDENT-PLAN.md) | Two hours, with an invented data leak | Everybody finds the numbers and the switches. The report is written in time | Before the app opens for all members, then every six months |
| A timer runs twice, or not at all | Start it twice, then stop it | The second run changes nothing. The alarm "timer is late" arrives | When the timer is built |

### 7.14 Performance on the test copy

Never on production, at most 50 requests at once, only invented data. First read the load test rules of the hosting and database companies. Data: 500 drivers, 5,000 listings, 50,000 notices, more than the expected use in [12, chapter 14](12-INFRASTRUCTURE.md). Open the list, accept a job, send a message, 20 rounds each. The slowest 5 percent count (limits: chapter 9). Database measurements with up to 50,000 drivers are in [11](11-PERFORMANCE.md).

## 8. The first test suite: 31 tests, and seven more

### 8.1 Which step needs which tests

1. **Phone trial, from 3 February 2027 at the earliest:** no test. Nobody uses the app.
2. **Trial version with 5 to 10 drivers whom you know, only in the full order, from mid February:** the tests of the repaired path are green. The red ones are written down, and you have read the list.
3. **App for all members, end of April to mid June, in the small order about end of July:** all 31 and the seven of 8.3 pass on the test copy, started by hand. Each work package brings its own tests: B4, B8, B10 and T1 come with the new screens. **One exception:** D2 may stay red until the commercial launch (LEG-13). Until then the developer closes an account by hand on your word, after its agreed jobs are finished. There is no screen for it yet ([09, chapter 7.2](09-SECURITY-PRIVACY.md)).
4. **Commercial launch, after one full summer:** all tests, now with D2, run by themselves on every change. After each release one short journey runs too.

**The number to ask for:** how many of the 31 are green? Today 3, with the prepared repair 19. Of the twelve red ones B5, P8, O1 and O2 close with other work of January (BE-06, LEG-02, OPS-10, QA-03). So the written list for the trial version should hold eight: A7, A9, P5, P7, D2, B4, B7 and B8 (**Calculation** from [17](17-DEVELOPMENT-ROADMAP.md)).

- **Two scripts.** Both numbers come from a short private script that checks the main part of each sentence in 8.2. The published [16-first-suite.mjs](appendix/16-first-suite.mjs) checks all of it, without the three tests of the licence check. Do not compare the results. With the repair two tests are green only in the short form: A8 (no list of waiting notices yet) and B6 (no edit button yet).
- **What the repair taught us.** Let 40 drivers accept at once too. A second tap on the old button must never change an agreed job (UX-03). After every change of an access rule the whole path runs in a browser. The permission test alone does not notice a blocked page (FIX-07). Database and app go live together (FIX-04).

### 8.2 The 31 tests with their exact pass conditions

A: accepting and finishing. P: posting. D: people. B: in a browser at 360 x 740. O: operation.

| Test | Passes only if | Finding |
|---|---|---|
| **A1** An approved driver accepts an open job | The answer is "won". The row says accepted, with this driver | BE-01 |
| **A2** Two drivers accept at the same moment | In 25 of 25 rounds exactly one answer is "won", the other is "already taken", and the row belongs to the winner | BE-01 |
| **A3** The same driver taps twice | Both answers are "won". One acceptance, one notice for the job giver, one conversation | BE-01 |
| **A4** A driver comes too late | The answer is "already taken". The row is unchanged | BE-01 |
| **A5** The departure has passed | The answer is "departure passed". The row is unchanged | BE-09 |
| **A6** The job giver confirms | The row says confirmed. Exactly one notice for the driver | BE-13 |
| **A7** Either side cancels a confirmed job | Time, person and reason are stored. Exactly one notice for the **other** person, none for the one who cancelled | QA-18 |
| **A8** A fault while storing a notice | The confirmation succeeds anyway. The notice waits in the list | BE-13 |
| **A9** The expiry timer runs | Past listings become "expired", future ones stay open. A second run changes 0 rows | BE-09 |
| **P1** Not signed in | Answer 401. The number of listings is unchanged | BE-15 |
| **P4** Approved driver, valid listing | Answer 201. Exactly one new row, departure equal to the typed Cyprus time | BE-15 |
| **P5** The same request three times at once | One row. All three answers name the same listing | BE-15 |
| **P6** Departure in the past | Answer 422 that names the field. The number of listings is unchanged | BE-15 |
| **P7** Empty place names, and same start and destination | Answer 422 in both cases, nothing stored | BE-15 |
| **P8** 500 euros for Paphos to Larnaca Airport, typed in English and in Greek | Refused in both languages with the same message. **Changes, see below** | BE-16, LEG-02 |
| **D2** An account with a confirmed job is closed | Refused, with the list of the open jobs. After the job is finished the account can be closed. The other driver still sees the job, with "Former member", and gets no notice of a cancellation | LEG-13 |
| **D3** Two drivers of one job write to each other | Both messages are stored, both drivers read both. A third driver reads none | BE-03 |
| **B1** The list shows the open listings | Four open listings give four cards | BE-02 |
| **B2** A listing opens | Route, time and price are visible, with exactly one button "Accept" | BE-02 |
| **B3** No sideways scrolling on the five main pages | No page is wider than the screen at 360 pixels (today the list of jobs is 136 pixels too wide) | UX-32 |
| **B4** Date filter for 16 June | Exactly the listings of that Cyprus day: 00:30, 02:59, 09:00 | DB-14 |
| **B5** Sign out | The next protected page asks for the password | BE-06 |
| **B6** The author finds the own listing | It is in an own list, with edit and withdraw | UX-02 |
| **B7** Connection lost while posting | A message appears within 10 seconds, the button works again, the form keeps its content. After reconnecting, one press stores one listing | FE-04 |
| **B8** 09:00 typed on a phone set to London time | Stored as 09:00 Cyprus time | DB-14 |
| **B9** The administrator opens the applications | The waiting driver is listed | BE-08 |
| **O1** `GET /api/health` | Answer 200 with the state of the database and the published commit ([12, chapter 8](12-INFRASTRUCTURE.md)) | OPS-10 |
| **O2** Type check of all test files | 0 errors | QA-03 |
| **Three tests of the licence check** | (details private) | BE-05 |

**Two conditions change with decisions that are already taken:**

- **A6 and A8** are written for a job giver who confirms. In the prepared repair the first approved driver gets the job at once. There both tests apply to the acceptance: the row says confirmed, and the **job giver** gets exactly one notice.
- **P8** tests a price limit that will be removed (LEG-02). From then on the same trip, typed in Greek and in English, must lead to the same two places. And a job with the official fare can be saved in both.

### 8.3 Seven more before the app opens for all members

| Test | Passes only if | State |
|---|---|---|
| **M1** All migration files on an empty database | No error, and 0 differences to production | Fails at 007, 014 and 015 (OPS-02) |
| **G1** Description of the database in the code | The freshly generated file equals the stored one | Not possible yet, the file is written by hand (BE-21) |
| **R1** Registration with e-mail confirmation, as on production | The driver is told to look at the mail and confirms. The licence record with photos is stored | Fails: "Application Submitted", then a raw database error (UX-16) |
| **X1** Permission table | Every line gives the expected answer | The table exists. It is private |
| **T1** Time function | 25 of 25 cases in four time zones | Passes, but is not built into the product (DB-14) |
| **B10** Accessibility of the pages drivers use | 0 serious and 0 critical faults, on pages that show real content | Fails on 12 of 13 pages (UX-29, FE-21) |
| **L1** Every address used in the code exists | 0 dead addresses | Fails, five are dead (FE-19) |

## 9. Speed limits

The goals of your brief and today's values are in [11, chapter 2](11-PERFORMANCE.md). The public pages meet them, except accessibility (goal: above 95).

The pipeline should stop a change that breaks one of the first three limits ([11, chapter 14](11-PERFORMANCE.md)). Lighthouse figures vary, so three runs count.

| Limit | Value | Today |
|---|---|---|
| Code of a page that drivers use | 200 kB | 102 to 178 kB, demand map 380 kB |
| Everything on the first visit | 350 KB | 262 to 310 KB, feed 587, profile 602 |
| Lighthouse on a phone | speed 90. Accessibility 95, but only after UX-29, FE-21 and PERF-07 are repaired | see chapter 1 |
| First job on the screen, slow 4G, with 10 and with 1,000 jobs | 2 s | 4.5 to 11.2 s (PERF-03) |
| New state on the screen after a tap | 1 s | Does not change (UX-03) |
| Answer to "accept", slowest 5 percent | 1 s | Not measurable, accepting does not work |
| Agreed job on a locked phone | 60 s | Does not exist (BE-13) |

## 10. Phones and browsers

**Assumption.** Nobody knows yet which phones the drivers use. Ask in the first talks.

- **iPhone, three to five years old, with Safari.** Own engine. [Push](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/) works only after "Add to Home Screen", from iOS 16.4 (**Reported**).
- **Android phone under 200 euros, with Chrome.** Slow processor, little memory.
- **Samsung phone of the middle class,** with Chrome and with Samsung's own browser.
- **Any phone, page opened inside WhatsApp.** Links from driver groups may open there (**Assumption**). Then sign-in and push can behave differently.

Second: the newest iPhone and Android versions, a width of 360 pixels with text size 200 percent. Third: a laptop with Chrome, Edge and Safari for the office and companies.

Also on one iPhone and one Android phone: strong sunlight, phone in its holder at arm's length, weak signal (mountain road, underground parking). Battery saving (can delay notices), automatic time switched off, phone language Greek, English and Russian.

## 11. Release checks

The first go-live of the repair has its own steps in [20](20-LAUNCH-CHECKLIST.md), the switch to the new model in [08, chapter 15.3](08-DATABASE-AUDIT.md). For every other release:

**Before**

- [ ] All checks are green for exactly this version. Tests that were not run are named.
- [ ] A second person tried the change on the test copy, on a real phone.
- [ ] Database changes remove nothing that the old version needs ([12, chapter 5](12-INFRASTRUCTURE.md)).
- [ ] The backup is younger than 24 hours. The way back is written down and was tried.
- [ ] New settings are set on production. The check at the start names a missing one (OPS-16).
- [ ] Texts exist in all languages of the app and promise nothing that does not exist.
- [ ] The documentation is updated in the same change.
- [ ] No release on a Friday afternoon, on a Saturday in summer, or in the nights of 28 March and 31 October 2027.

**During**

- [ ] The release starts with the button in GitHub. Person and version are recorded. Until this button exists, every change of `main` is online after about a minute.
- [ ] `GET /api/health` answers with the new version.
- [ ] One person signs in with the test account and opens the list and one job.

**After**

- [ ] Look at errors and alarms after 15 minutes, one hour and one day.
- [ ] If accepting, posting or signing in fails: go back first, search later.
- [ ] One line in the change log: what changed, for whom.

## 12. Test data

1. **Production data never leaves production.** No real driver, licence, phone number or passenger on a developer's computer, in the test copy or in a screenshot.
2. **Invented people only.** Accounts end with `@example.test`. This ending is reserved for tests, no mail can arrive there (**Reported**).
3. **Phone numbers that cannot exist.** The test copy never sends a real SMS, WhatsApp message or e-mail. A stand-in catches them.
4. **Licence photos** are drawn pictures with the word SPECIMEN.
5. **Payments** only in the test mode of the provider, with its published test cards.
6. **The test copy** has a coloured bar "TEST" and its own password, is hidden from search engines, and is filled again every week.
7. **Production has at most two test accounts.** They are marked, no driver sees their listings, and no figure counts them (GRO-08).
8. **Results that show who may read what** are not published while the repository is public.

Accounts needed: a job giver, two approved drivers, an administrator, two hotels, a fleet with two drivers. Also four other drivers: without a licence record, waiting for the check, suspended, with an expired paper.

## 13. Findings and order of work

The order for all areas is in [17](17-DEVELOPMENT-ROADMAP.md). The dates below belong to the full order, in the small order the first three lines wait for gate 3. The test work:

- **January:** one command for all tests (2 to 4 hours).
- **Before the trial version:** the checks of the repair as lasting tests (8 to 14).
- **Until 4 March:** no release without checks (12 to 21).
- **Before the commercial launch:** all tests run by themselves (34 to 60).

**Do not add the hours below:** many findings are repaired by the same work.

To repair before the WhatsApp bot is switched on: DB-14, QA-25 and BE-30.

| Finding | Priority | Title | Hours | Test that proves the repair |
|---|---|---|---|---|
| QA-01 | P1 | Automated checks run 12 percent of the code; no page, no server address and no database rule has a test | 40 to 70 | All of chapter 8 |
| QA-02 | P1 | The tests that touch the database use an imitation of it that accepts everything | 12 to 20 | No test file imitates the database (7.4) |
| QA-04 | P1 | The smoke test after a deployment reports success on a copy where nobody can use the marketplace | 4 to 8 | The script fails on today's code |
| QA-12 | P1 | Vehicle details and preferences in Settings are never saved, and the driver is not told | 6 to 10 | New: saved values are there after a reload |
| QA-18 | P1 | Cancelling an agreed job leaves no trace, and the job giver is not told when the driver cancels | 10 to 16 | A7 |
| QA-25 | P1 | A changed phone number is not followed by all parts of the product | 10 to 16 | Private test |
| QA-03 | P2 | There is no test command, test files are not type-checked (6 errors), one test says the opposite of what it checks | 2 to 4 | O2 |
| QA-16 | P2 | One driver can take two jobs that overlap, without a warning | 4 to 8 | New: overlapping jobs |

**Findings that other documents took over,** with the old number. Titles, hours, evidence and solutions are in the [register](FINDINGS-REGISTER.md), the tests in chapters 5, 7.10 and 8 and in chapter 7 of the [list](appendix/16-untested-list.md).

- **P0:** BE-01 (QA-06), BE-05 (QA-20), SEC-06 (QA-27), LEG-05 (QA-19).
- **P1:** BE-06 (QA-11), BE-09 (QA-17), BE-13 (QA-21), BE-14 (QA-29), BE-15 (QA-07, QA-09), BE-16 (QA-10), BE-20 (QA-22), BE-21 (QA-05), DB-14 (QA-13, QA-14, QA-15, QA-36), FE-04 (QA-08), LEG-13 (QA-26), SEC-25 (QA-24), UX-58 (QA-33).
- **P2:** BE-19 (QA-23), BE-24 (QA-30), BE-26 (QA-35), BE-29 (QA-28), BE-30 (QA-31, QA-37), BE-32 (QA-32), BE-34 (QA-34).

## 14. What could not be tested, and what is missing for it

| Not tested | What is missing |
|---|---|
| The live site with a signed-in user | Nothing. This audit did not test on production |
| Safari, Firefox, Samsung Internet, real phones, sunlight, a car, real drivers | Devices, and the test of 7.6 |
| The exact database version of production | The copy runs PostgreSQL 16, production 17.6. The pipeline in [12](12-INFRASTRUCTURE.md) uses the version of production |
| Live updates between two phones (SEC-37), storing of photos | The test project (OPS-04). The local copy has neither service |
| The confirmation e-mail | Access to the mail settings (OPS-11) |
| Real card payments, WhatsApp messages, voice notes, flights | Keys and test accounts of the providers, also of JCC to check its signature. Production has no keys either |
| Push messages, SMS, e-mail notices | The function does not exist |
| Reaction to a tap (INP, your goal: under 200 ms) | Real users and a small measuring script (PERF-08) |
| The pipeline on GitHub | Your permission. Types, unit tests and build were tried by hand in the local copy, the database part never |

## 15. Files that belong to this document

All seven are in the appendix and linked above. None is part of the product yet. The time function, the twelve questions and the first suite ran in local copies, the two examples only in part (7.5, 7.12).

Outside sources, read in December 2026: Supabase on [testing](https://supabase.com/docs/guides/local-development/testing/overview) and on [database tests and lint](https://supabase.com/docs/guides/local-development/cli/testing-and-linting). The version numbers of Playwright and axe-core come from their package pages.
