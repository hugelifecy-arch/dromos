# 01 Executive summary

*DROMOS audit, 24 December 2026. Evidence basis: the complete code (commit 4684151), the structure of the live database (read only), working copies with invented drivers, measurements of the live site, market and law from reported sources. Nothing was changed in the app, on the live site or in the live data.*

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

## Scorecard

Each area gets five questions. Each answer gives 0 (missing or broken), 5 (a beginning), 10 (works in part), 15 (works with known gaps) or 20 points (works, and a test proved it). The points describe **today**, not the idea and not the prepared repair. All questions and answers: [appendix/SCORECARD.md](appendix/SCORECARD.md).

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

The 19 assessed areas have an average of 28. Do not steer by this number. One zero in "accept a job" weighs more than all other points together.

## What we could not assess

| Open | What is missing |
|---|---|
| Whether drivers want it | Real drivers. No interview was part of this audit |
| Whether the way home from another district is allowed | A written answer of a lawyer and of the Licensing Authority |
| Sign-up mails, photo storage, live alerts, payments | Keys and a test project |
| Whether the settings of your accounts are safe | Only you can see them. One to two hours |
| How fast the app reacts in the hand of real people | Visitors, and a small measurement |

## Where to go next

- Everything on one long page: [MASTER-AUDIT-REPORT.md](MASTER-AUDIT-REPORT.md)
- What you would approve now: [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md)
- All 247 findings: [FINDINGS-REGISTER.md](FINDINGS-REGISTER.md). All 107 tasks: [PRIORITIZED-TASKS.csv](PRIORITIZED-TASKS.csv)
