# 20 Launch checklist: five lists, and nobody skips a line

*Evidence basis, 24 December 2026: findings, tests and legal notes of this audit. Dates assume a start on 4 January 2027. If the lawyer answers later, all dates move with the answer.*

## Short summary for the founder

**Is DROMOS ready for real drivers today? No.** A driver cannot be approved, cannot open a job and cannot take one. The texts that the law asks for are missing. Nobody knows yet whether the way home from another district is allowed.

**Is it ready for paid subscriptions? No.** No price table is right, no payment way works, and no driver has had a benefit yet.

**What matters most**

1. Five steps lead to the launch: phone trial, trial version of the app, app for all members, payment test, commercial launch. Each step has its own list.
2. **A list is passed when every line has a date and a name.** "Almost" means no.
3. The phone trial needs no app. It needs a written yes, signed companies and checked papers. L1 to L18 are the questions to the lawyer (10-COMPLIANCE.md, chapter 22).

**What to do first:** list 0. It takes one to two hours and only you can do it.

| Step | Earliest date | Who joins | List |
|---|---|---|---|
| Phone trial | 3 February 2027 | 10 drivers, 3 to 5 companies | 1 |
| Trial version of the app, only in the full order (IMPLEMENTATION-PLAN.md, chapter 6) | Mid February | 5 to 10 drivers whom you know, later up to 15 | 2 |
| App for all members | End of April to mid June, in the small order about end of July | 50 members, then more | 3 |
| Payment test by hand | June | The first 30 drivers with two filled returns | 4 |
| Commercial launch: registration open for everybody | Last quarter of 2027 | Everybody with valid papers | 5, part A |
| Commercial launch: fee for everybody | 1 October 2027 at the earliest, 1 April 2028 on the expected path | Every driver after two free jobs | 5, part B |

## List 0. Today, only you, one to two hours

| No. | Look here | Good | If not |
|---|---|---|---|
| 1 | GitHub, repository, Settings, General, Danger Zone, "Change visibility" | Private | Switch it. Nobody outside needs the code (DR-002). Later the developer tries one small, tested change: from a private repository Vercel publishes only changes of people who have access to the Vercel project, on the free plan only yours (reported). That is not your work today. In a private repository the protection of `main` needs GitHub Pro, about 4 euros a month (reported). Take it when a developer starts |
| 2 | Vercel, team settings, use of your content for AI training | Off | Switch it off. On the free plan it is on since March 2026, and switching it off works only for the future (reported, 10-COMPLIANCE.md, chapter 9) |
| 3 | Supabase, Settings, API Keys, and Vercel, Settings, Environment Variables | Both values are of the new kind: they begin with sb_publishable_ and sb_secret_ | Tell the developer only "old kind" or "new kind". Never copy a key into a message (DR-006) |
| 4 | Supabase, Authentication, SMTP settings | Your own mail service | Drivers outside your team get no mail (DR-015) |
| 5 | Register once with an address that does not belong to your team | Mail within a minute, and the link opens your site | See number 4 and 6 |
| 6 | Supabase, Authentication, URL Configuration | The address of your live site | Correct it |
| 7 | The mailbox for questions | You read it every day | The private part says what to change. Give it to the developer |
| 8 | Member lists and second factor (a code from an app on your phone) at GitHub, Vercel, Supabase, mailbox, domain company | You and one trusted person, both with a second factor | Switch it on, print the recovery codes |
| 9 | Billing pages of Vercel and Supabase | You know plan and limit | About 42 euros a month for both paid plans, see 12-INFRASTRUCTURE.md (DR-007) |

**One rule from today:** nobody uploads to `main` and nobody presses "Merge" without a test. Whatever lands there is online about a minute later. That includes the update proposals that GitHub makes by itself. The four old ones were closed on 25 December without a merge, and that was right. One of them was a new main version of the framework. The updates themselves come as one tested change (DR-017).

