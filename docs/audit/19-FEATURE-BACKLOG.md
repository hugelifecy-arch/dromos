# 19 Feature backlog: what to build, what to take away, what can wait

*Evidence basis, 24 December 2026: 121 functions and 43 pages were checked one by one (04-FEATURE-INVENTORY.md). Hours are **estimates** for one experienced human developer, with tests. Costs use 60 euros an hour (**Assumption**), without VAT. Dates show the full order. In the small order, our advice, everything that waits for gate 3 comes later, and the app opens about end of July (IMPLEMENTATION-PLAN.md, chapter 6).*

## Short summary for the founder

**State.** DROMOS already has too many functions, not too few. Of 121 functions, 4 work fully and 35 are broken. A driver sees an airport queue, a demand map, a tax page and hotel plans, but cannot take one job.

**What matters most**

1. **Three things decide in the first year:** jobs from companies, an alert on the phone, and checked papers. Everything else supports them.
2. **Sixteen things go away or are switched off, thirteen of them in the first week.** The three packages for these thirteen take 19 to 38 hours and make the app better at once.
3. **Of your 23 future ideas, 2 are needed for the launch, 2 for charging money, 5 make the product better or harder to copy.** The other 14 can wait or are not needed.

**What to do first**

1. Switch off what cannot work (DR-009 and DR-010, together 12 to 24 hours), and bring the ready-made software parts to safe versions (DR-017, 4 to 10 hours).
2. Bring the core path to life. In the small order, our advice, this waits for gate 3 on 4 March, and the new core does it (DR-045 to DR-056). In the full order the prepared repair does it before (DR-022 to DR-033).
3. After gate 3 build the two lists with clear money, then papers and alerts.

| Key number | Value |
|---|---|
| Work packages | 107, of them 26 P0, 59 P1, 15 P2, 1 P3, 6 P4 |
| Hours for the first year | 1,011 to 1,793 |
| Of these before the app opens for all members, in the full order | 189 to 360 until 4 March, then 385 to 670 |
| Later ideas with a condition | 132 to 239 hours |

**What we do not know.** Which function drivers would really miss. The list below follows evidence from code, market and law. The first ten drivers can still change the order.

## 1. When does an idea get on the list?

Four questions. One "no" means: not now.

1. Does it bring a **job**, a **free car** or **trust** into DROMOS within three months?
2. Did somebody ask for it who has already given or driven a job?
3. Is it legal without a new question to the lawyer?
4. What do we take away for it?

**Rule until gate 5 (31 May 2027):** five places at the bottom of the screen (Home, Jobs, New, My trips, Profile), two big buttons, one question per screen. A new function replaces an old one of the same size. It never gets a sixth place.

## 2. Your own priority list, one by one

| Your wish | Your rank | Our rank | What we recommend |
|---|---|---|---|
| Automatic return-journey matching | P0 | **P1**, first by hand | You are right: this is the reason to use DROMOS. But software can only match jobs that exist, places it knows and alerts that arrive. From 3 February at the earliest, and only with the lawyer's written yes, a person matches by phone. After the app has opened for all members, it takes over (DR-072, 44 to 70 hours) |
| Separate available vehicles and available jobs | P0 | **P0 for the money question, P1 for the two lists** | Agree. The mixture also shows wrong who pays whom. The question "Who pays whom?" comes with the trial version (DR-027). The two lists come before the app opens for all (DR-045, DR-052, DR-053, DR-054, together 80 to 140 hours) |
| Instant mobile push notifications | P0 | **P1**, before the app opens | Agree. A driver on the road does not open an app to look. Push is free. SMS only for urgent messages that nobody opened (DR-060, DR-061, 64 to 104 hours) |
| Driver verification and reliability | P0 | **P0** | Agree, and it is the most important of your eight. Until the app can do it, a person looks at the papers. In the app: DR-058 and DR-059, 42 to 74 hours. Reliability starts with facts: "12 jobs kept, 0 cancelled". No stars |
| Live flight tracking | P1 | **P2**, autumn | Useful, but nobody joins because of it. The airports show arrivals for free. First the invented flight times go (DR-009). Real times follow at the job itself (DR-096, 24 to 44 hours, about 18 euros a month) |
| Voice-assisted posting | P1 | **P4** | For the daily case, two taps take 4 to 7 seconds and speaking takes 14 to 21 (**Calculation**, 15-AI-AUTOMATION.md). A driver can already use the microphone key of the phone keyboard. Paste a booking message comes first (DR-095) |
| Earnings and fuel savings dashboard | P1 | **P2**, small | One page: "What DROMOS brought me this month" (DR-082, 15 to 26 hours), ready before anybody pays. Not "fuel saved": a filled way home burns the same fuel. Show "kilometres not driven empty" |
| Travel agency and hotel portal | P2 | **Split** | A simple account for companies that give jobs is P1 and comes before most driver functions (DR-064, 10 to 18 hours). The portal for hotels waits (DR-100) |

