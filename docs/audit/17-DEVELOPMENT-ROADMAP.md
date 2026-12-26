# 17 Development roadmap: twelve months, five gates

*Evidence basis, 24 December 2026: the 247 findings of this audit, commit 4684151. Hours and dates are **estimates** for one experienced human developer. Costs use 60 euros an hour, an **Assumption** inside the reported range of 45 to 85. **Euros for developer hours are without VAT.** With 19 percent on top, the app for all members costs 27,500 to 47,800 instead of 23,100 to 40,200. Only the sums "all costs until 4 March" in chapter 3 contain VAT. The start on Monday, 4 January 2027 is an **Assumption** too.*

## Short summary for the founder

**State.** The app cannot be used by drivers today. A repair of the core is written and tested in a copy. A version for drivers you do not know personally is a much larger piece of work.

**What matters most**

1. **The first real test needs a telephone and a list, not an app.** It can start on 3 February, if the lawyer says yes in writing.
2. **The large bill comes after the proof.** Until 4 March we advise the small order, 36 to 74 developer hours (chapter 3). This roadmap shows the full order, 189 to 360 hours. In the small order only chapter 4, the update of the ready-made software parts (DR-017) and your own work belong to the time until 4 March. The version for all members costs 385 to 670 hours more. After the small order the work that waited comes on top: 123 to 234 hours, 7,400 to 14,000 euros. You order both only when the phone trial worked.
3. **Five gates with numbers** decide about going on. They are written before the start, so that nobody can talk them away later.

**What to do first**

1. This week: take the decisions of chapter 11, make the repository private, switch off AI training at Vercel, send the letter to the lawyer. Ask three developers for an offer, and look for the second person who reads the access rules.
2. By 10 January: one honest start page, no registration, backup, first access rules. By 18 January at the latest: broken pages switched off.
3. In January: 20 driver diaries, 10 talks with companies. With the letters this takes 110 to 164 hours of your own time until 2 February, 26 to 38 a week. With only 25 hours a week gate 1 moves to a day between 4 and 19 February.

| Key number | Value |
|---|---|
| Developer until gate 3, 4 March | Small order, our advice: 36 to 74 hours, 2,200 to 4,400 euros. Full order: 189 to 360 hours, 11,300 to 21,600 euros |
| Developer for the version for all members | 385 to 670 hours, 23,100 to 40,200 euros |
| Developer for the whole first year | 1,011 to 1,793 hours, 60,700 to 107,600 euros |
| App open for all members | Small order, our advice: about end of July with one developer. Full order: end of April with two developers from 5 March, mid June with one |
| Income in the same year | Almost none. See 18-FINANCIAL-PROJECTIONS.md |

**What we do not know.** Whether the way home from another district is legal for a booked trip. How many jobs companies really give away. How many free cars stand at Larnaca Airport. January gives first answers for a few thousand euros. The proof comes only with real jobs, in a first form on 4 March, a stronger one on 3 April.

## 1. How to read this plan

- **One package per finding.** All 247 findings are closed by 107 packages, each finding by exactly one. A script checks this. So no hour is counted twice.
- **Priorities.** P0 blocks safe or reliable operation. P1 must be done before the commercial launch. P2 is a high-value improvement, P3 is useful, P4 is for the future. The packages under "Later" are P4 and the automatic card payment is P2, although some of their findings are P1: these functions are switched off in the first week. The findings become important on the day somebody wants the function back.
- **Every package in full**, with steps, acceptance criteria and sources, stands in `PRIORITIZED-TASKS.csv`. The tables here show the first acceptance criterion only.
- **Hours** contain tests and corrections. They do not contain the search for a developer, holidays and illness.
- **Words.** Gate, filled return, airport driver, checked driver and L1 to L18 are explained at the start of MASTER-AUDIT-REPORT.md.
- The two bridges to other documents: what may go live when is in 20-LAUNCH-CHECKLIST.md. How the prepared repair comes in is in IMPLEMENTATION-PLAN.md.

## 2. The year on one page

| Until | Goal | Developer hours | Euros | Your hours | Gate at the end |
|---|---|---|---|---|---|
| **Day 7**, 10 January | Nothing dangerous, nothing untrue | 32 to 64 | 1,900 to 3,800 | 10.5 to 19 | |
| **Day 14**, 17 January | Solid ground for every later change | 40 to 78 | 2,400 to 4,700 | 5.5 to 11 | |
| **Day 30**, 2 February | One complete job works. The market is measured | 81 to 150 | 4,900 to 9,000 | 94 to 134 | **Gate 1** |
| **Day 60**, 4 March | Real jobs by phone | 36 to 68 | 2,200 to 4,100 | 71 to 97 | **Gate 3** (gate 2 on 17 February) |
| **Day 90**, 3 April | 50 members. The new core of the app | 216 to 376 | 13,000 to 22,600 | 91 to 112 | **Gate 4**, stop rule |
| **Month 6**, 3 July | The app is open for all members. Matching helps | 386 to 673 | 23,200 to 40,400 | 23 to 39 | App gate, **gate 5** |
| **Month 12**, 31 December | Commercial launch after one full summer | 220 to 384 | 13,200 to 23,000 | 13 to 24 | Launch gate |