## List 1. Before the first real job by phone (gate 1, 2 February)

**Law and papers**

- [ ] The lawyer has said yes in writing: a taxi may take the booked trip home (L1, at least from an airport), a job may be passed on to another licence holder (L2), and a closed board is allowed under the advertising ban (L3). Allowed trips are written as a list.
- [ ] The lawyer has said yes to matching by phone by one person. In all these answers "probably" or "with some risk" is not a yes.
- [ ] You have talked to three Larnaca drivers, to the drivers' federation and to its committee in Larnaca.
- [ ] The same questions are with the Licensing Authority.
- [ ] The accountant has said whether a yearly report to the tax office is needed. If yes, Dromos is registered for it before the first job (10-COMPLIANCE.md, C13.4). Drivers are told **before** they join.
- [ ] It is written down who runs DROMOS: name, address, phone, legal form. The rights to the code are transferred in writing, and the name was searched in the trademark registers before anything is printed (DR-012).
- [ ] The insurance broker has confirmed in writing that a passed-on trip is covered.

**Companies and jobs**

- [ ] Five companies have signed the two pages (DR-021): payment day, cancellation, "my contracts allow it" and customer protection. The text: [appendix/02-HOUSE-RULES.md](appendix/02-HOUSE-RULES.md), chapter 2.
- [ ] The house rules and the two pages exist in Greek, and a native speaker has read them.
- [ ] Each company has said yes or no to this question: may we keep the wording of your booking messages for a test, after names, phone numbers and plates were replaced (15-AI-AUTOMATION.md, chapter 7)? A no does not stop the trial.
- [ ] Together they would give five jobs a day, counted from real lists of the last weeks. With three or four jobs a day: start with ten drivers and look for more companies. With fewer: do not start, count again in April.
- [ ] The count at the airport showed at least 30 taxis a day to Limassol and Paphos, and the airport drivers of the diaries had on average at least one empty way home over 50 km a week (tests 1 and 2 in [appendix/14-TWELVE-TESTS.md](appendix/14-TWELVE-TESTS.md)). Fewer taxis: start in April. Fewer empty ways home: one direction is too small, start test 11.
- [ ] Your own agency gives jobs only after the lawyer's yes to this question. Until question L4 is answered it pays the full official fare.
- [ ] The customer was told who drives and agreed. The document for booked airport pick-ups is ready, with the details that the notice of the authority asks for (10-COMPLIANCE.md, section 2, line C2.3).

**Drivers**

- [ ] Ten drivers with their base in Paphos or Limassol, from both towns, who were at Larnaca Airport at least four times in the last 14 days. A Larnaca taxi does not count here: for it the trip to Paphos is no way home.
- [ ] A person has seen, for each driver and car: professional licence, road use licence with class and base area, insurance, end dates. A list shows numbers, end dates, who checked and when. If somebody else holds the road use licence, this name is on the list, and the driver has signed: "I am allowed to use this car and this licence" (10-COMPLIANCE.md, R1.4).
- [ ] Each driver has a short note about the data that is kept, has signed the house rules, and has agreed in writing to the message at 19:00.

**The daily routine**

- [ ] One person keeps the list, every day of the week, and a deputy is named. Neither of them works for your travel agency.
- [ ] Fixed times: jobs until 14:00, one message for each base area at 19:00 with fare and amount, "taken" or "not taken" to every company at 20:00, a call after every job.
- [ ] A second person decides when your agency is part of a dispute.
- [ ] The start page is honest: planned, not open, one number to call. Below the form stand who runs Dromos and the short data note (DR-011).
- [ ] The stop rule of gate 4 is signed by you, today and not in April.

## List 2. Before known drivers use the repaired app (from mid February)

*Only for drivers whom you know in person. The version is not made for strangers.*

**Founder**

