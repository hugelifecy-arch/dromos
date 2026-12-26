# Implementation plan: the proposal for phase 2

*For your approval. In phase 1 nothing was changed in the app, the live site, the live database or GitHub. Evidence basis: commit 4684151, tests of 24 December 2026 in local copies with invented data. Hours are **estimates** for one experienced human developer. With an AI coding assistant the writing is faster. The checks on real phones and the second pair of eyes are not.*

## Short summary for the founder

**State.** The repair of the core path is written. Its author tested it in a throw-away copy. Then a second, independent AI reviewer built everything again from zero and repeated the tests. No human developer has read it yet. That is part of package B. It is not in your app. Everything in this plan starts only after your yes.

**I ask you to approve only the small order now: one part of package A, 36 to 74 hours (chapter 6). The rest of A and B and all of C wait for gate 3 on 4 March. You can stop after each step.** "I" is the AI assistant that wrote this audit. You decide who does the work: this assistant together with you and a second, experienced person who checks, or a developer whom you hire. The hours and euros below are for a hired developer. The last column shows the full order.

| Package | What you get | Hours | Euros at 60 an hour, without VAT | When |
|---|---|---|---|---|
| **A. Safe and honest** | No broken or untrue page, a backup, a test copy, mails that arrive, safe packages | 32 to 64 plus 40 to 78 | 1,900 to 3,800 plus 2,400 to 4,700 | Now |
| **B. One complete job** | The repaired core for 5 to 10 drivers whom you know, later up to 15, then corrections, share link and automatic checks | 81 to 150 until the go-live, 36 to 68 after it | 4,900 to 9,000 plus 2,200 to 4,100 | When the backup and the test copy exist |
| **C. The version for all members** | Two lists, clear money, papers, alerts, Greek and English | 385 to 670 | 23,100 to 40,200 | **Only after gate 3 on 4 March** |

**What I need from you first**

1. Small or full until 4 March (chapter 6). Small is one part of package A, full is A and B.
2. List 0 of [20-LAUNCH-CHECKLIST.md](20-LAUNCH-CHECKLIST.md): repository private, AI training at Vercel off, second factor everywhere. One to two hours.
3. Only in the full order: your answers to the nine rules in chapter 3, before package B. In the small order nobody needs them now.

**What stays forbidden without a new yes from you:** changing the live database, publishing to the live site, merging into `main` (the version from which the live site is built), deleting data, paying for a service, creating GitHub issues.

## 1. What is ready

| Prepared piece | Tested how | Result |
|---|---|---|
| Repair of the core path: one main and two smaller database files, 29 app files (5 new, 24 changed, 528 lines added, 430 removed) | Whole path in a real browser at phone size, with the complete set, built again from zero on 25 December | 51 of 51 checks |
| The same | Two drivers accept at the same moment | One winner in 50 of 50 rounds. With 40 drivers at once: one winner in 10 of 10 |
| The same | The 41 checks of rights and approval, before and after | 11 passed before, 37 after. The other four belong to functions outside this path |
| The same | Test suite of this audit, 31 tests | 3 passed before, 19 after |
| The same | Type check, the 17 existing test files, production build | All pass |
| The way back | On a used copy, also a second time | All 406 objects and 98 access rules are as before |
| First package of access rules, together with the repair and together with the new model | 1,638 single permission checks each | Nobody can see or change more than planned. In 18 and 34 checks a right is tighter than planned |
| New listing model for package C | 346 steps in the database, 30 through the data interface, 37 kinds of races with 20 drivers at once | All pass |
| Change from the repair to the new model | With accounts, jobs and messages of a trial | Nothing lost. No difference to a direct installation |
| Order of the files | 119 right and wrong orders | A wrong order stops and changes nothing |
| Setup script of the development environment | Run once | Passed. Not yet proven in a fresh session |

**What the second review changed.** An AI reviewer who had not written the repair built everything again and came to the same numbers. And it found one serious thing: the repair and the tighter access rules had only been tested **separately**. Together, the list of jobs, the job page and the chat stopped (FIX-07). That is corrected, and the complete set was tested as one. This is the best reason for the rule "two people look at it, and the whole path runs in a browser before every release".

**What the third review changed.** Another AI reviewer tried to misuse the finished files. It found 33 weak points, 15 of them serious. 30 are corrected in the files, three are steps of the installation. After that all tests of this table were repeated.

Some weak spots matter only when strangers join. The new model in package C solves them. That is why the repaired version is only for 5 to 10 drivers you know. The details are in the private annex.