```mermaid
flowchart LR
  A["4 January: start<br/>safe and honest"] --> G1{"Gate 1<br/>2 February<br/>law and jobs?"}
  G1 -->|no| B["Wait, plan B<br/>or stop"]
  G1 -->|yes| P["Phone trial<br/>10 drivers"]
  P --> G3{"Gate 3<br/>4 March<br/>6 filled returns?"}
  G3 -->|no| B
  G3 -->|"yes: order<br/>the large part"| C["New core,<br/>50 members"]
  C --> G4{"Gate 4<br/>3 April<br/>stop rule"}
  G4 -->|no| B
  G4 -->|yes| D["App opens for<br/>all members"]
  D --> G5{"Gate 5<br/>31 May"}
  G5 -->|yes| E["Second direction,<br/>payment test by hand"]
  E --> L["Launch after<br/>one full summer"]
```

The picture shows the full order with two developers. With one developer (about mid June) and in the small order (about end of July) the app opens after gate 5.

## 3. Can this be done in the time?

One developer has about 35 productive hours a week, in the first week about 28, because 6 January is a holiday. So the 32 to 64 hours of the first week end between 11 and 18 January, with the middle estimate on 13 January. The honest page, the backup and the access rules come first. Planned hours in sum, against what is possible:

| Until | Planned, in sum | Possible | Verdict |
|---|---|---|---|
| Day 30 | 153 to 292 | 150 with one developer | Only with the low estimate. Middle estimate: ready in mid February. The phone trial does not wait for it |
| Day 60 | 189 to 360 | 300 with one developer | Fits with the middle estimate |
| Day 90 | 405 to 736 | 450 with one, 600 with two from 5 March | Fits only with two |
| Month 6 | 791 to 1,409 | 900 with one, about 1,200 with two until the app opens | Fits only with two until the end of April |

A developer with 20 hours a week has about 170 hours until day 60, fewer than the lowest estimate of 189 (**Calculation**). With part-time help order only the first week and the update of the ready-made software parts, and decide about the rest at gate 3.

**Who builds? Your decision at gate 3.** The table shows the full order. After the small order 7,400 to 14,000 euros come on top, and with one developer the app opens about end of July.

| Way | App open for all members | Cost until then, from 5 March | Remark |
|---|---|---|---|
| Two hired developers | About end of April (mid April to mid May) | 23,100 to 40,200 euros | Before the season. Two people must be found in time |
| One hired developer | About mid June (end of May to mid July) | The same | The app comes in the middle of the season |
| You with an AI coding assistant, and an experienced developer who checks one day a week | Not known | About 480 euros a week for the check (**Assumption**: 8 hours at 60 euros), plus your time | Your code shows that you worked like this. It also shows what happens without tests and without a second pair of eyes: nobody could take a job, and nobody noticed |

**Recommendation:** before 4 March order only the first week and the update of the ready-made software parts. The phone trial does not need more. All costs until 4 March are then about 9,100 instead of 32,600 euros (8,600 without the update), and the app for all members comes about six weeks later (IMPLEMENTATION-PLAN.md, chapter 6). Build the repair in January only when you do it yourself in the third way, somebody checks every week, and you really have the hours: 46 to 58 a week, 20 for building and 26 to 38 for lawyer, companies and drivers. At gate 3 decide who builds, with the numbers of the trial. The difference is saved only if you stop. If you go on, most of it comes later. Whoever builds: no change of access rules, payments or personal data goes live without the check of a second, experienced person.

## 4. Days 1 to 7: nothing dangerous, nothing untrue

**Objectives.** Nobody can be harmed by the live app. Every sentence on the public pages is true. The lawyer has the questions.

| Task | Priority | What | Developer hours | Needs | Done when |
|---|---|---|---|---|---|
| DR-001 | P0 | Take the open decisions of this audit | Founder 2 to 4 | - | Every line has an answer and a date. |
| DR-002 | P1 | Make the code repository private and protect all accounts | Founder 1 to 2 | - | Somebody who is not signed in sees "not found" at the repository address. |
| DR-003 | P0 | Send the legal questions that decide about the product | Founder 7 to 12 | - | The letter is sent by 8 January. Written answers to L1, L2, L3 and to matching by phone are on file before gate 1. |
| DR-004 | P0 | Save a copy of the database and install the first package of access rules | 3 to 6 | - | The access test gives the expected answer for a visitor, a new account, two drivers and an administrator. |
| DR-005 | P1 | Service addresses refuse by default | 2 to 4 | - | With all settings empty, every service address refuses. |
| DR-006 | P1 | Check the keys of the database and replace old ones | 1 to 3 | - | Both values are of the new kind. |
| DR-007 | P0 | Paid database and hosting plan, server region Dublin, spending limit | 2 to 4<br>Founder 0.5 to 1 | - | The database plan has no pausing. |
| DR-008 | P0 | Backup every night and one restore that worked | 5 to 9 | DR-007 | A restore into an empty project ends with "All control numbers are the same": tables, rows, access rules and table rights. |
| DR-009 | P0 | Switch off every page that cannot work | 6 to 12 | - | An automatic walk through all menus reaches only pages that work. |
| DR-010 | P1 | Remove buttons, switches and forms without a function, and repair Sign Out | 6 to 12 | - | A script taps every button on every page: it changes the screen, sends a request, or is not there. |
| DR-011 | P0 | One honest start page: registration closed, a number to call back, nothing untrue | 7 to 14 | - | A visitor can leave a number in under a minute and is called back by a person. |