- [ ] List 0 and list 1 are done.
- [ ] Nine rules of the repaired core are decided (IMPLEMENTATION-PLAN.md).
- [ ] The lawyer has answered L7, L8 and L18 and has read the texts.
- [ ] Privacy notice, terms, house rules and the page for passengers are online in Greek and English, and the acceptance is stored (DR-028).
- [ ] No screen names a "legal cap" or suggests a price, and every job says who pays whom (DR-027).
- [ ] Both paid plans are active, and the server answers from Dublin (DR-007).
- [ ] Three papers exist with one page each: which data you keep and why (record of processing), which risks this has for people (impact assessment), and what you do when data gets out (incident plan). The data contracts of the service companies lie in one folder (10-COMPLIANCE.md, chapter 9, DR-041).
- [ ] You approved a test driver yourself, saw both photos, and withdrew the approval again.
- [ ] You delete no account yourself during the trial. A wish to leave is written down. When the agreed jobs are done, the developer closes the account by hand within 30 days: block the sign-in, empty name, phone, car and papers, keep the jobs and the record (09-SECURITY-PRIVACY.md, chapter 7.2). The prepared function belongs to the new listing model and is not in this version. The developer also deletes by hand what reaches the end of its period, for example names and numbers of passengers at the latest 30 days after the trip, until this runs by itself (DR-081).
- [ ] You and the developer have read the smaller open points of this version in the private annex and accepted them. They are the reason why nobody else is invited.

**Developer**

- [ ] The backup was restored once into an empty project, and somebody signed in there (DR-008).
- [ ] An empty database built from the repository shows no difference to production (DR-013).
- [ ] The repair was installed with the one prepared file of the private annex, everything or nothing, and the check after it gave the expected answers.
- [ ] The permission test shows for no role more rights than planned. 18 results are tighter, with the new model 34. That is wanted.
- [ ] All ready-made software parts are updated and the small security release is in (DR-017, DR-018). The next main version of the framework (DR-032) is in too. Only for the trial version of the full order may it follow directly after the go-live, in the same week. After each of these steps every page was opened once on the test copy.
- [ ] Two test drivers go the whole way on two phones: register, approve, post, accept, write, start, finish.
- [ ] 50 taps at the same moment give one winner in 50 of 50 rounds.
- [ ] A photo of driver A cannot be opened by driver B, tested with the real storage.
- [ ] Pages that cannot work answer "not found" (DR-009).
- [ ] A test error reaches two phones within five minutes, a stopped database within ten (DR-031).
- [ ] The way back was practised once.

**Known and accepted for this trial:** no alerts on a locked phone, no Russian, no automatic matching, an administrator may have to close a job by hand.

## List 3. Before the app opens for all members (app gate)

**First of all**

- [ ] Every line of list 2 is ticked, also when you ordered small and there was no trial version. Only the lines about the repair itself fall away then.

**Core and data**

- [ ] The 31 tests and the seven further ones of 16-TESTING-PLAN.md, chapter 8, pass on the test copy, started by hand. Today 3 of the 31 pass, with the prepared repair 19. Each work package brings its own tests. One exception: D2, closing an account that still has a job. Until DR-081 is done, the developer closes an account by hand on your word, after its agreed jobs are finished: start the prepared function, delete the stored photos, empty the sign-in record. There is no screen for it yet. Never delete a person in Supabase (09-SECURITY-PRIVACY.md, chapter 7.2). That the tests run by themselves on every change comes later (DR-083).
- [ ] All 346 steps of the database tests and the test list in appendix/07-endpoints.md (list 6) pass on a fresh copy, and a second person has read every access rule.
- [ ] All five situations can be published. Every job says who pays whom, how much and when.
- [ ] A listing ends by itself. No expired job is visible.
- [ ] Double taps, lost signal, midnight and the clock change were tested on real phones.

**Trust and law**