**What nobody could test here:** real e-mail, real photo storage, live updates, alerts, Google sign-in, payments, real phones, and the exact version of your live database (17.6, the copies ran 16). Package B contains a run for each of the first three in a real test project.

## 2. What goes into which pull request

A pull request (PR) is a bundle of changes that somebody reads before it goes in. Small bundles are easier to read and to take back.

### Package A

| PR | Content | Packages | Changes the database? | Way back |
|---|---|---|---|---|
| A1 | Switch off what cannot work, remove dead buttons, repair Sign Out | DR-009, DR-010 | No | Previous version with one click at Vercel |
| A2 | One honest start page, registration closed, number to call back | DR-011 | One small table for call-back numbers | The same. The table can stay |
| A3 | Service addresses refuse by default, keys checked | DR-005, DR-006 | No | The same |
| A4 | One command for all tests, code style check, safe packages, small security release | DR-016, DR-017, DR-018 | No | The same |
| A5 | Backup every night, one restore, then the first package of access rules | DR-007, DR-008, DR-004 | **Yes.** File prepared, the developer installs it after your written yes | Tested file for the way back |
| A6 | One starting point for the database, test project, preview pages | DR-013, DR-014 | Only the list of changes, no data | No change of content |
| A7 | Own domain, mail service, keys out of the code | DR-015, DR-019 | No | Old settings are written down first |

### Package B

B1 to B6 go live together, because database and app must fit. Until then they exist only as a preview.

| PR | Content | Packages | Test before it counts as done |
|---|---|---|---|
| B1 | Database part of the repair, as the one prepared file | DR-022, DR-023 | Fresh copy, permission test, 50 rounds with two drivers |
| B2 | Page of a job, board, my jobs | DR-023 | Whole path on two phones |
| B3 | Registration, photos, approval | DR-023, DR-029 | Real mail, real photo, driver A cannot open the photo of driver B |
| B4 | Messages between two drivers, office page for jobs | DR-023, DR-026 | You close a job with a reason |
| B5 | No price limits, question "Who pays whom?" | DR-027 | A job with the official fare can be saved |
| B6 | Company page, privacy notice, terms, acceptance | DR-028 | Text approved by the lawyer |
| B7 | Alarms, error pages that repair themselves | DR-031, DR-030 | A test error reaches your phone in five minutes |
| B8 | Lasting tests from the trial scripts | DR-024, DR-025 | The tests fail when the old fault is put back |
| B9 | Next main version of the framework | DR-032 | All tests, all pages opened once. Needed by 31 January 2027 (reported end of support), at the latest directly after the go-live |
| Go-live | Practice, then release with your click | DR-033 | Eight steps in 20-LAUNCH-CHECKLIST.md |

After the go-live, until 4 March: corrections from the trial (DR-036), link to share a job in a group (DR-037), search basics (DR-038), automatic checks and a release button (DR-039), documents that tell the truth (DR-040).

### Package C, order only

1. New listing model beside the old one, then move the few existing rows (DR-045, DR-048, DR-046, DR-047).
2. Building blocks of the new look, icons, Greek and English (DR-049, DR-050, DR-051).
3. Forms, two lists, accept, my trips, clear messages when something fails (DR-052, DR-053, DR-054, DR-055, DR-056, DR-057).
4. Papers, approval, installable app, alerts, sign-in, suspension, account for companies (DR-058 to DR-068).
5. Test with five drivers, then the app gate (DR-069, DR-070).

The new model does not build on the repair. After a trial one prepared file takes the repair out and puts the new model in, everything or nothing. If the repair was never installed (small order), a second prepared file only puts the new model in. Both are tested and lie in the private annex. The single files are only for reading and for tests in a copy.

## 3. Nine rules only you can decide

They are built into the repair as assumptions. "Yes" to all nine means: no extra work. "Later" means the new model ([07](07-BACKEND-AUDIT.md), chapter 8).

| No. | Rule | Our advice |
|---|---|---|
| 1 | The first approved driver who taps "Yes" gets the job at once. The job giver does not confirm again | Yes for the trial. Later the job giver chooses for each job |
| 2 | Only the driver who has the job can start and finish it | Yes |
| 3 | A listing disappears at its departure time, also when the time is flexible | Yes for the trial. Later a listing with a flexible time stays until the end of its time span |
| 4 | Until the start the driver can give the job back. It returns to the list, and the job giver is told | Yes, until the departure time |
| 5 | The driver sees name and phone of the passenger from the agreement until the end of the trip | Yes. Later until 24 hours after the trip |
| 6 | The phone number of the other driver stays visible until 14 days after the trip | Yes |
| 7 | "Start" is possible from three hours before departure | Yes for the trial. Later from 60 minutes before |
| 8 | After the departure time only the job giver can close an agreed job that was not started | Yes for the trial. Later nobody cancels after the agreed time: finish, or report a problem |
| 9 | When you withdraw an approval, the driver's own listings end, and jobs of others go back to the list | Yes for the trial. Later the office finds a solution for each agreed job |

