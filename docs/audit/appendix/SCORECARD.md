# Scorecard: all questions and answers

*Belongs to 01-EXECUTIVE-SUMMARY.md and MASTER-AUDIT-REPORT.md, part B. State of 24 December 2026.*

## How the points are given

| Points | Meaning |
|---|---|
| 0 | Missing, or broken for the person who needs it |
| 5 | A beginning: code, draft or text exists, nobody can use it |
| 10 | Works in part, or only in the normal case |
| 15 | Works. Known smaller gaps remain |
| 20 | Works, and a test proved it |

- Five questions per area, 0 to 20 points each, so 100 at most. The sum is calculated by a script.
- The points describe what works **today** for a real person on the live version. The prepared repair does not count, because it is not installed.
- An area without evidence is marked NOT ASSESSED. We do not estimate it.
- Codes such as BE-01 are findings in FINDINGS-REGISTER.md.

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

## The questions

**Business model: 35 of 100** (02-BUSINESS-MODEL.md)

| Question | Points | Evidence |
|---|---|---|
| Do both sides gain? | 15 | Yes, for the way home: the driver keeps about 73 euros more to Paphos and 38 to Limassol, the job giver gets 20 and 10 (calculated) |
| Is it clear who pays whom? | 5 | One price field for two different amounts (LEG-03) |
| Is it allowed? | 5 | Rules were found in web searches, no official page could be opened. No written answer exists (LEG-01) |
| Does the product follow the model? | 5 | None of the 12 principles is fully in place |
| Is the supply of jobs secured? | 5 | Your own agency could start. No signed company was shown to us (CMP-16) |

**Product-market fit: NOT ASSESSED** (14-GROWTH-STRATEGY.md)

The phone trial in February. No driver has completed a job yet, so there is nothing to measure.

**User experience: 25 of 100** (05-UI-UX-AUDIT.md)

| Question | Points | Evidence |
|---|---|---|
| Can a driver finish the main task? | 0 | No. The list stays empty and accepting does nothing (BE-01, BE-02) |
| Are frequent tasks quick? | 5 | Repeating a trip: 11 taps, 23 characters, about 33 to 59 seconds. Target 10 to 15 |
| Are failures explained? | 5 | In 30 places the app says "done" or "nothing there" although something failed (FE-03) |
| Does it speak like a driver? | 5 | English office words: leg, claim, handoff. Greek on five pages (FE-14, UX-42) |
| Is it easy to find the way? | 10 | Five entries at the bottom are right. 24 of 43 pages are broken |

**Visual design: 40 of 100** (05-UI-UX-AUDIT.md)

| Question | Points | Evidence |
|---|---|---|
| Does it look tidy and consistent? | 15 | Yes, on all pages behind the login |
| Has it an identity of its own? | 5 | Name with a good meaning, but no icon and the look of a software template |
| Is the text big enough? | 5 | One third of it is 12 px or smaller, on the posting form two thirds (UX-28) |
| Can it be read in daylight? | 5 | Dark page only, contrast too low on most pages (UX-29, UX-31) |
| Are empty, waiting and error states designed? | 10 | Friendly, but they also appear after a failure (FE-03) |

**Mobile usability: 35 of 100** (06-FRONTEND-AUDIT.md)

| Question | Points | Evidence |
|---|---|---|
| Does everything fit on a phone? | 10 | Yes, except the job list, which runs over the edge (UX-32) |
| Are the buttons big enough? | 10 | 87 of 258 are too small for a thumb (UX-30) |
| Can it be installed? | 0 | No icon, no offline copy, no alerts (FE-05) |
| Does it survive a weak signal? | 5 | Pages break and texts are lost (FE-04, FE-07) |
| Can it be used with one hand? | 10 | The bar at the bottom is right, its words have 10 px |

**Frontend quality: 45 of 100** (06-FRONTEND-AUDIT.md)

| Question | Points | Evidence |
|---|---|---|
| Is the base modern? | 15 | Yes. Security updates for this main version end on 31 January 2027 (FE-09, reported) |
| Is the code well ordered? | 15 | Clear folders, one language, few packages |
| Does it notice failures? | 5 | 23 of 39 places that save and 72 of 73 that read ignore the answer (FE-03) |
| Does it fit the real database? | 5 | 59 mismatches in 24 files (BE-21) |
| Do checks protect it? | 5 | Type check yes. No style check, no test opens a page (OPS-03) |