- **Needs:** your access to GitHub, hosting, database and domain. Your yes to about 42 euros a month for two paid plans.
- **Hours and cost:** developer 32 to 64 hours, 1,900 to 3,800 euros. You 10.5 to 19 hours. Lawyer 1,000 to 2,500 euros plus VAT, 600 to 1,500 more if the three added questions take an hour each. The check of the draft texts costs extra, we found no price.
- **Benefit:** interested drivers can leave a number instead of meeting an error. Three legal risks are gone: untrue promises, invented flight times, a numbered airport queue.
- **Accepted when:** an automatic walk through all menus reaches only pages that work, the access test passes for all roles, and the letter is sent.

## 5. Days 8 to 14: solid ground

**Objectives.** Every later change can be tried, tested and taken back.

| Task | Priority | What | Developer hours | Needs | Done when |
|---|---|---|---|---|---|
| DR-012 | P1 | Fix the operator, the owner of the code and the name | Founder 5 to 10 | - | Company data for the site is complete. |
| DR-013 | P0 | One proven starting point for the database | 12 to 24 | DR-002, DR-004, DR-008 | An empty database built from the repository shows 0 differences to production (406 objects and 98 rules before DR-004, other numbers after it). |
| DR-014 | P1 | A place to try changes: test project and preview pages | 6 to 10 | DR-013 | A preview of a change opens with the test database and cannot reach production data. |
| DR-015 | P0 | Own domain, one address per purpose, and mails that arrive | 5 to 10<br>Founder 0.5 to 1 | DR-014 | In the test project a new account with a Gmail, an Outlook and a Cypriot address gets the mail within one minute, not in the spam folder. |
| DR-016 | P2 | One command that runs all tests | 2 to 4 | - | npm test runs all 17 files and fails when one check fails. |
| DR-017 | P1 | Bring all packages to safe versions | 4 to 10 | - | npm audit shows no critical and no high entry. |
| DR-018 | P1 | Small security release | 8 to 14 | DR-017 | A header scan of five pages shows all headers. |
| DR-019 | P2 | Keep keys out of the code and private files out of the repository | 3 to 6 | DR-002 | A test change with a dummy key is stopped by GitHub or by the check. |

- **Needs:** the paid plans and a restored backup.
- **Hours and cost:** developer 40 to 78 hours, 2,400 to 4,700 euros. You 5.5 to 11 hours, plus the interviews that start this week.
- **Benefit:** a developer can work without fear of breaking production. Drivers get their mails.
- **Accepted when:** an empty database built from the repository shows no difference to production, and a preview page works with invented data only.

## 6. Days 15 to 30: one complete job works, the market is measured

**Objectives.** Register, approve, post, accept, talk, start, finish: the whole way works in the app. You know how many free cars and jobs exist.

| Task | Priority | What | Developer hours | Needs | Done when |
|---|---|---|---|---|---|
| DR-020 | P0 | Measure the unknown numbers: diaries, counts, talks, own contracts | Founder 60 to 80 | - | 20 diaries, the counts and 10 company talks are written down by 1 February. |
| DR-021 | P0 | Win five job givers and sign the two pages | Founder 27 to 43 | DR-003 | The lawyer has checked both pages. |
| DR-022 | P0 | Read the prepared repair and settle its rules | 5 to 8<br>Founder 1 to 2 | DR-014, DR-001 | Each rule has a yes or a change. |
| DR-023 | P0 | Bring the repair into the test project in five small parts | 8 to 12 | DR-022 | Two test drivers go the whole way on two phones. |
| DR-024 | P0 | Turn the trial checks into lasting tests | 8 to 14 | DR-023, DR-016 | All three run with one command against the local copy and fail on the present code. |
| DR-025 | P2 | Try the core path with real mail, real photos, live updates and two phones | 6 to 12<br>Founder 1 to 2 | DR-023, DR-015 | The whole way works on one iPhone and one Android phone. |
| DR-026 | P0 | Office: see a job, close it, withdraw an approval | 5 to 10 | DR-023 | The founder finds a job, closes it with a reason and withdraws an approval without a developer. |
| DR-027 | P0 | No price limits, no suggested price, and the question "Who pays whom?" | 9 to 17 | DR-023 | A job with the official fare can be saved. |
| DR-028 | P0 | Company page, privacy notice and terms, accepted at registration | 12 to 21<br>Founder 3 to 5 | DR-012, DR-003 | All pages link to the three texts. |
| DR-029 | P1 | Licence photos: private place, short links, deletion | 5 to 10 | DR-023 | A test licence is uploaded, checked and deleted. |
| DR-030 | P1 | Small corrections before the first driver comes | 4 to 9 | - | All seven tested spellings of one phone number are stored in one form: +357 and eight digits. |
| DR-031 | P1 | Somebody is told when something breaks, and failure pages repair themselves | 10 to 18 | - | A test error arrives as an alert within five minutes. |
| DR-032 | P1 | Bring the framework to its next main version (Next.js 16) | 6 to 14 | DR-017, DR-024 | Production runs on version 16.2 or newer. |
| DR-033 | P1 | Rehearse the release and the way back, then go live | 3 to 5<br>Founder 1 | DR-025, DR-026, DR-027, DR-028, DR-029, DR-030, DR-031, DR-008 | Less than five minutes between both halves. |
| DR-034 | P0 | Gate 1, 2 February: may the phone trial start? | Founder 1 | DR-001, DR-003, DR-011, DR-012, DR-020, DR-021 | Lawyer says yes in writing to L1, at least to the way home from an airport (L1 a), to L2, L3 and to matching by phone. The paper for a booked airport pick-up is ready. |