## 4. How I will work: your rules, and the proof

| Your rule | How it is done | Proof in each PR |
|---|---|---|
| Dedicated development branch | One branch per PR. Never directly on `main` | Link to the branch |
| Preserve existing functionality | List of what works today (04-FEATURE-INVENTORY.md) is walked through again | Table before and after |
| Logical groups | The bundles of chapter 2 | One subject per PR |
| Backward compatibility | The database first gets new parts. Old parts go only when no version uses them | Old app version runs against the new database, except in B1 to B6 and at the switch to the new model (package C), where both go live together |
| Safe database changes | Check before the change, runs as a whole or not at all, practised on a copy | Log of the practice run |
| Regression tests | For each repaired fault one test that fails with the old code | Run with and without the change |
| Linting (check of code style and typical errors) | It was never set up in this project. A first set-up comes in A4, one hour out of DR-039 | Number of errors, target 0 |
| Type check, automated tests, production build | One command runs all | Output copied, never "should pass" |
| Mobile layouts | 360 x 740 and 390 x 844, light and dark, text at 130 percent | Pictures |
| Existing journeys | Sign in, register, post, accept, write, finish | Script and one walk by hand |
| Documentation and change log | In the same PR | File `CHANGELOG.md` |
| Way back | Written before the release, practised once per package | Log |
| Preview before production | Each PR gets its own address with invented data, as soon as A6 is done. Before that (A1, A2, A3, A5, in the small order also DR-017) the developer shows you the change in a local copy | Address in the PR, before A6 pictures |

**"Done" means:** the acceptance criterion in `PRIORITIZED-TASKS.csv` was checked, and the proof is attached. If a test was not run, the PR says so.

## 5. What I need for the work

| Access or decision | For | How |
|---|---|---|
| Repository private, protection of `main` | A | You, in the settings of GitHub. In a private repository the protection needs GitHub Pro, about 4 euros a month (reported) |
| Yes to two paid plans, about 42 euros a month | A5 | You, billing pages. A database that sleeps cannot serve drivers |
| An empty Supabase project for the practice restore | A5 | You create it or allow it. It holds a copy of the real data and is deleted the same day |
| A second, empty Supabase project for tests | A6 | You create it or allow it. No real person's data ever goes there |
| Settings of the preview pages | A6 | Keys go directly into the settings page, never into a chat |
| Domain, mail service | A7 | You own the domain. Entries are prepared as a list |
| One Android phone and one iPhone, two people for an hour | B | You and one driver |
| Name, address and phone for the start page, later the register number of the company | A2, B6 | You. Until the legal form is fixed, your own name |
| Contract with the developer | A | In writing before the first hour: price an hour, a highest sum for each package, payment after the acceptance test, the code belongs to you, secrecy, and the right to stop after each package |
| The private annex and the prepared files | A3, A4, A5, B1, C | You hand them over yourself, on an encrypted stick or in an encrypted folder. Never by e-mail, never into a public repository |
| A second, experienced person who reads database rules. Not the person who installs them | A5, B1, C | For A5 already in the first week: about one day (**Assumption**), about 570 euros with VAT, not inside the 8,600 euros of chapter 6. When you build yourself: about 8 hours a week, see 18-FINANCIAL-PROJECTIONS.md |

## 6. Time and order

The table shows the full order. In the small order, our advice, only the first line and the update of the ready-made software parts (DR-017) come before 4 March.

| When | What | Condition |
|---|---|---|
| 4 to 10 January, A1 by 18 January at the latest | First A2 and A5, then A3, last A1 | Your yes, repository private, both paid plans, a second person who reads the access rules of A5 |
| 11 to 17 January | A4, A6, A7 | A restored backup, domain |
| 18 January to mid February | B1 to B9 | Nine rules, legal texts |
| Mid February at the earliest | Go-live of the trial version | List 2 of 20-LAUNCH-CHECKLIST.md. The lawyer has answered L7, L8 and L18 and has read privacy notice and terms. Agree a date with the lawyer for these three answers, two weeks after gate 1 (2 February). If they come later, the go-live moves to March. The phone trial does not wait for it |
| 4 March | Decision about C, in the small order also about the rest of A and B | Gate 3: six filled returns by phone, five active companies, 25 checked drivers, 15 of them airport drivers |