**Backend quality: 40 of 100** (07-BACKEND-AUDIT.md)

| Question | Points | Evidence |
|---|---|---|
| Is the base simple and suitable? | 15 | One app, one database, no unneeded servers |
| Are the rules of a job protected? | 0 | In 25 of 25 tests with two drivers nobody had the job, and the page told neither of them (BE-01) |
| Do the calls fit the database? | 10 | 38 of 219 cannot work (BE-21) |
| Does anything run by itself? | 0 | No timer, no message to a phone (BE-09, BE-13) |
| Are outside services checked? | 15 | Signatures of the message and payment services are checked. The services are switched off |

**Database architecture: 40 of 100** (08-DATABASE-AUDIT.md)

| Question | Points | Evidence |
|---|---|---|
| Keys, types, times, amounts? | 20 | Correct in all 40 own tables |
| Does the main table fit the business? | 5 | Five kinds of listing and two amounts do not fit into it (BE-11, LEG-03) |
| Can it be rebuilt from the repository? | 0 | No. Three of the change files fail (OPS-02) |
| Does it protect an agreed job? | 0 | No (BE-01) |
| Is it fast? | 15 | Yes, also with 10,000 invented drivers, except the list of conversations |

**Security readiness: 30 of 100** (09-SECURITY-PRIVACY.md)

| Question | Points | Evidence |
|---|---|---|
| Sign-in and keys? | 15 | Run by a specialised company. No key in the public history of the code |
| Access rules? | 5 | Exist for all own tables, but need tightening (details private, SEC-01 to SEC-07) |
| Protection of the administrator? | 5 | Pages are closed to others. No second factor (SEC-20) |
| Record, alarm, plan for an incident? | 0 | None (SEC-30, SEC-31) |
| Packages and browser protection? | 5 | 13 packages with known weaknesses, no protective headers (OPS-13, SEC-21) |

**Privacy readiness: 15 of 100** (09-SECURITY-PRIVACY.md)

| Question | Points | Evidence |
|---|---|---|
| Privacy notice and terms? | 0 | Both pages answer "not found" (LEG-06) |
| Does everybody see only what they need? | 5 | Not yet, see access rules |
| Are licence photos safe? | 5 | They are lost on the way. Nothing leaks, nothing arrives (SEC-15, SEC-16) |
| Can a person get and delete the own data? | 0 | No. Deleting by hand damages the jobs of colleagues (LEG-13) |
| Place of the data and contracts? | 5 | Database in Ireland, server in the United States, no folder with contracts (OPS-07, LEG-19) |

**Performance: 60 of 100** (11-PERFORMANCE.md)

| Question | Points | Evidence |
|---|---|---|
| Public pages? | 20 | 98 to 100 of 100 points on the live site, main content after 0.9 seconds |
| How fast is the first job visible? | 10 | 4.6 seconds on slow 4G. 1.6 in our trial (PERF-03) |
| Is the server near the data? | 5 | Server in the United States, database in Ireland (PERF-01) |
| Are the pages light and stable? | 15 | Yes. The feed loads a hidden map of 289 KB (PERF-04) |
| Does it stay fast with more content? | 10 | Yes, except the list of messages: 7.6 seconds with 21 conversations at a delay of 0.08 seconds (PERF-02) |

**Scalability: 40 of 100** (08-DATABASE-AUDIT.md)

| Question | Points | Evidence |
|---|---|---|
| Can the hosting grow without a rebuild? | 15 | Yes, on paid plans |
| Can the database hold many rows? | 15 | Tested with up to 50,000 invented drivers |
| Do the screens ask economically? | 5 | Each open board loads the whole list after every change. Expensive from about 1,000 drivers (PERF-05) |
| Does daily work run without hands? | 0 | No. Approval by hand does not work either |
| Can it take a second country? | 5 | Places, fares and rules of Cyprus stand in the code |

**Reliability: 10 of 100** (12-INFRASTRUCTURE.md)