- **Needs:** the test project, the backup, your decisions about the nine rules (IMPLEMENTATION-PLAN.md), company data for the legal pages.
- **Hours and cost:** developer 81 to 150 hours, 4,900 to 9,000 euros. You 94 to 134 hours. Tests in the field about 800 euros, agreement 200 to 1,000 euros. The second letter to the lawyer, after the yes, 2,000 to 5,000 euros plus VAT (in the small order after gate 3).
- **Benefit:** the largest unknowns of the business are measured. A version exists that you can show to drivers and companies.
- **Accepted when:** two test drivers go the whole way on two phones, 50 taps at the same moment give one winner, and gate 1 is decided in writing.
- **If time is short:** the phone trial goes first, the app can follow. The framework update must be done by mid February at the latest when drivers use the app. In the small order (IMPLEMENTATION-PLAN.md, chapter 6) it is the first work after gate 3.

## 7. Days 31 to 60: real jobs by phone

**Objectives.** Real companies, real drivers, real trips. The developer only corrects and prepares.

| Task | Priority | What | Developer hours | Needs | Done when |
|---|---|---|---|---|---|
| DR-035 | P0 | Phone trial: 10 drivers, 3 to 5 companies, 30 days | Founder 60 to 75 | DR-034 | 6 filled returns by 4 March. At most two of the same two people in a week count. |
| DR-036 | P1 | Look after the trial and remove the replaced files | 8 to 15 | DR-033 | Each reported fault has an answer within two days. |
| DR-037 | P1 | Share a job into the group, and come back to it after the login | 6 to 12 | DR-018, DR-033 | The link opens without a login and shows the live state. |
| DR-038 | P2 | Search basics: one address, own titles, languages, real site map | 4 to 8 | DR-015, DR-011 | Each public page has its own title and description in each language. |
| DR-039 | P1 | No release without checks | 12 to 21 | DR-016, DR-014 | A change with a failing test cannot be released. |
| DR-040 | P1 | Documents that tell the truth | 6 to 12<br>Founder 2 to 4 | DR-013 | Every step of the README works on a fresh computer. |
| DR-041 | P1 | Four documents for data protection | Founder 8 to 16 | DR-028 | The short versions exist before a driver signs in. |
| DR-042 | P0 | Gate 3, 4 March: order the app for all members, wait or stop | Founder 1 to 2 | DR-035 | Go: 6 filled returns, 5 active companies, 25 checked drivers, 15 of them airport drivers. |

- **Needs:** the written yes of the lawyer. Without it no job, also not by phone.
- **Hours and cost:** developer 36 to 68 hours, 2,200 to 4,100 euros. You 71 to 97 hours. About 60 of them are the daily list and the calls, two hours every day, also at weekends. A person from outside your travel agency must do this part, for 0 to 660 euros a month. Then 11 to 37 hours stay with you.
- **Benefit:** the only proof that counts: companies that give a second job without being called.
- **Accepted when:** gate 3 is decided with counted trips, not with opinions.

## 8. Days 61 to 90: 50 members and the new core

**Objectives.** The board grows by telephone. The developers build what a driver without a personal contact needs: protected data, clear forms, Greek and English.