## 3. What is missing, in the order of its commercial importance

This answers part D of your brief. The question behind the order: what makes a driver come back a second time, and later pay?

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

## 4. What to take away, make simpler, or postpone

*"Do not turn this product into an overloaded application."* This chapter is our answer to that sentence.

### 4.1 Take away or switch off first

Thirteen of the sixteen go in the first week (DR-009 to DR-011). The price limits follow in days 15 to 30 (DR-027), Turkish with the new texts (DR-051), old files and tables in steps.

| What | Why | Finding |
|---|---|---|
| Airport queue with numbers | It looks like the official rank and may be a legal problem. DROMOS has no right to give out places | LEG-07 |
| Demand map | Always ends in an error. A map needs months of real trips | BE-26 |
| Tax page | Rates and base are not right in our reading of the rules (an accountant must confirm). A wrong number harms the driver | LEG-11 |
| Flight page with invented arrival times | A driver could miss a customer because of it | BE-14 |
| Price limits and "suggested price" | The state sets the fares. Two amounts are mixed | LEG-02, LEG-14 |
| Social wall as the first screen | It is empty, and a driver wants jobs, not posts | UX-05 |
| Hotel area, quote widget, page for company accounts | Guests see a price that is called "regulated", and a booking promises a driver who does not exist | LEG-16, UX-58, UX-48 |
| Three paid plans, upgrade page, commission of 15, 8 and 3 percent | 15 percent is exactly Bolt's rate. The promise is "no commission" | LEG-10, BE-18 |
| Verified badge that comes with a paid plan | Trust cannot be for sale | SEC-25 |
| Price offers back and forth | Nobody can use them, and one amount is changed without a trace | BE-28 |
| Hand-over list in its present form | It comes back later as part of "own colleagues" | BE-29 |
| Buttons, switches and forms without a function | Each one costs trust | UX-12, FE-19 |
| Kyrenia as a district | Licensed taxis of the Republic do not work there | LEG-28 |
| Turkish in the language list | No text exists | FE-15 |
| The request to send licence scans by e-mail | Papers do not belong in a mailbox | LEG-08 |
| The old ride-sharing marketplace, unused files, and a picture file that does not belong to the product | They confuse every new developer. Local helper files and the picture go by 17 January (DR-019), unused files and old tables in months 7 to 12 (DR-098) | DB-02, FE-10, FE-23 |

### 4.2 Make simpler

| Today | Better | Package |
|---|---|---|
| Registration with 9 screens and 31 taps | In the trial a person registers the driver. Later two steps with a code to the phone | DR-084 |
| One form for everything, opens on the wrong tab | Two forms: "I'm going back empty" and "I have a job to give" | DR-053, DR-052 |
| Seats, suitcases and car typed each time | They come from the registered car | DR-053 |
| Three plans | One price: 9.99 euros for 30 days that start with a job. The first two jobs are free | DR-091 |
| Star rating | Counts of kept and cancelled jobs, from the history | DR-082 |
| Ten office pages, six of them broken and two with old figures | One work list: what waits for me today? | DR-026, DR-086 |

### 4.3 Postpone, with the condition that brings it back

