# DROMOS: master audit report

*24 December 2026. Evidence basis: the complete code of the repository (commit 4684151), the structure of the live database (read only), working copies of the whole system with invented drivers, measurements of the live site https://dromos-ten.vercel.app/, and market, price and law facts from web searches. Nothing was changed in the app, on the live site or in the live data.*

## How to read this report

| You have | Read |
|---|---|
| 5 minutes | Part A |
| 30 minutes | Parts A, F, G and H, then IMPLEMENTATION-PLAN.md |
| You are the developer | Part C, IMPLEMENTATION-PLAN.md, then 07-BACKEND-AUDIT.md, 08-DATABASE-AUDIT.md and 09-SECURITY-PRIVACY.md |

Parts A to H follow your brief. Then come your eight recommendations, one by one, and the ten answers to your final objective. Each part names the document with the details. The complete list of files is in [README.md](README.md).

**Labels.** Every statement carries, or belongs to, one of these:

| Label | Meaning |
|---|---|
| **Verified** | Read in the code with file and line, seen in the live database structure, or tried in a working copy |
| **Reported** | From an outside source that we saw only as a search result. We could not open the page. Check it before you rely on it |
| **Observation** | Seen, but open to judgement |
| **Assumption** | Our own estimate, stated as such |
| **Calculation** | Worked out from numbers of the kinds above. The inputs are named |
| **Recommendation** | What we would do. You decide |
| **Future opportunity** | A good idea for later, not for now |
| **Needs access**, **needs legal advice** | Could not be settled here. Each document ends with a list of these |

**Words.** *Way home:* the trip back to the base area of the own taxi, often empty. *Filled return:* a finished job on such a trip. *Airport driver:* base in Paphos or Limassol, four or more trips to Larnaca Airport in 14 days. *Checked driver:* a person has seen the papers. *Active driver:* posted or took something in the last 30 days. *Gate:* a date on which numbers decide whether you go on. *L1 to L18:* questions to the lawyer (10-COMPLIANCE.md, chapter 22). L1 (b) is the way home from a hotel in another district.

### What was done, and what was not

**Who did this.** An AI assistant wrote this audit. Independent AI reviewers repeated the tests, tried to refute every finding and corrected what was wrong. No lawyer, accountant, driver or human developer has checked it yet. Let one of them look before you sign a contract, pay a larger sum or change access rules.

| Area | What we did | What we could not do |
|---|---|---|
| Code | Read all pages, server addresses and database files. Built the app, ran its 17 test files (170 checks passed) | |
| Live database | Read structure, rules and counts, no personal data. Compared it with a rebuilt copy: 406 of 406 objects and 98 of 98 access rules are the same | Change anything, by your order |
| Behaviour | Ran the complete app in private copies. Walked the way of drivers, givers and administrators, two and forty drivers at the same moment, deletions, bad signal | Real e-mail, real photo storage, live updates, payments, WhatsApp, flights: no keys and no test project |
| Speed | 24 measurements of the live public pages, more in a copy | Pages behind the login on the live site. Feeling of real users: there are no visitors yet |
| Security | Code and rules read, permissions tried with invented accounts in private copies | Attacks on the live system. That was not allowed, and it was not done |
| Market, prices, law | Several hundred searched facts, each with a link | Opening the pages, talking to drivers or companies. **No interview was held** |
| Design | 14 screens drawn, in three languages, by day and night, and measured ([05](05-UI-UX-AUDIT.md)) | Test with drivers |
| Repair | The core path was repaired in a copy. A second AI reviewer built it again and found one serious fault between two parts. A third tried to misuse it. What they found is corrected, and the final files were tested as one set: 51 of 51 steps in a browser | Installation. You decide about it after this audit |

## Part A. Executive summary

**The idea is good, and it is small.** One filled way home from Larnaca Airport leaves a driver about 73 euros more to Paphos and 38 to Limassol, after 20 and 10 euros for the colleague who passed the job on (calculated). **The product cannot do this today.** No driver can be approved, see a job or take one.

**The way out is not a bigger app.** It is a written answer from a lawyer, five companies that sign, and thirty days of matching by phone. A repair of the core is already written and tested, but the phone trial does not need it. The large bill comes only after the trial, and only if jobs were really filled.

**As a business it stays small.** At 9.99 euros for 30 days our expected path brings 16,300 euros until the end of 2029, and 134,900 are still missing then with a hired developer. Even if everything works at once, it is one modest pay (18-FINANCIAL-PROJECTIONS.md). So spend in steps. The phone trial costs about 8,600 euros with VAT (5,000 to 14,100) and 165 to 230 hours until 4 March. About 60 of these hours are the daily list and the calls, which a person from outside your agency does. The rest is your own time. The trial answers the question that decides: are jobs really given and taken? If the lawyer says no at the end of January, about 7,900 euros are already spent. The person who keeps the list is not in this sum (0 to 660 euros a month).

### What Dromos currently is

A website for the phone. Almost everything was built in April 2026. It has 43 pages and 121 functions: 4 work fully, 20 work with known gaps, 11 are half finished, 8 are switched off, 35 are broken, 39 do not exist and 4 could not be tested. The live database holds one account, no approved driver and three old test listings.

Two products live in one house: the board for empty returns, and leftovers of a ride-sharing app, a hotel portal, a company account and a social wall. The leftovers confuse drivers and cost work.

### What is working well

- **The concept.** Licensed professionals only, no commission, no money through Dromos. We found no exchange of this kind in Cyprus (reported, web search).
- **The technical base.** One app, one database, a modern framework, careful data types. No rewrite is needed, and no native app: a web app that drivers install on the phone is enough until about 250 active drivers (06-FRONTEND-AUDIT.md, chapter 11).
- **Speed.** 98 to 100 of 100 points on the live site. The main content appears after 0.9 seconds.
- **Single parts.** Sign-in, publishing a listing, the licence form, posts and follows, the calculations with their tests.
- **Your own plan.** It says that no new functions should be built before drivers use the product. That was right.

### What is missing

1. **The middle.** After one driver has published a listing, no colleague can see it, take it, talk about it or finish it.
2. **Trust.** Approval fails, papers have no end date, nobody can be suspended, and a paid plan switches the "verified" badge on.
3. **Law.** No written answer whether a taxi may take a paid passenger home from another district. No privacy notice, no terms, no named operator.
4. **A safety net.** No backup, no test before a release, no alarm. The live database was asleep on the day of the audit.
5. **Jobs.** No company that gives jobs was shown to us.

### What could prevent growth

| Risk | Why |
|---|---|
| The law says no | Then the main trip falls away, and a smaller plan B remains |
| Too few jobs at the right hour | With ten free cars and ten jobs a day at Larnaca Airport only about three meet. Forty percent of the jobs find a car only with about 15 cars. And the targets of the plan need about twice as many jobs as our own market study expects (14-GROWTH-STRATEGY.md, chapter 3.3) |
| Free group chats | Free and loud, and probably every driver is already in one (assumption, no public source). Today they beat Dromos on every point that matters |
| A small market | 1,893 taxi licences in Cyprus (reported). Our three paths end with 90 to 450 active drivers at the end of 2029, and about four of ten pay in an average month |
| The calendar | February has less than a third of the August traffic. We expect a driver for only 7 or 8 of about 90 jobs in the first 30 days. The answer on 2 February can also be "not yet, count again in April" (14-GROWTH-STRATEGY.md) |
| The drivers in Larnaca | In January 2026 they stopped work for four hours, because they want app bookings at their airport only for Larnaca taxis (reported). Our first direction gives them nothing. Talk to three of them and to their federation before the first job (02-BUSINESS-MODEL.md, chapter 7) |
| Too many functions | Each page that does not work costs trust. 24 of 43 pages are broken |

### Is it ready?

| Question | Answer | What has to happen first |
|---|---|---|
| **Ready for real drivers?** | **No** | By phone: from 3 February 2027, with the lawyer's written yes. In the repaired app: 5 to 10 drivers whom you know, mid February at the earliest, and only when you order it before 4 March. For all members: about end of July when you order only the small part now, as we advise (below). End of April to mid June when you order everything now (IMPLEMENTATION-PLAN.md, chapter 6) |
| **Ready for paid subscriptions?** | **No** | A driver pays after two free jobs, not before. First test by hand in June 2027 with 30 drivers, 18 must pay. For everybody: 1 October 2027 at the earliest, 1 April 2028 on the expected path |

### The biggest commercial opportunity

**The empty way home from Larnaca Airport.** About 130 taxis a day bring customers there from Paphos and Limassol (estimate from official passenger numbers), and most have to drive home. We assume that in the season taxi offices and transfer companies have more arrivals than cars, and that most agencies have no own cars. Nobody has counted it yet. Whoever connects the two reliably, with checked papers and without commission, has something that no group chat offers. Your travel agency can give the first jobs, if the lawyer agrees and if its contracts allow it.

### The five most important actions now