| Question | Points | Evidence |
|---|---|---|
| Backup and a tested restore? | 0 | None (OPS-06) |
| Is it always on? | 0 | The free database falls asleep. On the day of the audit it was asleep (OPS-05) |
| Is a change tested before it goes live? | 5 | Only the build. No test runs by itself (OPS-01) |
| Does somebody hear about a failure? | 0 | Nobody (OPS-10) |
| Does it recover from small failures? | 5 | "Try Again" helped in 0 of 11 cases, loading the page again in 11 of 11 (FE-07) |

**Marketplace functionality: 10 of 100** (07-BACKEND-AUDIT.md)

| Question | Points | Evidence |
|---|---|---|
| Publish? | 10 | Works, but three of the five situations cannot be entered (BE-11) |
| Find? | 0 | The list stays empty although jobs exist (BE-02) |
| Agree, with one winner? | 0 | No (BE-01) |
| Do the trip and finish it? | 0 | An agreed job has no page of its own (UX-02) |
| Match and tell the right driver? | 0 | Nothing compares the way home with open jobs (BE-12) |

**Driver verification: 15 of 100** (07-BACKEND-AUDIT.md)

| Question | Points | Evidence |
|---|---|---|
| Collect the papers? | 10 | The form works, the photos are lost (SEC-15) |
| Check and approve? | 0 | The administrator always sees 0 applications (BE-08) |
| Watch end dates? | 0 | No date is stored (LEG-05) |
| Is the licence check complete? | 5 | Not yet (details private, BE-05). It must be complete before real drivers join |
| Does the badge mean "checked"? | 0 | A paid plan switches it on (SEC-25) |

**Administration: 15 of 100** (07-BACKEND-AUDIT.md)

| Question | Points | Evidence |
|---|---|---|
| Is the area closed to others? | 10 | Yes, but without a second factor |
| Approve and suspend a driver? | 0 | Neither works (BE-08, BE-05) |
| See and settle a job? | 0 | The page reads an old table (BE-17) |
| Correct figures? | 5 | The page opens, the numbers come from old tables (BE-35) |
| A record of decisions? | 0 | None (SEC-30) |

**Monetization readiness: 15 of 100** (13-MONETIZATION.md)

| Question | Points | Evidence |
|---|---|---|
| One clear price? | 5 | Three plans and three commission rates beside "no commission" (BE-18) |
| Is the benefit proven before paying? | 0 | No trip was ever filled |
| Does paying work? | 5 | Code for two providers, no keys, known faults (BE-19) |
| Invoice, VAT, cancelling? | 0 | Missing (LEG-18) |
| Does the price cover the running costs? | 5 | No. 7.93 of 9.99 euros stay after VAT and card fee, but running costs are about 700 to 1,000 euros a month. On the expected path the passes do not cover them before 2030 (18-FINANCIAL-PROJECTIONS.md) |

**SEO: 30 of 100** (14-GROWTH-STRATEGY.md)

| Question | Points | Evidence |
|---|---|---|
| Can search engines read the pages? | 15 | Yes. 100 of 100 points in the technical test |
| Own address? | 0 | No, a test address of the hosting company (OPS-12) |
| Own titles and descriptions? | 5 | One for all pages (GRO-05) |
| Useful content? | 5 | One start page and one price page, partly untrue (LEG-10) |
| Languages and private pages? | 5 | No address per language. The hotel form can be found (GRO-06) |

**Analytics: 20 of 100** (14-GROWTH-STRATEGY.md)

| Question | Points | Evidence |
|---|---|---|
| Are visitors counted? | 0 | No |
| Are the steps of a driver recorded? | 5 | Only the time stamps of the tables |
| Are there figures for the owner? | 5 | One page with old tables (BE-35) |
| Is there a target figure? | 10 | Your 90-day plan names five goals. Nothing measures them |
| Are costs and use watched? | 0 | No limit, no alarm (OPS-17) |

**Commercial launch readiness: 5 of 100** (20-LAUNCH-CHECKLIST.md)

| Question | Points | Evidence |
|---|---|---|
| Does the core path work? | 0 | No |
| Are law and texts settled? | 0 | No |
| Do companies give jobs? | 0 | No signed company was shown to us |
| Can it be operated safely? | 5 | It runs, but without backup and alarm |
| Can people pay and get help? | 0 | No |