The phone trial starts on 3 February at the earliest, with or without the app, and never before the lawyer's written yes. If hours run out, keep the phone trial and B9, and move the rest.

**Small or full until 4 March? The second decision you have to take.** The phone trial needs only the honest page (A2). Everything else can come in two orders. Costs are the middle estimate with VAT, lawyer, company and tools (**Calculation**, 18-FINANCIAL-PROJECTIONS.md).

| Order | What is ordered before 4 March | All costs until 4 March | App open for all members |
|---|---|---|---|
| **Small** | A1, A2, A3 and A5, the first week (32 to 64 hours). Add the update of the ready-made software parts (DR-017, 4 to 10 hours). It does not wait for DR-016: the developer starts the 17 test files one by one. The rest waits for gate 3: 123 to 234 hours, 7,400 to 14,000 euros without VAT, on top of package C | About 8,600 euros (5,000 to 14,100), with the update about 9,100. If you go on, most of the difference to the full order comes later | About end of July with one developer. That is the peak season, in which nothing new should start (17-DEVELOPMENT-ROADMAP.md, chapter 10). So decide at gate 3 whether members move to the app then or in October. Until then they stay on the phone. Eleven jobs a day are nearly four hours of work: plan a paid helper, up to about 1,200 euros a month (**Calculation**) |
| **Full, with a hired developer** | A and B | About 32,600 euros (16,300 to 49,100) | About mid June with one, end of April with two |
| **Full, you build with an AI assistant** and an experienced developer checks one day a week | A and B | About 17,900 euros, and your evenings | About end of June, if the pace is right. Nobody has measured it |

In the small order B9, the framework update, is the first work after gate 3, before any driver gets access. It then waits only for DR-016 and DR-017, because the lasting tests of B8 belong to the repair. Until then only the honest page is public and the registration is closed. If a serious security message for version 15 appears earlier, do B9 at once.

**Our advice: small.** The large bill then waits for the proof. Choose full only when three things are true: you build yourself, an experienced person checks every week, and you really have the hours. In January that is 46 to 58 a week: 20 for building and 26 to 38 for lawyer, companies and drivers.

**Not inside these sums:** the person who keeps the list (0 to 660 euros a month), a native speaker (100 to 300), three added questions to the lawyer (700 to 1,800), the lawyer's check of the draft texts (no price found) and the second reader for A5 (about 570). Plan 1,400 to 3,300 euros for them, without the check of the draft texts.

In the small order the repair itself can fall away completely, because the new core of package C replaces it: DR-022, DR-023, DR-025, DR-033 and DR-036, together 30 to 52 hours. Where another package waits for one of them, DR-045 to DR-056 take their place.

## 7. What can go wrong

| Risk | How we notice | What we do |
|---|---|---|
| Database and app do not fit for some minutes | Seven pages show errors | Both go live directly after each other, in a quiet hour. Today there is one account |
| A test passes here but not with the real service | The run in the test project | No go-live before this run |
| After a tap a page shows the old state | Was measured: the usual refresh failed in 14 of 40 taps, loading the page again in 0 of 30 | The repair loads the page again. Nobody "improves" this without a new measurement |
| A change of `main` sends database files to production without a question | After every change of `main` GitHub shows an attempt of Supabase. All 10 so far failed (12-INFRASTRUCTURE.md, chapter 5.1) | Before DR-013 nobody puts a new file into the folder `supabase`. DR-013 begins with switching this off |
| The way back is needed days later | New data exists | Use it within hours. Later faults are corrected forward |
| Somebody asks for "one more function" | Not on the list | It waits for the next gate |

## 8. What this plan does not do

- It does not touch payments, WhatsApp, flights, hotels or voice. These stay switched off.
- It does not delete the old tables. That happens in months 7 to 12 (DR-098).
- It does not contain the matching, the office for daily work or automatic payment. They follow after the app gate, with an own proposal (437 to 763 hours, 17-DEVELOPMENT-ROADMAP.md, chapters 9 and 10).
- It does not publish anything in stores, groups or issue lists.

**Next step.** Say **"yes, small"**: A1, A2, A3 and A5 with the update of the ready-made software parts, 36 to 74 hours, 2,200 to 4,400 euros without VAT. Or say **"yes, full"**: packages A and B, 189 to 360 hours, 11,300 to 21,600 euros without VAT. Or tell me what to change.