- [ ] Nobody without valid papers can post or take a job. An expired paper takes the car offline the same day (DR-058).
- [ ] No list and no alert shows a trip that the base area rule forbids.
- [ ] Suspend, block, report and objection work, and each decision has a reason and an entry (DR-063).
- [ ] An administrator needs a second factor to open the office. A driver who forgot the password sets a new one alone (DR-062). The limits per person are switched on (DR-065).
- [ ] One outside person has agreed to read objections. This person is neither a competitor nor a relative (09-SECURITY-PRIVACY.md, chapter 3.9).
- [ ] Besides the job giver, only the driver of the job sees name and phone of the passenger, from the agreement until 24 hours after the trip. One administrator sees them only while a problem is open.
- [ ] The passenger was told who drives. The voucher for booked airport pick-ups exists.
- [ ] The folder with contracts of all companies that process data is complete.
- [ ] Incident plan practised once, contacts printed (DR-068).

**Speed and reach**

- [ ] An agreed job reaches a locked Android phone and an installed iPhone app within 60 seconds.
- [ ] 20 test jobs were seen by a second driver within 10 seconds, one winner in 100 of 100 tests.
- [ ] First job on the screen within 2 seconds on slow 4G, with 10 and with 1,000 open jobs.
- [ ] Greek and English complete, no mixture on a screen. A driver read every Greek text.

**Drivers tried it**

- [ ] Usability test with five drivers, in the sun, phone in a holder, car parked: 4 of 5 finish each task without help. The nine tasks and a sheet to print: [appendix/05-DRIVER-TEST.md](appendix/05-DRIVER-TEST.md) (DR-069). The marks for the new registration, the saved routes and the landing page count only when these parts are built.
- [ ] Every driver has installed the app with your help and has received one test alert.

**The market says yes**

- [ ] Gate 4 of 3 April was passed: 6 jobs a day, 25 percent filled, 10 filled returns a week, 10 drivers with two or more in 30 days, own agency at most one third. At most two filled returns of the same two people count per week.

## List 4. Before the first invoice by hand (June)

- [ ] 30 drivers had at least two filled returns each. The first 30 are asked, not the friendliest 30.
- [ ] The price was announced 30 days before: 9.99 euros as the final price for 30 days that start with a job. Nothing renews by itself. The words "including VAT" stand there only after the VAT registration.
- [ ] The accountant has decided about VAT registration. The limit is 15,600 euros of taxable sales in twelve months (reported).
- [ ] Invoice with name, address, number and VAT line, or the sentence that no VAT is charged. Sent by the accountant, paid by bank transfer.
- [ ] Terms contain price, end and refund. No text promises an income. The lawyer has answered the third letter: is a pass that starts with a job a flat fee (L16), and do the rules for platform work reach your drivers (L17)?
- [ ] Two offers for the insurance of the company are there (10-COMPLIANCE.md, R7.2).
- [ ] Who does not pay takes no new job for 30 days, but keeps looking, posting and giving jobs for free. Safety and papers never cost money.
- [ ] Success is written down before: 18 or more of 30 pay, go on. 10 to 17, change one thing and repeat. 9 or fewer, build no payment software. The test is strict: even if 60 of 100 drivers would pay in truth, it is passed in only 58 of 100 cases (calculated). So 10 to 17 payers are not a no.

## List 5. Before the commercial launch (after one full summer)

**Part A. Registration open for everybody (launch gate)**

- [ ] At least 40 drivers had two or more filled returns in August, 16 jobs a day, half of them filled.
- [ ] A stranger can register, be approved, find a job and finish it without a phone call (DR-084).
- [ ] The tests run by themselves on every change, and one short journey runs after each release (DR-083).
- [ ] "Show my data" and "Delete my account" work, also with a finished job, and old data is deleted by itself every night (DR-081).
- [ ] The founder does the daily work without a developer (DR-086).
- [ ] The weekly figures come from the app and match a hand count of one month (DR-073).
- [ ] Trademark search done, name decided.
- [ ] A second person can run the service for two weeks.
- [ ] Costs and income of the last three months are written next to 18-FINANCIAL-PROJECTIONS.md.