| No. | Action | Who | Cost |
|---|---|---|---|
| 1 | Make the repository private, switch off AI training at Vercel and check seven more settings (20-LAUNCH-CHECKLIST.md, list 0) | You, 1 to 2 hours | 0 |
| 2 | Send the first letter to the lawyer (text in 10-COMPLIANCE.md, chapter 22): way home, passing a job on, advertising ban, money, licence for the board (L1 to L5). Also matching by phone, jobs of your agency, paper for booked airport pick-ups | You | 1,000 to 2,500 euros plus VAT (our calculation: five hours at a reported 200 to 500 euros), 600 to 1,500 more if the three added questions take an hour each. The check of the draft texts costs extra, we found no price. Ask for one fixed price for everything |
| 3 | Put one honest page online, close the registration, hide what cannot work | Developer, 19 to 38 hours | 1,100 to 2,300 euros plus VAT |
| 4 | Save the database: paid plan, backup, one restore that worked, first package of access rules | Developer, 10 to 19 hours | 600 to 1,100 euros plus VAT, then about 42 euros a month |
| 5 | Sign five companies and count their real jobs. Let 20 drivers keep a diary for 14 days | You, 87 to 123 hours in January | About 800 euros for diaries and counting, about 600 for the two-page agreement of the lawyer |

**From today please do not press "Merge" on GitHub, unless a developer has tested the change.** A merge is online about one minute later, without a test. The four update proposals that waited there were closed on 25 December without a merge. That was right: one of them was a new main version of the framework. The updates themselves are still missing (OPS-13).

**Order only the small part now.** That is the first week of a developer and the update of the ready-made software parts, together 36 to 74 hours or 2,200 to 4,400 euros plus VAT. The phone trial does not need more. All costs until 4 March are then about 9,100 euros with VAT (8,600 without the update).

**Do not order the large version of the app before 4 March.** It costs 23,100 to 40,200 euros, with 19 percent VAT 27,500 to 47,800. After the small order the work that waited comes on top: about 21,000 euros with VAT, lawyer and company included (18-FINANCIAL-PROJECTIONS.md, chapter 5.5). On 4 March you have a first answer whether jobs are given and taken, not a proof: even if all our assumptions are right, bad luck alone misses the mark in one of four cases. The stronger answer comes on 3 April. Until then the app has cost about 12,900 euros more with one developer, 23,700 with two (with VAT).

## Part B. Product scorecard

**How the points are given.** Each area gets five questions. Each answer gives 0, 5, 10, 15 or 20 points:

| Points | Meaning |
|---|---|
| 0 | Missing, or broken for the person who needs it |
| 5 | A beginning: code, draft or text exists, nobody can use it |
| 10 | Works in part, or only in the normal case |
| 15 | Works. Known smaller gaps remain |
| 20 | Works, and a test proved it |

The points describe what works **today** for a real person on the live version. The prepared repair does not count, because it is not installed. An area without evidence gets no number. All 95 answers with their evidence stand in [appendix/SCORECARD.md](appendix/SCORECARD.md).

| Category | Score | What lifts it most | Task |
|---|---|---|---|
| Business model | **35** | A written yes from the lawyer and five signed companies | DR-003, DR-021 |
| Product-market fit | **NOT ASSESSED** | The phone trial in February. No driver has completed a job yet, so there is nothing to measure | DR-035 |
| User experience | **25** | One complete path from "I see a job" to "finished" | DR-023, DR-056 |
| Visual design | **40** | The proposed road-sign look: 48 px buttons, day and night | DR-049 |
| Mobile usability | **35** | Installable app with alerts | DR-060, DR-061 |
| Frontend quality | **45** | Teach the code the real table names, then one helper that shows failures | DR-046, DR-057 |
| Backend quality | **40** | Rules of a job inside the database | DR-023, DR-045 |
| Database architecture | **40** | One starting file, then the new listing model | DR-013, DR-045 |
| Security readiness | **30** | Install the tested access rules | DR-004, DR-023 |
| Privacy readiness | **15** | Lawyer's texts, accepted at registration | DR-028, DR-041 |
| Performance | **60** | Server in Dublin: one line | DR-007, DR-097 |
| Scalability | **40** | Lists of 30 jobs and timers | DR-054, DR-048 |
| Reliability | **10** | Paid plan, nightly backup, one alarm | DR-007, DR-008, DR-031 |
| Marketplace functionality | **10** | The new core of the app, in the full order first the prepared repair | DR-045 to DR-056, DR-023 |
| Driver verification | **15** | Papers of driver and car with end dates | DR-058, DR-059 |
| Administration | **15** | An office where you see, close and suspend | DR-026, DR-063 |
| Monetization readiness | **15** | Benefit first, then one price | DR-091, DR-092 |
| SEO | **30** | Own domain and an honest page in three languages | DR-011, DR-038, DR-015 |
| Analytics | **20** | Weekly figures, first on paper, then in the app | DR-020, DR-073 |
| Commercial launch readiness | **5** | The five lists of the launch checklist | DR-034, DR-070, DR-093 |

The 19 assessed areas have an average of 28. Do not steer by it: one zero in "accept a job" weighs more than all other points together. Speed is the best area because the public pages are small. That helps nobody while a driver cannot take a job.

## Part C. Findings register

247 findings, each with its evidence, priority, solution, effort, cost, dependencies and acceptance criteria. Findings that describe the same cause were merged, so nothing is counted twice.

| Theme | P0 | P1 | P2 | P3 | P4 | All |
|---|---:|---:|---:|---:|---:|---:|
| Safe and honest | 4 | 21 | 11 | 6 |  | 42 |
| Market test | 1 | 14 | 5 | 1 |  | 21 |
| Law and privacy | 4 | 9 | 5 |  |  | 18 |
| Solid ground | 4 | 12 | 3 | 3 |  | 22 |
| One complete job | 7 | 8 | 1 |  |  | 16 |
| Look, words, languages |  | 8 | 12 | 1 |  | 21 |
| Jobs and free taxis | 3 | 25 | 3 | 2 |  | 33 |
| Reach the driver |  | 6 | 4 |  |  | 10 |
| Papers and trust | 2 | 14 | 6 | 1 |  | 23 |
| Money |  | 7 | 3 | 2 |  | 12 |
| After the opening |  | 1 | 7 | 5 |  | 13 |
| Later, only with proof |  | 4 | 9 | 1 | 2 | 16 |
| **All** | **25** | **129** | **69** | **22** | **2** | **247** |

- **P0**: blocks safe or reliable operation. **P1**: before the commercial launch. **P2**: high-value improvement. **P3**: useful. **P4**: future.
- The complete list is in [FINDINGS-REGISTER.md](FINDINGS-REGISTER.md) and, for a spreadsheet, in [appendix/findings.csv](appendix/findings.csv).
- 30 findings about access and data protection are marked "(details private)". The repository is public, so their exact steps are in a private annex that you received separately.

### The 25 critical findings