| Task | Priority | What | Developer hours | Needs | Done when |
|---|---|---|---|---|---|
| DR-043 | P0 | Grow from 25 to 50 members, still matched by phone | Founder 90 to 110 | DR-042 | 50 checked members on 3 April, half of them airport drivers. |
| DR-044 | P0 | Gate 4, 3 April: the stop rule | Founder 1 to 2 | DR-043 | Go: 6 jobs a day, 25 percent filled, 10 filled returns a week, 10 drivers with two or more in 30 days, own agency at most one third of the jobs. At most two filled returns of the same two people in a week count. |
| DR-045 | P0 | New listing model with protected data | 20 to 36 | DR-042, DR-014 | All 346 steps in the database and 30 of 30 checks through the data interface pass. |
| DR-046 | P1 | Types from the database, checked inputs, no double listing | 14 to 24 | DR-045 | The query check reports 0 faults and runs before every release. |
| DR-047 | P1 | One list of places in Greek, English and Russian | 6 to 12 | DR-045 | Every place gives a district in all languages. |
| DR-048 | P1 | Listings, reservations and offers end by themselves | 6 to 12 | DR-045, DR-031 | A listing leaves the list within one minute after its time. |
| DR-049 | P1 | Shared building blocks in the new look, for day and night | 30 to 50 | - | No text under 14 pixels, no touch target under 48 pixels, no contrast failure in both themes on the new screens. |
| DR-050 | P2 | Logo files, phone icons and share picture | 8 to 16 | DR-012, DR-001 | The icon is readable at 16 and 48 pixels. |
| DR-051 | P1 | Greek and English, in the words of the drivers | 26 to 44 | - | A script finds no visible text outside the language files on the screens that stay. |
| DR-052 | P1 | Form "I have a job to give" | 34 to 58 | DR-045, DR-049, DR-047, DR-048 | All 13 facts can be entered, and the job page shows each of them. |
| DR-053 | P1 | Form "I'm going back empty" and the screen "Published" | 10 to 16 | DR-045, DR-049, DR-047 | A first free taxi is published in under 45 seconds by 4 of 5 test drivers. |
| DR-054 | P1 | Two lists: jobs and free taxis | 16 to 30 | DR-045, DR-049, DR-052, DR-053 | Each of the five situations can be published and appears on the right list. |
| DR-055 | P1 | Job page with one clear "Yes, I take it" | 8 to 14 | DR-054 | Nothing binding happens on the first tap. |
| DR-056 | P0 | "My trips" with the active trip | 28 to 46 | DR-055 | Both drivers find an agreed job within two taps from any screen. |
| DR-057 | P1 | Every failure says what happened and what to do | 10 to 18 | DR-049 | With a server that refuses everything, every button and page that stays shows a sentence. |

- **Needs:** gate 3 with a yes, and the decision who builds.
- **Hours and cost:** developer 216 to 376 hours, 13,000 to 22,600 euros. You 91 to 112 hours. About 60 of them are the daily list and the calls, which the person from outside your travel agency does, as in chapter 7. Then 31 to 52 hours stay with you.
- **Benefit:** posting a job takes under 90 seconds and says clearly who pays whom. Today 4 of 13 necessary facts have an own field.
- **Accepted when:** all five situations of the brief can be published, all 346 steps of the database tests pass on a fresh copy, the test list in appendix/07-endpoints.md (list 6) as well, and a second person has read every access rule.

## 9. Months 4 to 6: the app opens, matching helps

**Objectives.** Papers, alerts and suspension are ready, then all members move to the app: end of April with two developers, mid June with one, about end of July in the small order. After that the app finds the job for the way home by itself.

| Task | Priority | What | Developer hours | Needs | Done when |
|---|---|---|---|---|---|
| DR-058 | P0 | Papers, base area, and one question: may this driver work now? | 24 to 42 | DR-045, DR-048, DR-003 | An expired paper takes all listings of the car offline the same day. |
| DR-059 | P1 | Approval screen with photos, ticks and history | 18 to 32 | DR-058, DR-029 | An application without photos cannot be approved. |
| DR-060 | P1 | Installable app for iPhone and Android | 20 to 34 | DR-050, DR-015 | After installation on an iPhone (iOS 16.4 or later) and an Android phone a test alert arrives with the app closed. |
| DR-061 | P1 | Alerts on the locked phone, quiet hours, SMS as a safety net | 44 to 70 | DR-048, DR-060, DR-051 | An agreed job reaches a locked Android phone and an installed iPhone app within 60 seconds. |
| DR-062 | P1 | New password, clear sign-in, second factor for the office | 10 to 18 | DR-015 | A driver sets a new password alone. |
| DR-063 | P1 | Suspend, block, report, and give reasons | 16 to 30 | DR-045, DR-059 | A suspended driver cannot publish or accept, keeps access to own data and sees the reason. |
| DR-064 | P1 | A simple account for job givers without a taxi | 10 to 18 | DR-052, DR-059 | An approved company publishes a job in under two minutes. |
| DR-065 | P1 | Limits per person and cost alarms | 7 to 14 | DR-031 | A test with many requests is stopped, normal use never meets the limit. |
| DR-066 | P1 | No reason to touch the phone while driving | 8 to 14 | DR-061 | No screen shows a running clock to the driver who should answer. |
| DR-067 | P1 | Bad signal: nothing is lost and nothing is sent twice | 8 to 14 | DR-057, DR-046 | Connection cut before sending: within 10 seconds a clear sentence, form still there. |
| DR-068 | P1 | Plan for an incident and one practice run | 4 to 8<br>Founder 2 to 4 | DR-031 | In the practice run the founder finds the page, switches the app to read-only and writes the notice draft within two hours. |
| DR-069 | P1 | Test with five drivers before strangers join | Founder 8 to 12 | DR-056, DR-061, DR-051 | 4 of 5 finish each task without help. |
| DR-070 | P0 | App gate: open the app for all members | Founder 1 | DR-044, DR-058, DR-059, DR-061, DR-063, DR-062, DR-065, DR-066, DR-067, DR-068, DR-064, DR-069, DR-041, DR-039, DR-056, DR-018, DR-032, DR-053 | Every line of the list is ticked. |
| DR-071 | P1 | Gate 5, 31 May: second direction, and the payment test by hand | Founder 12 to 22 | DR-044 | Second direction only with a written yes to L1 (b), 11 jobs a day and 40 percent filled for four weeks, 15 drivers with two or more filled returns. Without (b): Larnaca Airport to Ayia Napa and Protaras, if agencies promise five jobs a day. |
| DR-072 | P1 | The way home finds the job: return plan and matching | 44 to 70 | DR-047, DR-061, DR-058 | The 17 test cases give the documented results. |
| DR-073 | P1 | The figures for the weekly decision | 20 to 36 | DR-045, DR-048 | The page shows the figures of the brief with the documented calculation. |
| DR-074 | P1 | Home: state, next trip, two big buttons | 20 to 34 | DR-056, DR-072 | At 360 by 740 pixels the state, the next trip and both buttons are visible without scrolling. |
| DR-075 | P1 | Usual routes and "the same again" in 15 seconds | 16 to 28 | DR-053, DR-074 | With five drivers 8 of 10 repeated postings take less than 15 seconds, car parked, normal mobile line. |
| DR-076 | P1 | Colleagues you trust, and handing a job over | 18 to 34 | DR-056, DR-063 | Two drivers standing side by side connect in under 20 seconds. |
| DR-077 | P1 | Start page that a driver understands in 30 seconds | 12 to 20 | DR-011, DR-028, DR-049 | After 30 seconds 4 of 5 drivers can say what it does, for whom, what it costs and what they need to join. |
| DR-078 | P1 | Russian, and the remaining texts | 8 to 16 | DR-051 | Every text exists in all three languages. |
| DR-079 | P1 | Chat: newest first, nothing twice, unread on top | 9 to 16 | DR-045, DR-067 | 60 messages: number 60 is visible on opening. |
| DR-080 | P1 | Cyprus time and one way to write amounts | 7 to 13 | DR-051 | The same job shows the same time in the list, on its page and in the alert, also on a phone set to London. |
| DR-081 | P1 | Delete by age, show my data, close an account | 14 to 26 | DR-045, DR-048 | A deleted test account leaves the job of the partner complete, without a name. |
| DR-082 | P2 | What Dromos brought me this month | 15 to 26 | DR-056, DR-080 | After three finished jobs the page shows the same amounts as the jobs. |
| DR-083 | P1 | All tests run by themselves on every change, and one journey after each release | 34 to 60 | DR-024, DR-039, DR-056, DR-052, DR-081 | 31 of 31 tests and the seven further ones are green on a computer and in the workflow. |