**Part B. Fee for everybody (own decision, own numbers)**

- [ ] 60 percent of at least ten jobs a day were filled for four weeks. 100 drivers had two filled returns. The payment test of list 4 was passed.
- [ ] The start lies between April and October, and every driver was told 30 days before.
- [ ] Page, payment link and invoice show the same price (DR-091).
- [ ] Every way a payment can go was tried: first payment, second pass, given back after a cancelled job (DR-091, DR-106, DR-092). "Card refused" and "same message twice" are tried when the automatic card payment comes (DR-107).
- [ ] An outside person or company has tested the security on the test copy, with a written order and invented data. No serious finding is open (09-SECURITY-PRIVACY.md, chapter 10.5, about 2,000 euros plus VAT, DR-093).
- [ ] Payment changes nothing at the sign "papers checked", at the place in the list and at the time of an alert.

## Going live, step by step

Used in the full order for the repaired core in February, and in both orders for every later change of the database. The switch to the new model has its own steps (08-DATABASE-AUDIT.md, chapter 15.3).

1. Wake the database if it sleeps. Make a backup and restore it once.
2. Bring the change into the test project and connect a preview page to it.
3. Run all checks there. Walk through the path yourself with two phones, a real e-mail and a real photo.
4. Give your written yes for this release. Then, in a quiet hour, run the check before the change on production. It only reads. For the repair the answers must be as written in the private annex.
5. Run the database change. It runs as a whole or not at all.
6. Directly after it switch the tested app version live. Database and app belong together: with only one half, up to seven pages stop.
7. Walk through the path with two test accounts, remove them, look at errors after 15 minutes, one hour and one day.
8. Small fault: correct it. Serious fault: go back to the previous app version, the database stays as it is. Only after the repair also run the way-back files at once, and then the first package of access rules again. After the switch to the new model the way back is the copy from before, but only until two test drivers have finished their journey (08-DATABASE-AUDIT.md, chapter 15.3).

**Never** on a Friday afternoon, on a Saturday in summer, or in the two nights of the clock change (28 March and 31 October 2027).

## When something goes wrong

| What | First step | Then |
|---|---|---|
| Danger for a person, accident | **Call 112.** The app comes later | Stop the trial until the lawyer has looked at it |
| Driver does not come | Call the driver, then the job giver. The job giver calls another taxi | Write it down. DROMOS sends no car and pays no trip |
| Two drivers say "it is my job" | The history of the job decides, not the louder voice | Report the case to the developer the same day |
| Somebody sees data of other people | Switch the page off. The smallest switch that works | Incident plan, 72 hours for the authority (appendix/09-INCIDENT-PLAN.md) |
| The site is down | Look at the alarm message. Matching goes on by phone | Previous version, search later |
| An authority says no | Stop at once, for all jobs of this kind | Lawyer. Plan B in 02-BUSINESS-MODEL.md, chapter 7, only when the "no" is about the way home (L1) |
| Quarrel with other drivers, or a check by the police at the airport | The driver stays calm, shows licence and pick-up paper, and does not argue. Danger: 112 | No more airport jobs on this day. Write it down and call the lawyer before the next one |
| The person who keeps the list is ill | The deputy takes over, at the same hours | No deputy: tell every company before 14:00 that no job can be taken tomorrow |

## Every Monday, 15 minutes

Jobs given, share filled, filled returns, companies that gave something, new airport drivers, cancellations after the agreement, share of your own agency. Write one sentence: what do we change this week? The formulas are in 07-BACKEND-AUDIT.md, chapter 12.6.

## What this checklist cannot tell you

| Open point | Who can settle it |
|---|---|
| The answers of the lawyer, the authority, the broker and the accountant | They, in writing |
| Whether real e-mail, photo storage, live updates and alerts work on real phones | One run in the test project. In this audit they were replaced by local stand-ins |
| The setting of your sign-in service and of your billing | You, with list 0 |