| What | Comes back when | Hours |
|---|---|---|
| Portal for hotels and agencies, DR-100 | 100 active drivers in one direction, 60 percent of jobs filled for eight weeks, five hotels ask on their own | 80 to 132 for a real portal ([02, chapter 10](02-BUSINESS-MODEL.md)). Repairing today's hotel pages: 20 to 35 more |
| Several drivers or a dispatcher screen for companies | 100 active drivers, and three fleets that exchanged 30 jobs a month for three months ask for it | 24 to 40, dispatcher screen 60 to 100 |
| Posting by WhatsApp text, DR-101 | After the paste function has passed its test, and drivers ask for it | 24 to 44 |
| Own voice service, DR-102 | A test with 100 recordings from parked cars reaches the pass mark | 24 to 40 |
| Second way to pay (JCC), DR-103 | Drivers cannot pay with the first one | 12 to 20 |
| Price offers between two professionals, DR-104 | The lawyer has answered question L4, and one third of the jobs needs a call about the amount | 12 to 20 |
| Two jobs in a row, forecast, learned ranking, DR-105 | 1,000 finished jobs and twelve months of data | 40 to 80 |
| Apps in the stores | More than 20 percent of approved drivers have no alerts after personal help, or about 250 active drivers | 70 to 130, see 06-FRONTEND-AUDIT.md, chapter 11.8 |

## 5. Your 23 future features

Classes from your brief: **Essential for launch**, **Essential for monetization**, **High-value improvement**, **Competitive advantage**, **Future expansion**, **Unnecessary at the current stage**.

| No. | Feature | Class | Reason and smallest useful version |
|---|---|---|---|
| 1 | Live driver availability map, with consent | Unnecessary at the current stage | With 50 drivers the map is empty, and a web app cannot send a position when the screen is off. One tap "I'm at Larnaca Airport until 15:00" does the same job without following anybody |
| 2 | Private trusted driver circles | **Competitive advantage** | Own colleagues inside DROMOS are hard to copy. First version: add a colleague by number or QR code (DR-076). Later as a choice: "my colleagues see it first for ten minutes" (4 to 8 hours) |
| 3 | Favourite drivers | High-value improvement | The same list as number 2. No second function |
| 4 | Preferred commercial partners | High-value improvement | A company marks drivers who did good work. The same list again, from the side of the company. Contracts between companies stay outside DROMOS |
| 5 | Automatic return journey matching | **Essential for monetization** | The reason to pay. By phone first, then DR-072 |
| 6 | Recurring transfer schedules | High-value improvement | "Every Tuesday at 09:00", 8 to 14 hours, after matching |
| 7 | Smart route alerts | **Essential for launch** | "Tell me about jobs from Larnaca Airport to Paphos." This is the alert in DR-061. At most one message per plan and hour, quiet hours at night |
| 8 | Flight arrival board | Unnecessary at the current stage | Both airports show it for free. A link is enough. Useful is the landing time at the own job (DR-096) |
| 9 | Digital transfer vouchers | Future expansion | Now only a checklist: booked airport pick-ups need a paper of the job giver (reported, notice without a date). A printed paper (8 to 14 hours) when the text of the authority is known |
| 10 | Driver earnings dashboard | **Essential for monetization** | One page per month from finished jobs (DR-082) |
| 11 | Operating expense tracking | Unnecessary at the current stage | This is the work of the accountant. It brings no job |
| 12 | Fuel savings calculator | Unnecessary at the current stage | The idea is not right: the driver goes home anyway and burns the same fuel. One line in number 10 shows kilometres not driven empty |
| 13 | Vehicle maintenance reminders | Unnecessary at the current stage | The car and the garage already do it |
| 14 | Insurance renewal reminders | **Essential for launch** | Expired papers must stop a listing the same day. Reminders 30, 14 and 3 days before (DR-058) |
| 15 | Driver calendar synchronization | High-value improvement | Small version: the button "Add to my calendar" at an agreed job, 2 to 4 hours (own estimate). No reading of private calendars |
| 16 | Hotel booking portal | Future expansion | Not in 2027. A hotel needs a car in ten minutes, DROMOS is made for booked trips |
| 17 | Travel agency booking portal | Future expansion | The simple account for job givers comes first (DR-064). A portal needs its own proof (02-BUSINESS-MODEL.md, chapter 11) |
| 18 | Fleet dispatch software | Unnecessary at the current stage | Others already sell it in Cyprus. It would change DROMOS from a neutral board into office software |
| 19 | Private company marketplaces | Future expansion | A second closed board splits a small market. Only as an entrance to the same list |
| 20 | External booking system integrations | Future expansion | Only with a signed order. Jobs coming in are good, boards going out are not |
| 21 | API access | Future expansion | The same work as number 20: 60 to 100 hours |
| 22 | White-label solutions | Unnecessary at the current stage | 120 to 250 hours for one possible customer, paid back after six years or more |
| 23 | International expansion | Future expansion | After two good summers in Cyprus. Taxi law ends at every border, so each country is a new legal project |