- **Needs:** gate 4 with a yes. For the matching: fixed places, alerts, base area of each taxi.
- **Hours and cost:** developer 386 to 673 hours, 23,200 to 40,400 euros. The part before the app gate is 169 to 294 hours of it. With the 216 to 376 hours until 3 April this makes the 385 to 670 hours of the version for all members. You 23 to 39 hours. The daily list stays with the person from outside your travel agency until the app opens for all members. It takes about two hours a day with six jobs and nearly four with eleven.
- **Benefit:** a driver gets one alert when a job fits, instead of a call. The price is tested with 30 real offers and without payment software.
- **Accepted when:** an alert reaches a locked phone within 60 seconds, one winner in 100 of 100 tests, and the numbers of 31 May are written down.
- **Leave out first, if time is short:** Home, landing page, chat. The matching stays.

## 10. Months 7 to 12: launch after one full summer, and later

**Objectives.** July to September: stable, quick help, no new functions in the peak season. From October: registration open for everybody, if the summer proved it. The fee for everybody is a separate decision with its own numbers: on 1 October at the earliest, on 1 April 2028 on the expected path (13-MONETIZATION.md, chapter 5).

| Task | Priority | What | Developer hours | Needs | Done when |
|---|---|---|---|---|---|
| DR-084 | P1 | Registration in two steps with a code to the phone | 24 to 42 | DR-062, DR-058 | Step 1 in at most 3 screens and 8 taps, step 2 in at most 4 screens and one typed field. |
| DR-085 | P1 | One page that shows the state of each paper | 10 to 16 | DR-059 | The state of each paper is one tap from Home. |
| DR-086 | P1 | Office: all daily work without a developer | 30 to 52 | DR-026, DR-063, DR-073 | The founder does the twelve tasks of 07-BACKEND-AUDIT.md, section 12.3, alone. |
| DR-087 | P2 | Settings for everybody | 10 to 16 | DR-084 | Each field is still there after a reload. |
| DR-088 | P2 | Large text, screen readers and voice control | 10 to 18 | DR-049 | Lighthouse accessibility above 95 on the pages for drivers. |
| DR-089 | P2 | Pages that wait visibly on a slow line, and a list that keeps its place | 12 to 22 | DR-054 | On the measured slow line the main button reacts within 2.5 seconds or visibly waits. |
| DR-090 | P2 | One description per form, one place for each list and rule | 12 to 22 | DR-052, DR-084 | The server refuses exactly what the screen refuses, with the same sentence. |
| DR-091 | P1 | One price table for page, checkout and invoice | 4 to 8 | DR-071, DR-083, DR-082 | The price on page, checkout and invoice comes from the same row. |
| DR-092 | P1 | VAT, invoice, cancellation and refund | 10 to 18<br>Founder 2 to 4 | DR-091, DR-012 | A test purchase gives a correct invoice, ends without a new charge and can be given back with a credit note. |
| DR-093 | P1 | Launch gate: open the registration, and decide separately about the fee | Founder 1 to 2 | DR-071, DR-081, DR-086, DR-084, DR-083 | One full summer is behind you and at least 40 drivers had two or more filled returns in August. |
| DR-094 | P2 | Watch the rules every month | Founder 4 to 8 | DR-058 | The last check is not older than a month. |
| DR-095 | P2 | Write or paste a job: the form fills itself, a person checks | 28 to 44<br>Founder 6 to 10 | DR-052, DR-047, DR-042 | Nothing is published without a tap on a checked draft. |
| DR-096 | P2 | Real flight times at a job | 24 to 44 | DR-061, DR-048, DR-071 | A job with a flight number shows the expected landing time with source and age. |
| DR-097 | P2 | Speed measured on real phones | 3 to 6 | DR-039 | After one week the values at the 75th percentile exist per page. |
| DR-098 | P1 | Remove old code and old tables | 20 to 36 | DR-083, DR-056 | A search for direct writes to listings from the screens finds nothing. |
| DR-099 | P3 | Be able to leave: second provider, second person | 1 to 2 | DR-008, DR-002 | A second person can enter every account. |
| DR-106 | P1 | The pass: two free jobs, starts with a job, ends after 30 days | 8 to 14 | DR-091, DR-056, DR-073 | Jobs one and two start no pass. Job three shows 9.99 euros and starts 30 days. |
| DR-107 | P2 | Automatic card payment that cannot lose an event | 14 to 24 | DR-091, DR-106, DR-083 | Each event is processed exactly once, also when it is sent three times. |