| ID | Category | Finding | Evidence | Business impact | Priority | Recommended solution | Effort | Cost a month | Dependencies | Acceptance criteria | Task |
|---|---|---|---|---|---|---|---|---|---|---|---|
| BE-01 (also QA-06, DB-04, FE-02) | Marketplace | No driver can take a job, and the simple repair would let several drivers win the same job | **Verified.** Lab, production structure: the function that takes a job answers "success" and the page changes nothing, but the job stays open without a driver. With only the permission repaired, 10 rounds with 50 drivers at the same moment: for 10 jobs 382 of 500 calls got the answer "success". An independent review repeated it with its own script: 356 of 500, and with only two drivers both calls got "success" in 30 of 30 rounds. With the proposed function: 40 rounds with 50 drivers, exactly one winner every time, and the stored driver was the one who got the yes. `src/app/app/ride/[id]/page.tsx:28-39 and 299-311; src/lib/services/leg-lifecycle.ts:22-45 (not used by any screen)` | The product has one core action and it does not work. After the simple repair two drivers would drive to the same customer. | P0 | Accept only through the database function accept_leg (Step A in 07-BACKEND-AUDIT.md, tested). It changes the row only if the job is still open and tells each driver whether they won. Remove the direct change from the page. Most of this is already prepared and was tested in a copy: see 07-BACKEND-AUDIT.md, section 13. | 8 to 14 hours | 0 euros | BE-02 (the page must load first), SEC-06, BE-05 | 50 drivers accept the same job at the same moment, 40 times: exactly one yes per round, and the stored driver is that one. The same driver tapping twice gets the same yes. | DR-023 |
| BE-02 (also DB-03, UX-01) | Marketplace | The list of jobs and the job page cannot load, and a second fault waits behind the first one | **Verified.** Lab: the list and every job page fail with PGRST200 (no link between the tables). After that repair the list works, but the job page is still "not found", because it asks for a column phone_number that does not exist. After that second repair route, seats and special wishes stay empty. `src/app/app/rides/page.tsx:40-53 and 101-103; src/app/app/ride/[id]/page.tsx:85-93, 127, 131, 157, 222-225; src/components/ui/LegCard.tsx:112` | Drivers see an empty market even when jobs exist. If only the first fault is repaired, the release still fails on the next page. | P0 | Link empty_legs to profiles, read the real column names (origin, destination, passenger_capacity, special_requirements, phone), show an error text instead of "No legs" when loading fails. Most of this is already prepared and was tested in a copy: see 07-BACKEND-AUDIT.md, section 13. | 6 to 10 hours | 0 euros | none | Five sample jobs appear in the list, and each job page shows route, Cyprus time, seats, price and wishes. A failed request shows "Could not load, try again". | DR-023 |
| BE-03 (also DB-05) | Access rules | Chat, price offers, hotels and company accounts cannot be read, because the access rules call themselves | **Verified.** Every one of the 25 database calls to these tables in the code that runs with a normal login stops with 42P17 "infinite recursion". The chat list then shows "No messages yet". `Tables conversation_participants, corporate_members, tenant_members; used by src/app/app/messages/**, src/lib/services/counter-offer.ts, src/lib/services/concierge/tenant-scope.ts, src/app/admin/tenants/**, src/app/app/corporate/page.tsx` | Two drivers who agreed on a job cannot write to each other. The hotel area is unusable. | P0 | Rewrite the rules with small helper functions that run with the owner's rights, in the same step as the tightened rules of 09-SECURITY-PRIVACY.md. Most of this is already prepared and was tested in a copy: see 07-BACKEND-AUDIT.md, section 13. | 4 to 8 hours | 0 euros | SEC-07, SEC-08 | Both drivers of a job read and write their chat. A third driver reads nothing. A hotel member reads only their own hotel. | DR-023 |
| BE-05 (also QA-20, SEC-05, LEG-04, CMP-11) | Trust | (details private) The licence check and the suspension of a driver must be complete before real drivers join | **Verified.** Tested in a private copy with invented accounts. The details are in the private annex. | "Only licensed drivers" is the most important promise of the product. Dromos has to keep it at every step of a job. | P0 | One function answers the question "may this driver work now?" and every step of a job asks it: licence, papers with a date, suspension, base area, car. Written and tested (07-BACKEND-AUDIT.md, section 8). | 10 to 18 hours | 0 euros | BE-08 (approval must work first), LEG-05 (which papers, taxi class, base area), answer of the Licensing Authority on the base area (LEG-01) | Drivers without an approved licence or with run-out papers get a clear reason at every step, in the app and by message. An early renewal does not block a driver. | DR-058 |
| BE-08 | Administration | Approving a driver does not work and leaves no trace | **Verified.** Lab as admin: the page always shows 0 applications while the dashboard counts 1. After the first repair the list works, but approval consists of two separate writes and nobody looks at the result of the second one: the licence record changes, the driver profile does not. The driver is not told, and who decided is not stored. `src/app/admin/verifications/page.tsx:9-12; src/app/admin/verifications/VerificationsClient.tsx:62-115` | No driver can be approved through the app. Without a record nobody can explain later why a driver was admitted. | P0 | One server function that changes licence, profile and history together, checks that the caller is an administrator, and queues a message to the driver. Approval flow in 07-BACKEND-AUDIT.md. Most of this is already prepared and was tested in a copy: see 07-BACKEND-AUDIT.md, section 13. | 10 to 18 hours | 0 euros | BE-03, BE-13 for the message | The admin sees the waiting application with photos, approves it, the driver may publish at once and is told, and the audit log shows who, when and why. | DR-023 |
| CMP-02 | Product | Today Dromos cannot beat a group chat on any point that matters to a driver | **Verified.** Comparison line by line: 03-COMPETITOR-ANALYSIS.md, chapter 7.2. | Drivers who see it now will not come back | P0 | Invite nobody until jobs are visible, one driver wins, old jobs vanish and alerts arrive | no extra work (sum of the P0 repairs) | 0 euros | Database, backend, frontend fixes | 20 test jobs seen by a second driver within 10 seconds. One winner in 100 of 100 tests. No expired job visible | DR-070 |
| LEG-01 (also CMP-05, MKT-04) | Transport law | The core trip of the product, a paid ride home from another district, has no confirmed legal basis | **Needs legal advice.** 10-COMPLIANCE.md: R2.1, court case 2025 (LEG-F028, outcome not seen), dispute at Larnaca Airport (MKT-F056) | If the answer is no, the product loses its main use. Drivers risk fines and airport access | P0 | Written answer from lawyer and Licensing Authority. Until then no real job, neither by phone nor in the app. After the yes only the trips marked "Allow" in 10-COMPLIANCE.md, chapter 2 | founder, 3 to 6 hours and a lawyer | 0 euros | none | Written answer to L1 is on file and the allowed trips are set in the app | DR-003 |
| LEG-02 (also SEC-41, UX-09, CMP-15, MKT-01, MKT-03) | Transport law | The product cites a law that was not found and calls its own price band "legal" | **Verified.** 10-COMPLIANCE.md, section 17, rows 1 to 3. The fixed airport fare of 105 euros that guides of 2026 name is refused, because the limit in the code is 91.76 (Verified in the code) `src/lib/services/pricing.ts:9,194,219; src/app/app/ride/[id]/page.tsx:192,203; supabase/migrations/009_pricing_regulation.sql:3-14,62-72; src/app/api/empty-legs/route.ts:112,181; src/lib/services/whatsapp/replies.ts:123,135` | Drivers get unsupported statements about the law. Real prices cannot be entered | P0 | Delete floor, ceiling, suggestion and all texts in code, database and documents | 6 to 10 hours | 0 euros | LEG-03, BE-16 | No screen, message or table contains "legal cap" or "2006". A job with the official fare can be saved | DR-027 |
| LEG-03 | Business model | The product tells every driver that the money goes to the colleague who posted, although in a passenger job it is the other way round | **Verified.** 10-COMPLIANCE.md, sections 3 and 6, DB-02. `empty_legs price columns; see DB-02` | Wrong legal roles, wrong tax data, disputes | P0 | Step 1, before the first trial: remove the sentence and the single price, ask one required question "Who pays whom, and when?". Step 2 with BE-11: two separate amounts, the fare of the passenger and the amount between the two drivers. | 3 to 6 hours | 0 euros | none for step 1, BE-11 for step 2 | No page shows a wrong direction of payment. No job can be published without an answer to "who pays whom". Later each job shows both amounts separately. | DR-027 |
| LEG-05 (also DB-07, QA-19, UX-22, MKT-06) | Transport law | Taxi class, base area, vehicle licence, insurance and expiry dates are not recorded, and two classes in the form do not exist in the law | **Verified.** 10-COMPLIANCE.md: C1.1, C1.6, C2.1, C7.1, UX-21. `src/lib/constants/locations.ts; src/app/auth/register/page.tsx:432-435` | The licence check is worth little without them | P0 | New fields, three classes, reminders 30, 14 and 3 days before expiry, automatic stop at expiry | 16 to 28 hours | 0 euros | a scheduler (BE-09) | An expired licence or insurance takes all listings of the car offline on the same day | DR-058 |
| LEG-06 | Data protection, company | No company page, privacy notice or terms. Nobody accepts anything at registration | **Verified.** `/privacy` and `/terms` answer "not found" (Verified) `src/app/auth/register/page.tsx; /privacy, /terms` | Two duties are not met, in our reading: company details (C11.1) today, privacy notice (C9.3) from the first registration on. No basis for any rule between members | P0 | Texts of 10-COMPLIANCE.md, section 10. Acceptance with version and date | 8 to 14 hours | 0 euros | LEG-17 | All pages link to the three texts. Every account has a stored acceptance | DR-028 |
| LEG-07 (also BE-25, UX-47) | Airport | Numbered airport queue with asking prices | **Verified.** `AirportQueueClient.tsx:97-125`, landing page line 8. `src/app/page.tsx:8; src/app/app/airport/AirportQueueClient.tsx:97-125` | Looks like the sale of official places. Could cost drivers their airport access | P0 | Remove page, table and text. Replace by "free near the airport from..." | 1 to 2 hours | 0 euros | none | The words queue and position appear nowhere in the airport module | DR-009 |
| LEG-08 | Data protection | Drivers are asked to send licence scans by e-mail | **Verified.** Read in the code, two sentences on the page for the licence check. | Sensitive papers outside the protected storage | P0 | Protected upload only. One address for questions | 1 to 2 hours | 6.80 to 8.10 euros | SEC-16 | No screen asks for documents by e-mail | DR-011 |
| OPS-02 (also DB-01) | Database changes | The repository cannot rebuild the production database | **Verified.** The migration files stop at 007, 014 and 015 on an empty database. Production has changes that are not in the repository (018 and several rule corrections) and never received 007. Read in the live catalogue and tried on an empty copy. After every change of main, Supabase tries to apply the files to production by itself: 10 attempts between 2026-04-24 and 2026-10-08, all failed (read at GitHub on 2026-12-26). `supabase/migrations/*; no settings file of the Supabase program (config.jsonc)` | No safe repair, no staging copy, no recovery after a loss. The next push could undo corrections that exist only on production. | P0 | First switch off the option "Deploy to production" in the GitHub settings of the Supabase project (12-INFRASTRUCTURE.md, chapter 5.2). Then take the present production structure as new starting point, keep the old files in an archive folder, prove 0 differences on an empty database, then record it as applied on production. | 12 to 24 hours | 0 euros | founder approval for the production step; OPS-06 first | An empty database built from the repository shows 0 differences to production (406 objects and 98 rules on 24 December 2026, other numbers after the first package of access rules). | DR-013 |
| OPS-05 | Hosting | The production database goes to sleep when nobody uses it | **Verified.** It was paused when first read on 2026-12-24. Official rule: free projects pause after about seven days with little activity. `Supabase project, free plan` | While it sleeps nobody can sign in or register. A driver who tries once and fails does not come back. | P0 | Paid database plan before the first driver is invited. | 1 to 2 hours | 23.41 euros (12-INFRASTRUCTURE.md, chapter 14.2) | founder approval of a monthly cost | The plan shows no pausing; the uptime check is green for 14 days. | DR-007 |
| OPS-06 (also DB-21) | Backups | There are no backups, and a restore was never tried | **Verified.** The free plan has no automatic backups (official documentation). A restore drill on the test copy works: dump 0.3 s, restore 0.6 s, 406 of 406 objects after one setting. A second drill into an EMPTY project with the official command ends without an error, but silently leaves out the trigger that creates a profile at sign-up, 6 rules on file storage and the guard for new tables. After the first package of access rules the closed table rights are lost too. New files for the nightly copy and the restore bring all of it back and compare control numbers: equal in four states of the database (25 December 2026). Sign-in settings, keys, timers and the files themselves are never in a dump. `Supabase project` | One wrong statement or a lost project destroys every driver, job and licence record. | P0 | Paid plan with daily backups, plus an own nightly encrypted copy of database and files at another provider, plus a restore drill every quarter. | 5 to 9 hours | 0.07 to 4.39 euros (12-INFRASTRUCTURE.md, chapter 9.2) | OPS-05 | A restore into an empty project ends with "All control numbers are the same" (tables, rows, access rules, table rights). The date of the last drill is written in the runbook. | DR-008 |
| OPS-11 | E-mail | Confirmation e-mails probably reach only the team, not real drivers | **Needs access.** Official documentation: the built-in sender of the database provider only writes to members of the project team and is limited to a few mails per hour. Whether another sender is set up on production could not be seen. E-mail confirmation is on in production. `Supabase dashboard, Authentication, SMTP settings` | If no own sender is set, no driver can finish registration. | P0 | Check two settings: the own mail sender, and the Site URL (factory setting http://localhost:3000, then the link in the mail leads nowhere). If the sender is empty: own domain, e-mail service, SPF, DKIM and DMARC records, texts in Greek and English. | 3 to 6 hours | 0 euros up to 3,000 mails a month, then 18.73 euros (12-INFRASTRUCTURE.md, chapter 14.2) | OPS-12 | A new account with a Gmail, Outlook and Cypriot address receives the mail within one minute, not in the spam folder. | DR-015 |
| SEC-01 | Access rules | (details private) Personal contact data of drivers needs tighter access rules | **Verified.** Tested in a private copy with invented accounts. The details are in the private annex. | Drivers trust Dromos with their phone number. The first real driver may register only when this is done. | P0 | New rules for contact data. After an agreement both sides get the phone number. Written and tested in a private copy. | 3 to 5 hours | 0 euros | BE-02 | The access test with a visitor, a new account, two approved drivers and an administrator shows that each sees exactly the data it should see. | DR-023 |
| SEC-02 (also UX-59) | Access rules | (details private) Passenger data in listings needs tighter access rules | **Verified.** Tested in a private copy with invented accounts. The details are in the private annex. | Details of a passenger are only for the two people of the job. | P0 | New rules for passenger data: only for the job giver, and for the driver of the job until 24 hours after the trip. Written and tested in a private copy. | 2 to 4 hours | 0 euros | SEC-06 | The access test shows that before the agreement only the job giver reads passenger data, and afterwards also the driver of the job. | DR-045 |
| SEC-03 | Trust | (details private) Licence approval needs stronger protection in the database | **Verified.** Tested in a private copy with invented accounts. The details are in the private annex. | "Only licensed drivers" is the promise of the product. | P0 | New rules for the approval and for later changes, with a record of who decided and when. Written and tested. | 3 to 5 hours | 0 euros | SEC-04 | Every decision has a name and a time. The access test passes for all roles. | DR-023 |
| SEC-04 | Trust | (details private) Trust marks on profiles need stronger protection in the database | **Verified.** Tested in a private copy with invented accounts. The details are in the private annex. | Badge and rating are worth something only when they come from real checks and real jobs. | P0 | New rules for badge, rating and counters. Written and tested. | 1 to 2 hours | 0 euros | SEC-03 | The access test for profiles passes for all roles. | DR-004 |
| SEC-06 (also BE-04, QA-27) | Access rules | (details private) Agreed jobs must be protected against one-sided changes | **Verified.** Tested in a private copy with invented accounts. The details are in the private annex. | After an agreement both sides need the same record. Without it every dispute is one word against another. | P0 | New rules for agreed jobs, with fixed amounts and a history of every change. Written and tested. | 6 to 12 hours | 0 euros | BE-01, QA-18 | The access test for agreed jobs passes. Every change has a line in the history. | DR-045 |
| SEC-07 | Access rules | (details private) Conversation membership needs tighter rules | **Verified.** Tested in a private copy with invented accounts. The details are in the private annex. | Drivers write about amounts and passengers in the chat. | P0 | New rules for conversations. Written and tested. | 2 to 3 hours | 0 euros | BE-03 | The access test with three drivers shows that only the two people of a job read their chat. | DR-004 |
| UX-02 (also BE-10) | Journeys | There is no "My trips": an agreed job is found only through notifications or chat, and nobody can finish it, cancel it or report a problem on it | **Verified.** Test T4-C (repaired copy): the agreed job is missing on Feed, Legs, Profile and Earnings for both drivers; it is found only in Notifications and Messages. T4-B2: the owner of an agreed job gets no buttons at all. T32: the driver who took it sees the passenger phone as plain text, it cannot be tapped to call. The own open listing appears in the public list with a Claim button on it (T4-G). No screen starts, completes or disputes a job. Second check: set to "under way" or "finished" in the lab, the page no longer shows the name and phone of the passenger to the two drivers. `src/app/app/ride/[id]/page.tsx:289-405; src/components/ui/BottomNav.tsx:8-14 (no such entry)` | If a car breaks down after the agreement, the app offers no way to say so. Drivers will go back to the phone and WhatsApp, and Dromos never learns whether a job was done. | P0 | New bottom bar entry "My trips" with an active trip card: route, time, price and who pays, Call, Message, Directions, "I have a problem", and one big button for the next step (On my way, I have arrived, Passenger in the car, Finished). Tabs: Now, Coming, Past. No step is compulsory: "Finished" may be tapped directly. The first version needs only: list, call, cancel with a reason, finished. | 24 to 40 hours | 0 euros | Lifecycle functions on the server (07) | Both drivers find an agreed job within 2 taps from any screen, can call, cancel with a reason, and finish it. After each step the other driver sees the new state within 5 seconds. Name and phone of the passenger stay visible to the two drivers from the agreement until 24 hours after the trip, in every step. | DR-056 |
| UX-03 (also FIX-01) | Feedback | After "Claim" or "Confirm" the screen does not change, and a second tap undoes the agreement | **Verified.** Test T4 (repaired copy): five seconds after tapping Claim the button still says "Claim This Leg" although the database says claimed. Five seconds after Confirm Handoff the owner still sees Confirm and Reject. Tapping the Reject button that is still on the screen puts the confirmed job back to open and removes the colleague (B3). `src/app/app/ride/[id]/page.tsx:300-311, 347-383` | A nervous second tap silently takes the job away from a driver who already relies on it. The passenger may stand alone at the airport. | P0 | After each tap show at once "Sending...", then the new state with new buttons, and remove the old ones. The server must also refuse steps that do not fit the current state. | 4 to 8 hours | 0 euros | Rules for allowed steps on the server (07) | After every tap the new state is on the screen within 1 second on a normal line, or a waiting sign is shown. Tapping the old place twice never changes an agreed job. Tested with a double tap and with two phones. | DR-023 |

## Part D. Missing functions, in the order of their commercial importance

The question behind the order: what makes a driver come back a second time, and later pay? In the small order, our advice, everything that waits for gate 3 comes later than the table says, and the app opens about end of July ([IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md), chapter 6).

| Rank | Missing today | Why it matters for the business | Package | When (full order) | Hours |
|---|---|---|---|---|---|
| 1 | **Companies that give jobs**, with a simple account | Without jobs no driver comes back. Free places for five to ten companies cost almost nothing | DR-021, DR-064 | Days 15 to 30, account in Months 4 to 6 | 10 to 18 |
| 2 | **An agreed job up to the end:** start, finish, cancel, "the other side did not come" | Today nobody can take a job at all | DR-023, DR-056 | Days 15 to 30, complete in Days 61 to 90 | 36 to 58 |
| 3 | **Checked papers, base area, stop when expired** | "Checked, licensed colleagues" is half of the selling point | DR-058, DR-059 | Months 4 to 6 | 42 to 74 |
| 4 | **Alerts on the locked phone** | A group chat rings. An app that must be opened loses | DR-060, DR-061 | Months 4 to 6 | 64 to 104 |
| 5 | **Two lists with two clear amounts** | A driver must see in three seconds: is this work, and who pays whom? | DR-045, DR-052, DR-054 | Days 61 to 90 | 70 to 124 |
| 6 | **A share link into existing groups** | Brings the group to DROMOS instead of fighting it. The link shows whether the job is still free | DR-037 | Days 31 to 60 | 6 to 12 |
| 7 | **Listings that end by themselves** | A list with dead jobs loses its readers in a week | DR-048 | Days 61 to 90 | 6 to 12 |
| 8 | **Greek and English without mixture** | The first members are Greek-speaking drivers of every age | DR-051 | Days 61 to 90 | 26 to 44 |
| 9 | **One list of places** in three alphabets | Search, base area, official fares and matching depend on it | DR-047 | Days 61 to 90 | 6 to 12 |
| 10 | **Suspend, block, report, give reasons** | Trust between strangers needs a consequence | DR-063 | Months 4 to 6 | 16 to 30 |
| 11 | **The way home finds the job** (matching) | The difference to a notice board, and the reason to pay | DR-072 | Months 4 to 6 | 44 to 70 |
| 12 | **Usual routes, "the same again" in 15 seconds** | Your target for the daily case | DR-075 | Months 4 to 6 | 16 to 28 |
| 13 | **The figures for your weekly decision** | Gates need counted numbers | DR-073 | Months 4 to 6 | 20 to 36 |
| 14 | **Own colleagues, and handing a job over** | Drivers trust colleagues they already know. We expect one member in five to bring one (**Assumption**) | DR-076 | Months 4 to 6 | 18 to 34 |
| 15 | **What DROMOS brought me this month** | The proof before the first payment | DR-082 | Months 4 to 6 | 15 to 26 |
| 16 | **Delete, show and move own data** | A legal duty. The smallest version works by hand | DR-081 | Months 4 to 6 | 14 to 26 |
| 17 | **Office without a developer** | At the start you are the support desk | DR-026, DR-086 | Days 15 to 30, complete in Months 7 to 12 | 35 to 62 |
| 18 | **One pass, invoice, refund** | Income. Before that the price is tested by hand with 30 drivers. 18 must pay | DR-091, DR-106, DR-092, later DR-107 | Months 7 to 12 | 36 to 64 |
| 19 | **Russian** | After a native speaker has read the texts | DR-078 | Months 4 to 6 | 8 to 16 |
| 20 | **Real flight times at a job** | Fewer waits and missed customers | DR-096 | Months 7 to 12 | 24 to 44 |
| 21 | **Paste a booking message** | Less typing and fewer copying mistakes for companies with many bookings. It saves only about 7 seconds a job. Only after a passed test with 60 real messages, and if three of the first five still send their jobs as text messages eight weeks after the new form opens | DR-095 | Months 7 to 12 | 28 to 44 |
| 22 | **Regular trips**, for example every Tuesday at 09:00 | Fills the list without work. Build it when ten drivers repeat the same trip every week | not planned yet | after matching | 8 to 14 |
| 23 | **Several drivers under one company** | One contract brings many drivers. Gate in appendix/02-EXPANSIONS.md, chapter 10.2 | not planned yet | after gate 5 | 24 to 40 |

All 23 ideas of your brief, each with its class, and the list of what to take away, make simpler or postpone are in [19-FEATURE-BACKLOG.md](19-FEATURE-BACKLOG.md).

## Part E. Architecture

**Verdict: keep the base, repair the middle.** One app and one database are right for this size. No microservices, no second database, no rewrite. Details: [12-INFRASTRUCTURE.md](12-INFRASTRUCTURE.md), [07-BACKEND-AUDIT.md](07-BACKEND-AUDIT.md), [08-DATABASE-AUDIT.md](08-DATABASE-AUDIT.md).

### E1. Current architecture

Four paid services stand in the code, but no key is set, so they do nothing. The browser speaks directly with the database. That is normal for this kind of system, but then every access rule must be right.

```mermaid
flowchart TB
  driver["Driver<br/>browser on the phone"]
  admin["Administrator<br/>browser"]

  subgraph V["Vercel, free Hobby plan, servers in the United States"]
    app["App (Next.js)<br/>43 pages, 24 server addresses"]
  end

  subgraph S["Supabase, free plan, Ireland"]
    auth["Sign-in"]
    db[("Database<br/>40 tables, 98 access rules")]
    live["Live updates<br/>6 tables"]
    files["File storage<br/>no file stored"]
  end

  subgraph X["In the code, but no keys in production"]
    pay["Stripe and JCC<br/>payments"]
    wa["Twilio<br/>WhatsApp bot"]
    ai["OpenAI and Anthropic<br/>reading messages"]
    fl["AviationStack<br/>flights"]
  end

  subgraph F["Free public services, asked by the browser"]
    osm["OpenStreetMap<br/>map pictures"]
    dice["DiceBear<br/>driver pictures"]
  end

  driver --> app
  admin --> app
  app --> auth
  app --> db
  driver -->|"directly, not through the app"| auth
  driver -->|"directly"| db
  driver --> live
  driver --> files
  driver --> osm
  driver --> dice
  app -.-> pay
  app -.-> wa
  app -.-> ai
  app -.-> fl
```

### E2. Proposed architecture

The same two providers. New are the rules of a job inside the database, a timer, a sender for notices, an alarm and a backup at a second company.

```mermaid
flowchart TB
  people["Drivers and administrators<br/>app on the Home Screen"]

  subgraph V["Vercel Pro, servers in Dublin"]
    app["App (Next.js)<br/>with health address"]
    sender["new: sender of notices<br/>at once, then every minute"]
  end

  subgraph S["Supabase Pro, Ireland"]
    auth["Sign-in"]
    files["Private files<br/>licence documents"]
    fn["new: job functions<br/>publish, accept, cancel, finish"]
    cron["new: timer<br/>expiry, reminders, clean-up"]
    db[("Database<br/>jobs, history,<br/>waiting list for notices")]
  end

  subgraph N["new: reaching people when the app is closed"]
    push["Web push<br/>first choice"]
    mail["E-mail service<br/>own domain"]
    sms["SMS<br/>phone check, urgent cases"]
  end

  subgraph W["new: watching and saving"]
    err["Error tracking<br/>storage in the EU"]
    up["Uptime check<br/>asks the health address"]
    bak["Encrypted copy every night<br/>at a second company"]
  end

  phones["Phones of the drivers"]
  two["Two people get the alarm"]

  people --> app
  people --> auth
  people --> files
  app --> fn
  fn --> db
  cron --> db
  db -->|"waiting list"| sender
  sender --> push
  sender --> mail
  sender --> sms
  N --> phones
  app -.-> err
  up -.-> app
  db -.->|"every night"| bak
  files -.-> bak
  W --> two
```

**Form of the app: for now an installable web app.** The same code gets an icon, a saved list for bad signal and alerts (64 to 104 hours). At about 250 active drivers, or when more than 20 percent of the approved drivers have no alerts after personal help: first Google Play, then the iPhone, with the same screens. No rebuild and no separate native app ([06, chapter 11](06-FRONTEND-AUDIT.md)).

### E3. Integrations

Solid: used today. Double: missing. Dotted: later.

```mermaid
flowchart LR
  browser["Browser of the driver"]
  server["App on the server"]
  build["Build and checks"]
  watch["Uptime check"]

  supa["Supabase<br/>database, sign-in, files"]
  dice["DiceBear<br/>driver pictures"]
  osm["OpenStreetMap<br/>map pictures"]
  mail["E-mail service"]
  push["Web push"]
  sms["SMS gateway"]
  err["Error tracking"]
  stripe["Stripe<br/>cards"]
  jcc["JCC<br/>Cypriot card gateway"]
  tw["Twilio<br/>WhatsApp"]
  ai["OpenAI and Anthropic<br/>voice and text"]
  avia["AviationStack<br/>flights"]
  gh["GitHub<br/>code"]
  fonts["Google Fonts<br/>typeface"]

  browser -->|"today"| supa
  browser -->|"today, replace"| dice
  browser -->|"today, remove"| osm
  watch ==>|"missing"| server
  server -->|"today"| supa
  server ==>|"missing"| mail
  server ==>|"missing"| push
  server ==>|"missing"| sms
  server ==>|"missing"| err
  server -.->|"later"| stripe
  server -.->|"later"| jcc
  server -.->|"later"| tw
  server -.->|"later"| ai
  server -.->|"later, other provider"| avia
  build -->|"today"| gh
  build -->|"today"| fonts
```

### E4. Database relationships, the core of today

Two weak points are visible here. Jobs point to the sign-in accounts and not to the profiles, so the list cannot load the driver (BE-02). And one price stands for two different amounts (LEG-03).

```mermaid
erDiagram
  AUTH_USERS ||--o| PROFILES : "has"
  AUTH_USERS ||--o| DRIVER_VERIFICATION : "applies with"
  AUTH_USERS ||--o{ EMPTY_LEGS : "offers as seller"
  AUTH_USERS |o--o{ EMPTY_LEGS : "takes as buyer"
  PROFILES ||--o{ VEHICLES : "owns"
  PROFILES ||--o{ NOTIFICATIONS : "receives"
  PROFILES ||--o| SUBSCRIPTIONS : "pays with"
  EMPTY_LEGS |o--o{ CONVERSATIONS : "is discussed in"
  CONVERSATIONS ||--o{ CONVERSATION_PARTICIPANTS : "has"
  PROFILES ||--o{ CONVERSATION_PARTICIPANTS : "takes part as"
  CONVERSATIONS ||--o{ MESSAGES : "contains"
  CONVERSATIONS ||--o{ COUNTER_OFFERS : "contains"
  EMPTY_LEGS ||--o{ COUNTER_OFFERS : "concerns"
  EMPTY_LEGS ||--o{ HANDOFF_PROPOSALS : "is passed on by"

  EMPTY_LEGS {
    uuid seller_id "points to AUTH_USERS, not to PROFILES"
    uuid buyer_id "empty until somebody takes it"
    text origin "free text"
    text destination "free text"
    timestamptz departure_datetime
    numeric asking_price
    boolean has_passenger "empty car or passenger job"
    leg_status status
  }
  PROFILES {
    uuid id
    text full_name
    boolean is_verified
  }
  DRIVER_VERIFICATION {
    uuid user_id
    text licence_number
    verification_status verification_status
  }
```

The proposed model with one table for all five kinds of listings, an unchangeable history and separate passenger data is in 08-DATABASE-AUDIT.md.

### E5. The driver's way

```mermaid
flowchart TB
  n1["Signs up<br/>phone number confirmed<br/>(at first: e-mail)"] --> n2["Sends the documents<br/>photo and expiry date"]
  n2 --> n3{"Administrator checks<br/>within one working day"}
  n3 -->|"something is missing"| n2
  n3 -->|"approved"| n4{"What do you need?"}
  n4 -->|"I am going back empty"| n5["Reports the free taxi<br/>place, time, seats, no price"]
  n4 -->|"I have a job to give"| n6["Offers the job<br/>place, time, passengers,<br/>who pays whom, and when"]
  n4 -->|"I am looking"| n7["Sees the jobs that fit<br/>own way and time"]
  n5 --> n8["Published. Fitting colleagues<br/>get a notice"]
  n6 --> n8
  n8 --> n7
  n7 --> n9{"Yes, I take it<br/>the database decides"}
  n9 -->|"somebody was faster"| n10["Sees: already taken<br/>and three similar jobs"]
  n10 --> n7
  n9 -->|"won, giver wants to confirm"| n11["Reserved for 10 minutes"]
  n9 -->|"won, giver said:<br/>first colleague gets it"| n13
  n11 --> n12{"The other side says yes?"}
  n12 -->|"no, or no answer"| n7
  n12 -->|"yes"| n13["Confirmed. Passenger details<br/>and phone number become visible"]
  n13 --> n14["Reminder, start, finish"]
  n14 --> n15["Both confirm: done<br/>the job is in the history.<br/>On a way home it is a filled return"]
```

### E6. Life of a job

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> published: published, licence is checked
  published --> reserved: accepted, the first one wins
  published --> confirmed: accepted, poster chose automatic yes
  reserved --> confirmed: poster says yes
  reserved --> published: no, no answer in 10 minutes, or driver steps back
  published --> expired: the time is over
  confirmed --> in_progress: driver starts
  confirmed --> completed: driver finishes without start
  in_progress --> completed: driver finishes
  confirmed --> published: driver steps back or did not come
  confirmed --> disputed: one side did not come
  in_progress --> disputed: problem on the way
  disputed --> completed: administrator decides
  disputed --> cancelled: administrator decides
  published --> draft: poster takes it back
  published --> cancelled: poster cancels
  draft --> cancelled: poster deletes the draft
  completed --> disputed: problem reported within 7 days
  reserved --> cancelled: poster, with a reason
  confirmed --> cancelled: poster, with a reason
  expired --> [*]
  completed --> [*]
  cancelled --> [*]
```

### E7. How a notice reaches a driver

```mermaid
sequenceDiagram
  autonumber
  participant D as Driver who accepts
  participant DB as Database
  participant S as Sender
  participant P as Push service
  participant G as Phone of the other side
  participant M as SMS gateway
  participant O as Alarm to the operator

  D->>DB: accept this job
  Note over DB: One step, all or nothing.<br/>Job reserved, history written,<br/>notice on the waiting list
  DB-->>D: reserved for you, the other side has 10 minutes
  D->>S: start sending now
  loop at once, then every minute
    S->>DB: what is waiting?
    DB-->>S: one notice, locked for this sender for 2 minutes
    S->>P: send it
  end
  alt the push service takes it
    P->>G: notice on the locked screen
    G-->>DB: report, it was opened
  else error or no answer
    S->>DB: try again after 30 seconds, 2, 10 and 30 minutes
  end
  opt urgent and not opened after 3 or 5 minutes
    S->>M: short text, no passenger data
    M->>G: SMS
  end
  opt the fifth try failed
    DB->>O: a notice was not delivered
  end
```

## Part F. Development roadmap

Hours are for **one experienced human developer** and contain tests. Money uses 60 euros an hour (**Assumption**, reported range 45 to 85), without VAT. Day 1 is Monday, 4 January 2027 (**Assumption**). Tasks, dependencies and acceptance criteria of all 107 packages: [17-DEVELOPMENT-ROADMAP.md](17-DEVELOPMENT-ROADMAP.md) and [PRIORITIZED-TASKS.csv](PRIORITIZED-TASKS.csv). **The table shows the full order.** In the small order, our advice, only the first row, the update of the ready-made software parts and your own work come before 4 March.

| Phase | Objective | Main tasks | Needs | Developer hours | Euros | Benefit | Accepted when |
|---|---|---|---|---|---|---|---|
| **First 7 days**, until 10 January | Nothing dangerous, nothing untrue | Repository private, AI training at the host off, first access rules, paid plans and backup, honest page, broken pages off (by 18 January at the latest), letter to the lawyer | Your access and about 42 euros a month | 32 to 64 | 1,900 to 3,800 | Drivers can leave a number instead of meeting an error | A walk through all menus reaches only pages that work |
| **First 14 days**, until 17 January | Every change can be tried and taken back | Starting file of the database, test project, own mail service, one test command, packages updated | Restored backup | 40 to 78 | 2,400 to 4,700 | Work without fear of breaking the live version | Empty database built from the code equals production |
| **First 30 days**, until 2 February | One complete job works. The market is measured | Repair brought in and tested on two phones, small office, terms and privacy notice. You: 20 diaries, 10 talks, five signed companies | Test project, your nine rules | 81 to 150 | 4,900 to 9,000 | The largest unknowns are measured | 50 taps at once give one winner. **Gate 1** decided in writing |
| **First 60 days**, until 4 March | Real jobs by phone | 30 days with 10 drivers and 3 to 5 companies. Share link, checks before each release | Written yes of the lawyer | 36 to 68 | 2,200 to 4,100 | The only proof that counts | **Gate 3:** six filled returns, five active companies, 25 checked drivers, 15 of them airport drivers |
| **First 90 days**, until 3 April | 50 members. The new core | New listing model, two lists, two forms, places, Greek and English, timers | Gate 3 with a yes. Decision who builds | 216 to 376 | 13,000 to 22,600 | A job is posted in under 90 seconds, and says who pays whom | **Gate 4, stop rule:** six jobs a day, 25 percent filled |
| **First 6 months**, until 3 July | The app opens for all members. Matching helps | Papers with end dates, alerts, suspension, account for companies. Then matching, figures, usual routes, Russian | Gate 4 with a yes | 386 to 673 | 23,200 to 40,400 | One message when a job fits, instead of a call | An alert reaches a locked phone within 60 seconds. **Gate 5** on 31 May |
| **First 12 months**, until 31 December | Commercial launch after one full summer | Registration for everybody, office without a developer, invoice and payment only after the payment test, flight times | Gate 5. For the payment 18 of 30 paying drivers | 220 to 384 | 13,200 to 23,000 | The founder no longer does each step by hand | A stranger registers, is approved and finishes a job without a phone call |
| **Sum of the first year** | | | | **1,011 to 1,793** | **60,700 to 107,600** | | |

**The large bill comes after the proof.** Until 4 March 11,300 to 21,600 euros for the full order. Our advice is the small one, the first week and the update of the ready-made software parts (2,200 to 4,400 euros): the phone trial does not need the repaired app. The app for all members costs 23,100 to 40,200 euros more. This is the whole row until 3 April and the first part of the row until 3 July. After the small order 7,400 to 14,000 euros come on top for the developer hours that waited. You order all this only when the phone trial worked.

## Part G. Financial plan

All amounts are a **Calculation** in euros. Prices of providers are **Reported**, numbers of drivers and payers are **Assumptions**. What is behind each line: [18-FINANCIAL-PROJECTIONS.md](18-FINANCIAL-PROJECTIONS.md). Every month of the expected path: [appendix](appendix/18-OLD-MODEL-AND-CHECKS.md). Prices and how to charge: [13-MONETIZATION.md](13-MONETIZATION.md).

**The result in short.** Running Dromos costs about 700 to 1,000 euros a month. On the expected path the passes do not cover even that before 2030, and on none of our three paths do they pay back the development. So the numbers support the phone trial for about 8,600 euros, not yet the whole app. After gate 3 Dromos makes sense only as a small tool for a transfer business that can carry the building and the running loss (on the expected path 9,800 euros in 2027, 6,400 in 2028, 3,100 in 2029). It does not grow into something larger: a second country of the same size adds only about 4,300 euros a year.

### G1. Monthly costs today and tomorrow

| | Today | 50 active drivers, small use | 250, expected use | 1,000, high use |
|---|---:|---:|---:|---:|
| Tools: hosting, database, maps, messages, mailbox | 0 | 53 | 91 | 693 |

Today everything runs on free plans. The one of the hosting company is not for business use, the free database falls asleep, and there is no backup (OPS-05, OPS-06, OPS-07). The two paid plans that you need first cost about 42 euros a month.

**The tools are the smallest part.** A month in 2029 on the expected path costs 1,045 euros: tools 88, bookkeeping and yearly audit 275, four hours of a developer who keeps the app safe 240, new drivers and marketing 280, lawyer 40, VAT in these bills 122.

### G2. Recommended price

| What | Price | When |
|---|---|---|
| Looking, reporting a free taxi, giving jobs, all alerts | Free, for good | Always |
| The first two jobs that a driver takes | Free | Always |
| **Pass for 30 days, starts with a job, nothing renews by itself** | **9.99 euros, VAT included** | Test with 30 drivers in June 2027. For all not before October 2027 |
| Higher price for new members | 14.99, later 19.99 | 14.99 when the average member has two filled returns a month, 19.99 from three. The first 100 payers keep 9.99 for 24 months |
| Companies that give more than about 30 jobs a month | 39 euros, a test | After a free first year, not before 2028 |

Your three plans (9.99, 19.99, 29.99) and the fleet plans are postponed. There are not enough working functions to fill three plans, and a driver should pay for a result, not for a list of functions.

### G3. Income and result, 100 to 5,000 paying drivers

A normal month at 9.99 euros, registered for VAT. Four of ten active drivers pay in an average month, because a pass is due only with a job (**Assumption**).

| Paying drivers | 100 | 250 | 500 | 1,000 | 2,500 | 5,000 |
|---|---:|---:|---:|---:|---:|---:|
| Active drivers needed | 250 | 625 | 1,250 | 2,500 | 6,250 | 12,500 |
| Payers as share of the 1,893 taxi licences | 5 % | 13 % | 26 % | 53 % | 132 % | 264 % |
| **Gross income a month** | 999 | 2,498 | 4,995 | 9,990 | 24,975 | 49,950 |
| VAT and card fees | 206 | 516 | 1,032 | 2,065 | 5,162 | 10,324 |
| Tools | 91 | 198 | 272 | 715 | 1,796 | 4,231 |
| Help for drivers, new drivers, marketing | 493 | 1,211 | 2,408 | 4,801 | 11,981 | 23,947 |
| Bookkeeping, audit, lawyer, care of the app | 655 | 1,015 | 1,348 | 1,948 | 3,148 | 3,148 |
| **Net contribution a month** | **-446** | **-443** | **-66** | **461** | **2,888** | **8,300** |
| Can it be reached in Cyprus? | Hard | Only with a third of all taxis active | Very unlikely | No | No | No |

The net contribution is before new development and before your own pay. **2,500 and 5,000 payers are arithmetic, not a goal: Cyprus does not have so many taxis.**

At other prices, net contribution a month:

| Paying drivers | 100 | 250 | 500 | 1,000 |
|---|---:|---:|---:|---:|
| 19.99 | 372 | 1,603 | 4,026 | 8,644 |
| 29.99 | 1,191 | 3,649 | 8,118 | 16,828 |
| Mix: 70 % pay 9.99, 20 % 19.99, 10 % 29.99 | -119 | 375 | 1,571 | 3,734 |

A higher price is not free. 19.99 takes 17 percent of what a driver gains with 1.3 filled returns a month, so fewer accept it.

### G4. Break-even

Paying drivers needed, in brackets their share of all taxi licences:

| The income must pay | 9.99 | 19.99 | 29.99 |
|---|---:|---:|---:|
| Only tools, bookkeeping and audit | 45 (2 %) | 22 (1 %) | 15 (1 %) |
| Plus a helper, new drivers, marketing, lawyer | 177 (9 %) | 38 (2 %) | 23 (1 %) |
| Plus a developer who keeps the app safe | 796 (42 %) | 70 (4 %) | 42 (2 %) |
| Plus 2,000 euros a month for you, and at least 10 developer hours | 2,125 (112 %) | 286 (15 %) | 162 (9 %) |

### G5. Three paths until the end of 2029

| | Cautious | Expected | Optimistic |
|---|---:|---:|---:|
| Active drivers at the end of 2027 / 2028 / 2029 | 54 / 78 / 90 | 122 / 191 / 233 | 217 / 349 / 446 |
| Filled returns per driver and month | 0.9 | 1.3 | 2.2 |
| First pass sold | Never | April 2028 | October 2027 |
| Income in 36 months | 0 | 16,311 | 49,228 |
| Running costs, VAT and card fees | 31,232 | 35,589 | 50,433 |
| Development and one-off costs | 70,500 | 115,613 | 116,970 |
| **Money at the end of 2029** | **-101,733** | **-134,891** | **-118,176** |

**The expected path is a plan, not a forecast.** It needs 216 filled returns a month in 2029. With the 131 that the market study expects, 2029 ends at -5,624 instead of -3,052 euros. With only the trips that are allowed until the lawyer says yes to L1 (b), about 65, the fee never starts.

One hired developer at 60 euros an hour (optimistic path: two from March). The stop rule of gate 4 would probably end the cautious path on 3 April. When you build with a coding assistant and an experienced developer checks, the expected path needs about 60,800 instead of 134,900 euros, plus the price of the assistant and about 860 more hours of your own time.

### G6. What a new driver may cost

| Assumption | Low | Expected | High |
|---|---:|---:|---:|
| Drivers with two filled returns who accept the pass | 60 % | 75 % | 85 % |
| Drivers who leave for good, a month | 6 % | 4 % | 2.5 % |
| Cash for one active driver, euros | 5 | 15 | 50 |

About 20 euros in cash per active driver is right, 40 is the limit. That rules out paid advertising. Talks at the rank, signed companies and members who bring a colleague do not cost more.

### G7. Development budget, with a decision after each stage

| Stage | Developer hours | At 60 euros an hour, without VAT | One-off costs, without VAT | Decision after it |
|---|---:|---:|---:|---|
| 1. Honest page for the phone trial | 7 to 14 | 420 to 840 | 3,550 | Gate 1, 2 February |
| 2. Safe, solid, repaired app | 182 to 346 | 10,920 to 20,760 | 7,016 | Gate 3, 4 March. Stop, or order stage 3 |
| 3. App open for all members | 385 to 670 | 23,100 to 40,200 | 1,123 | App gate before it opens, gate 5 on 31 May |
| 4. Matching, office, comfort | 401 to 699 | 24,060 to 41,940 | 0 | Each package only when members ask |
| 5. Fee by payment link, then automatic | 36 to 64 | 2,160 to 3,840 | 3,050, of it 1,050 for the lawyer before the test | Before it: payment test, 18 of 30 pay |

**Our advice.** In January order the first week and the update of the ready-made software parts (36 to 74 hours). It cannot wait, because the site is online. Everything until 4 March then costs about 9,100 euros with VAT (8,600 without the update, range 5,000 to 14,100), the first letter to the lawyer included. The difference to the full order is saved only if you stop. If you go on, most of it comes later. Order the repaired app before gate 3 only when you build it yourself with a weekly check (about 17,900 euros in sum until 4 March) and have 46 to 58 hours a week in January. The phone trial does not need it. Waiting moves the app for all members by about six weeks.

**Two questions for the accountant before the first developer bill.** Can Dromos run inside a company that you already have? That saves about 3,200 euros a year. Should it register for VAT from the start? If the developer adds Cyprus VAT to the bill, that alone is worth about 15,600 euros until the end of 2029 on the expected path, if the tax office pays this VAT back (our reading, the accountant must confirm it).

## Part H. Fifteen honest answers

Written as if it were my own money. **Recommendations**, with the evidence of the other parts behind them.

**1. Would you invest in this business?**
Not in the whole of it, not today. I would put two months and about 8,600 euros (5,000 to 14,100) into one question: do companies give jobs away, and do drivers take them? Only with a yes I would add the app of all members: 27,500 to 47,800 euros with VAT, and about 21,000 euros for the work that waited until then, lawyer and company included. As a pure investment it is weak, because the market is small (part G). As a tool of the trade, run by somebody who lives from transfers already, it can make sense.

**2. What would stop you from investing?**
Three missing papers and one habit. No lawyer has written that the way home is allowed. No company has signed that it gives jobs. No driver has finished a job. And the habit: new functions were added while the core did not work. One written "no" from the lawyer or the authority would end it at once.

**3. What is the biggest risk of failure?**
An empty board. A driver who opens it twice and finds nothing does not come back. With ten free cars and ten jobs a day at Larnaca Airport about three meet (calculation). Second risk: the law says no.

**4. What is the biggest technical weakness?**
The rules of a job live in the pages of the app, not in the database, and no test walks the whole way. So the build is green while 38 of 219 database calls cannot work and nobody can take a job (BE-01, BE-02, QA-01).

**5. What is the biggest commercial weakness?**
Dromos asks companies for their jobs and has no good answer to "why should I?". A free afternoon makes driving the better choice. Jobs come only from people who cannot drive them. Nobody knows yet how many that are.

**6. What should we build immediately?**
Almost nothing new. In January one honest page, broken pages switched off, a backup, the first access rules and the update of the ready-made software parts. The test project, the new core and the link that carries a job into existing group chats (DR-037) wait for gate 3 on 4 March. The most valuable work of January needs no developer: lawyer, companies, driver diaries.

**7. What should we stop developing?**
Ride sharing leftovers, hotel portal, company area, social wall, airport queue with numbers, tax page, demand map, WhatsApp bot, voice and other AI, the second payment provider, three price plans. The list with reasons is in 19-FEATURE-BACKLOG.md, chapter 4.

**8. What would make drivers use Dromos every day?**
Nothing honest will make every driver use it every day. An average Paphos or Limassol taxi is at Larnaca Airport less than once a week in March. Aim at the airport drivers. They come back for one thing: a message that rings only when a job lies on their way home, and that is right every time. One tap says "I'm going back empty". No points, no wall, no badges.

**9. How can we compete with free WhatsApp groups?**
Not against them. Put the link of a job into the group, with the permission of its admin. The link shows whether the job is still free. Then win where a group is weak: one clear winner, old jobs disappear, checked papers, an alert only for your road, a record of who pays whom. Never say "cheaper". The group costs nothing.

**10. How can we become the leading platform in Cyprus?**
Own one thing completely: the way home from Larnaca Airport. When 40 percent of these jobs find a driver for four weeks, open the next direction. Keep the drivers' associations informed from the first month. Code can be copied, Bolt already has a "towards home" filter in other countries (reported). Signed job givers and a record of kept jobs cannot be copied quickly.

**11. How would you acquire the first 500 active drivers?**
I would not aim at 500. Ten by phone in February, 25 on 4 March, 50 on 3 April, about 100 after the first summer (all of these are members with checked papers). Active drivers: between 80 and 350 at the end of 2028 and between 90 and 450 at the end of 2029 (our three paths). Through people: companies with more bookings than cars, talks at the rank, one respected driver per district, a small thank-you for members who bring a colleague. About 20 euros in cash per active driver, 40 at most. 500 drivers with one filled return a month would need 41 jobs a day, 12 percent of all taxi trips on the three routes.

**12. When should we start charging?**
Each driver after two free jobs. Everybody only when three numbers are reached: 60 percent of at least ten jobs a day filled for four weeks, 100 drivers with two filled returns, and 18 of 30 drivers who paid in a test by hand in June 2027. That is 1 October 2027 at the earliest and 1 April 2028 on the expected path. A fee that comes too early costs about ten euros of driver income for each euro it brings (13-MONETIZATION.md, chapter 5).

**13. What could make this business profitable?**
Not size alone. At 9.99 euros only 2.68 euros of each further payer stay for the fixed costs. Three things together could: three filled returns per driver and month instead of 1.3, then a price of 19.99, then companies with many jobs that pay 39 euros. With three filled returns and 19.99 the year 2029 ends with about 5,800 euros instead of a loss of 3,100. If everything works at once, with the drivers of the optimistic path, 16 companies and 20 fleets, it is about 3,000 euros a month before tax for about 1,200 hours of your work a year, 24 a week. That is one modest pay, not a company for investors. The honest gain may be elsewhere: your own agency gets reliable colleagues for transfers it cannot drive.

**14. How could this business expand internationally?**
Not by translating the app. Taxi law ends at every border, so each country is a new legal project. The pattern that fits: an airport, several taxi districts with an own base, and a rule that sends taxis home empty. Greek islands and Malta are ideas to study, nobody has checked them (**Assumption**). Exchanges for chauffeurs exist in London and in France. In Greece, Ireland and Germany we found none for taxi drivers, and Greece seems to have a strict law for taxi platforms (reported, not opened). Conditions: two good summers in Cyprus, a local partner from the trade, and there too the lawyer first.

**15. What would you do differently if you owned Dromos?**
I would close the laptop for a month. Telephone, list, ten drivers, five companies, one direction. I would delete a third of the app and never show the word "coming soon". I would write the stop rule before the first job, and let somebody outside my own agency keep the list. Your own plan said it best: "Until all five boxes are ticked, additional product surface area is premature." (`docs/90-day-validation-plan.md`). It was right. It was not followed.

## Your eight recommendations, one by one

| Your priority | Function | Our verdict | When (full order) | Hours |
|---|---|---|---|---|
| P0 | **Automatic matching of the way home** | Right idea, and the reason to pay later. But not first. It needs fixed places, papers, alerts and enough jobs. With five jobs a day a person with a phone matches better | Months 4 to 6 (DR-072) | 44 to 70 |
| P0 | **Free taxis and jobs apart** | **Agreed, fully.** Two lists, two buttons. A free taxi has no price and cannot be "accepted", because there is no passenger yet | Days 61 to 90 (DR-045, DR-052, DR-053, DR-054) | 80 to 140 |
| P0 | **Alerts on the phone** | **Agreed.** Needed before the app opens for all members. On an iPhone they work only when the app is on the Home Screen, so installing is part of the first meeting. In the trial the phone call does this job | Months 4 to 6 (DR-060, DR-061) | 64 to 104 |
| P0 | **Checked papers and reliability** | **Agreed, and it starts on day one, by hand.** Licence, road use licence with base area, insurance, each with an end date. Reliability means counted facts: jobs kept and jobs cancelled. No stars at the start, five friends can make them | By hand before gate 1 on 2 February, in the app Months 4 to 6 (DR-058, DR-059, DR-063) | 58 to 104 |
| P1 | **Live flight tracking** | Later. Today's page shows invented or old times, so it goes off now. At the start the flight number and a link to the airport page are enough. Bolt already follows flights for booked rides (reported), so it is no reason to join | Months 7 to 12 (DR-096) | 24 to 44 |
| P1 | **Posting by voice** | Much later, perhaps never. Two taps need 4 to 7 seconds, speaking 14 to 21 (calculation). The present reader understood 12 of 40 test messages, 7 of them wrongly. First remove typing: usual routes, "the same again" | DR-075 Months 4 to 6. Voice only with proof (DR-102) | 16 to 28 |
| P1 | **Income and fuel savings** | Income yes, as one message: "You took two jobs. You kept 170 euros." **Fuel savings no.** A filled way home burns the same fuel as an empty one. Show the kilometres that were not driven empty | Months 4 to 6 (DR-082) | 15 to 26 |
| P2 | **Portal for agencies and hotels** | Split it. A simple account for companies that give jobs is **more** urgent than you wrote: without jobs no driver comes. Hotels not in 2027 | Account Months 4 to 6 (DR-064) | 10 to 18 |

**Your travel agency.** You are right, it is the best first source of real jobs. Four conditions: the lawyer says yes to this question in writing, your contracts allow passing a transfer on, only licensed taxis drive, and until question L4 is answered the driver gets the full official fare. It may give at most half of the jobs from 17 February, a third from 3 April, a quarter after six months. Otherwise Dromos looks like the tool of one company, and the others keep their jobs to themselves. Its share is published every month, and somebody else keeps the list.

**The three routes.** Your text says two things: "do all most wanted routes" and "make these routes successful first, then expand". Both are possible at the same time. **Accept** every route in Cyprus from the first day, it costs nothing. **Invite, call and advertise** for one direction only: Larnaca Airport to Limassol and Paphos. Next the way back, if the lawyer says yes to trips that start at a hotel. Then Paphos Airport. From June at the earliest perhaps Larnaca Airport to Ayia Napa and Protaras, the largest stream of all in summer. Splitting ten jobs a day over all routes would leave a driver with nothing to see.

**Your sentence about the biggest challenge** ("getting enough drivers and transfer opportunities active simultaneously") is the most important one of the whole brief. We calculated it: ten cars and ten jobs a day give about three matches, 15 cars and ten jobs about four. With five cars and five jobs a day the six busiest hours fill 35 instead of 19 percent of the jobs, but only if the free cars come in these hours too (calculation). So start narrow in place **and** in time.

## Your final objective: ten answers

| You want to understand | Answer |
|---|---|
| **What I have today** | A fast, modern website with a good idea and a clear promise. One account, no driver, no job. A technical base that can stay |
| **What is missing** | The middle of the product (see, take, finish a job), checked papers, alerts, the legal texts, a backup, tests of the whole way, and companies that give jobs |
| **What is wrong** | Four price lists and a commission of 15 percent beside "no commission". Invented flight times. A price limit that is no law and refuses the official fare. A verified badge that comes with a payment. A numbered airport queue. Access rules that must be tightened |
| **What is unnecessary** | Hotel portal, company area, social wall, tax page, demand map, bot, voice, second payment provider. 24 of 43 pages do not work, most of them are not needed |
| **What must be improved** | One path from "I see a job" to "finished". Two clear amounts. Buttons for thumbs in the sun. Greek and English without mixture |
| **What will generate revenue** | Drivers, after two free jobs: 9.99 euros for 30 days that start with a job. Later companies that give many jobs. Not advertising, not commission, not hotels |
| **What will attract drivers** | One true sentence at the rank: "You drive home from Larnaca empty. When a colleague has a job on your road, you get one message. It costs nothing until it has worked twice." |
| **What will retain drivers** | A second job within two weeks, payment on the day that was promised, and a consequence for people who do not come |
| **What will differentiate us** | No passengers of our own, no commission, no money in our hands, checked papers, and the way home. No exchange like this was found in Cyprus (reported) |
| **What will make this business valuable** | Signed companies that give jobs every week, and a record of kept jobs that nobody else has. Code alone is worth little |

## What happens next

Nothing is built without your yes. The next step is small: the parts A1, A2, A3 and A5 of [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md) and the update of the ready-made software parts, together 36 to 74 hours. In the same week you send the letter to the lawyer. Everything after that depends on answers that no developer can give.