**Count:** essential for launch 2, essential for monetization 2, competitive advantage 1, high-value improvement 4, future expansion 7, unnecessary at the current stage 7.

## 6. Good ideas that were not on your list

Classes as in chapter 5. **Essential for launch:** "I need an answer by 18:00", the rule against taking customers away, the busiest hours, the two lists. **Essential for monetization:** no fee in a month without an agreed job. **High-value improvement:** the share link and the four small helpers.

| Idea | Why | Where |
|---|---|---|
| Share link into existing groups, with live status | Groups become the entrance instead of the enemy | DR-037 |
| "I need an answer by 18:00" at every job | Takes the greatest fear of a company: to stand there without a car | DR-052 |
| Rule against taking customers away | Costs one page and answers the unspoken question of every job giver | DR-028 |
| Work in the busiest hours only, when the free cars also come in these hours | Five cars and five jobs in 16 hours give one match, in six hours almost two (**Calculation**, 02-BUSINESS-MODEL.md). If only the jobs are bundled and the cars are not, it gets worse | DR-035 |
| Ask each company for two lists: arrivals and departures | Arrivals are jobs. Departures show where a car will be empty | DR-021 |
| No fee in a month without an agreed job | Tests honesty in winter and keeps members | 13-MONETIZATION.md |
| Four small helpers without paid AI: a hint to the microphone key, ready phrases in three languages, a help page, a weekly report by e-mail | They answer questions before they reach you. 19 to 30 hours, **not yet in the sums below**, because nothing depends on them | 15-AI-AUTOMATION.md, chapter 10.2 |

## 7. The backlog in numbers

| Theme | What it gives the driver or you | Packages | Developer hours | Euros |
|---|---|---|---|---|
| **Safe and honest** | Nothing dangerous, nothing untrue, no dead button | 10 | 42 to 83 | 2,500 to 5,000 |
| **Market test** | Real jobs by phone, counted trips, five gates | 11 | 20 to 36 | 1,200 to 2,200 |
| **Law and privacy** | Written answers, texts, the right to delete | 8 | 40 to 74 | 2,400 to 4,400 |
| **Solid ground** | Backup, test copy, alarms, tests that stop a bad release | 12 | 105 to 198 | 6,300 to 11,900 |
| **One complete job** | The core path works from sign-up to "finished" | 8 | 47 to 85 | 2,800 to 5,100 |
| **Look, words, languages** | Greek, English, Russian, readable in the sun, clear messages | 9 | 123 to 215 | 7,400 to 12,900 |
| **Jobs and free taxis** | Two lists, clear money, 15-second posting, matching for the way home | 14 | 242 to 416 | 14,500 to 25,000 |
| **Reach the driver** | Alerts on the locked phone, bad signal, share link, search basics | 6 | 91 to 154 | 5,500 to 9,200 |
| **Papers and trust** | Checked papers, base area, suspension, own colleagues, job-giver accounts | 10 | 162 to 288 | 9,700 to 17,300 |
| **Money** | Proof of value, one plan, invoice | 7 | 51 to 90 | 3,100 to 5,400 |
| **After the opening** | Real flight times, paste a job, less old code | 6 | 88 to 154 | 5,300 to 9,200 |
| **Later, only with proof** | Portal, bot, voice, price offers, forecast | 6 | 132 to 239 | 7,900 to 14,300 |
| **Together** | | 107 | 1,143 to 2,032 | 68,600 to 121,900 |

- Every package with steps, acceptance criteria, dependencies and source: `PRIORITIZED-TASKS.csv`. It can be imported into GitHub Issues or Jira. **Nothing was published there.**
- In which week each package comes: 17-DEVELOPMENT-ROADMAP.md.
- Which finding stands behind it: FINDINGS-REGISTER.md.

## 8. What we could not decide from here

| Question | Who can answer it |
|---|---|
| Which function would a driver miss first? | The first ten members, after two weeks |
| In which form do companies receive bookings: chat, e-mail, PDF, table? | Your own travel agency, in one hour |
| Do drivers want to see their colleagues first, or all jobs at once? | A test in the first summer. For jobs within three hours: always all at once |
| Does a voice function help older drivers? | Ten interviews. Ask how they send messages today, and let five drivers dictate ten jobs each into a note on their own phone |