- **Needs:** gate 5. For the payment software also at least 18 of 30 drivers who paid by hand. If they did not, DR-091, DR-092, DR-106 and DR-107 are not built and 36 to 64 hours are saved. Automatic card payment (DR-107) is worth it only from about 150 passes a month. Until then a payment link is enough.
- **Hours and cost:** developer 220 to 384 hours, 13,200 to 23,000 euros. You 13 to 24 hours, plus the daily work with members.
- **Benefit:** the founder no longer has to do each step by hand. The base for regular income stands.
- **Accepted when:** a stranger can register, be approved, find a job and finish it without a phone call, and a test member can pay, gets a correct invoice and gets the money back.

**Later, only with proof**

| Task | Priority | What | Developer hours | Needs | Done when |
|---|---|---|---|---|---|
| DR-100 | P4 | Later: portal for hotels and agencies | 20 to 35 | DR-064, DR-093 | With two companies each one sees only its own bookings. |
| DR-101 | P4 | Later: posting by WhatsApp text or voice | 24 to 44 | DR-084, DR-047, DR-093 | Of the 60 locked messages of 15-AI-AUTOMATION.md, chapter 7, at least 54 are understood or answered with one clear question, none is stored wrongly, and no cancellation becomes a listing. |
| DR-102 | P4 | Later: own voice service or a language model | 24 to 40 | DR-095 | The pass marks of 15-AI-AUTOMATION.md, chapter 7, are met for Greek, English and Russian. |
| DR-103 | P4 | Later: card payments through JCC | 12 to 20 | DR-091 | After a test payment the plan is active until the paid date. |
| DR-104 | P4 | Later: price offers between two professionals | 12 to 20 | DR-055 | Both sides always see the same amount. |
| DR-105 | P4 | Later: two jobs in a row, forecast, learned ranking | 40 to 80 | DR-072, DR-073 | Kept only if at least 10 percent more alerts lead to a job. |

## 11. Decisions you must take first

These are the answers that package DR-001 asks for. Our recommendation stands in the last column.

| No. | Question | Recommendation |
|---|---|---|
| 1 | May about 42 euros a month for the database and hosting plan be spent, later about 50 with mail and domain? | Yes, now. Without it there is no backup and the database goes to sleep |
| 2 | Is the repository made private? | Yes, today |
| 3 | Is the letter sent, with L1 to L5 and three small questions: matching by phone, jobs of your agency, paper for booked airport pick-ups? | Yes, this week |
| 4 | Only in the full order: the nine rules of the repaired core (IMPLEMENTATION-PLAN.md, chapter 3) | Take them as proposed |
| 5 | Which routes? | Accept all, invite and promote one direction: Larnaca Airport to Limassol and Paphos |
| 6 | What does Dromos cost? | The first two jobs of each driver are free. Then 9.99 euros for 30 days that start with a job. No job, no payment |
| 7 | For how many drivers do we plan? | In steps of 100, 250 and 500 active drivers. Our three paths end 2029 at 90, 233 and 446. A thousand is the limit of the country |
| 8 | When do real flight times come? | After matching, alerts and job givers |
| 9 | Ayia Napa and Protaras? | Accept jobs now. Push the route from June at the earliest: only after gate 5 and when agencies promise five jobs a day |
| 10 | Small or full until gate 3, and who builds? | Small: the first week and the update of the ready-made software parts, by a developer or by you with a second person who checks. Full only when you build yourself with a weekly check and have 46 to 58 hours a week in January |
| 11 | Which two people from outside your travel agency help you? | One keeps the list, two hours every day, also at weekends, with a deputy. Name this person before the first talk with a company (week of 11 January). One decides when your agency is part of a dispute. Name this person before the first job |
| 12 | What is Dromos for, and which loss do you accept at most? | First only the phone trial. After gate 3 a small tool for the transfer trade that costs you the building and a running loss of about 19,300 euros until the end of 2029, or stop. Write purpose, sum and your hours a week on one page and sign it (18-FINANCIAL-PROJECTIONS.md, chapter 4) |

## 12. The gates

| Gate | Go on when | Otherwise |
|---|---|---|
| **1**, 2 February | Lawyer says yes in writing to L1, at least to part (a), the way home from an airport, and to L2, L3 and matching by phone. The paper for a booked airport pick-up is ready. The broker says yes in writing that a passed-on trip is covered. The accountant has answered about the yearly tax report. Five companies signed, five jobs a day counted. Ten airport drivers with checked papers, from Paphos and Limassol. The count showed 30 taxis a day, the diaries on average one empty way home over 50 km a week. Decide before noon: the jobs for 3 February come until 14:00 | No answer: wait and count. "No": chapter 13. Three or four jobs a day: start with ten drivers and look for companies. Fewer jobs, or fewer taxis: do not start, count again in April. Fewer than ten checked drivers: start on the day the tenth is checked. Fewer empty ways home: one direction is too small, start test 11 |
| **2**, 17 February | Three jobs a day from three companies, three filled returns, no customer left standing | Too few jobs or returns: change the type of company, keep the ten drivers. A customer left standing: stop for one day, find the reason, tell the company, and go on only with a rule against it |
| **3**, 4 March | Six filled returns, five active companies, 25 checked drivers, 15 of them airport drivers | Fewer than three filled returns: no more development, two weeks of talks, then plan B or stop. Three to five, or six with too few companies or drivers: go on for two weeks, order nothing yet, then decide. Other companies than your agency give fewer than three jobs a day: do not order, then Dromos is a tool of your agency. Even if all our assumptions are right, bad luck alone misses the six in about one of four cases |
| **4**, 3 April | Six jobs a day, 25 percent filled, ten filled returns a week, ten drivers with two or more in 30 days, own agency at most one third | If three of the five are less than half reached: **stop building**. A result in between is likely. Then order nothing new, finish only the running package, stay on the phone for four more weeks and measure again |
| **App gate**, end of April to mid June, in the small order about end of July | Every line of the list in 20-LAUNCH-CHECKLIST.md | Members stay on the phone |
| **5**, 31 May | Eleven jobs a day, 40 percent filled for four weeks, 15 drivers with two or more, and a written yes to the way home from a hotel in another district (L1 b) | No second direction over the summer. Without the yes to L1 (b): Larnaca Airport to Ayia Napa and Protaras, if agencies promise five jobs a day |
| **Launch gate**, autumn | One full summer, 40 drivers with two or more filled returns in August, list 5 in 20-LAUNCH-CHECKLIST.md | Stay a closed club of members |
| **Start of the fee**, 1 October at the earliest | 60 percent of at least ten jobs a day filled for four weeks, 100 drivers with two filled returns, 18 of 30 paid in the test, start between April and October | Free for all members. No payment software |

At all gates, at most two filled returns of the same two people count per week. One accident with a customer, one fine or one "no" of an authority stops the trial at once.

The targets are lower than in the first drafts of this audit, because in March an average taxi from Paphos or Limassol is at Larnaca Airport less than once a week. The calculation is in 14-GROWTH-STRATEGY.md, chapter 3.

## 13. What can go wrong with this plan

| Risk | Sign | What to do |
|---|---|---|
| The lawyer's answer comes late | No answer on 25 January | Call every week. Count and interview on. No real job. After the answer you need about seven working days for the agreement, the Greek version and the signatures (**Assumption**). If the answer comes after 25 January, gate 1 and all later dates move by the same number of days |
| The answer is no | Letter | No to L1: plan B in 02-BUSINESS-MODEL.md, chapter 7. No to L2 or L3: stop, there can be no board. No only to matching by phone: no phone trial, ask the lawyer whether members may choose a job from a list themselves. In all three cases build nothing new |
| No developer on 4 January | No written offer on that day | The dates of the developer move by the same days. The market test goes on, it needs only the honest page (DR-011). Order this page first, because the site is online today. Never start without the second person who checks |
| The high estimates come true | Day 30 shows more than 150 used hours, in the small order more than 74 | Phone trial first, app later. In months 4 to 6 leave out first: Home, landing page, chat (chapter 9) |
| No second developer in March | On 20 February no written offer that you may accept after gate 3, with the right to stop after gate 4 | One developer. The app opens about mid June, in the small order about end of July. Until then the members stay on the phone |
| New wishes in the middle | A package that is not on the list | It waits for the next gate, or it replaces a package of the same size |
| Old faults come back | A test turns red | No release until it is green |

## 14. What this plan does not contain

Store apps, a portal for hotels, automatic posting by voice, a demand map, card payments between drivers, a second country. Reasons and conditions are in 19-FEATURE-BACKLOG.md. Holidays, illness and the search for people are not planned either.
