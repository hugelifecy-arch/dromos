# 07 Backend and API audit

*This document answers: what does the server side do today, and what fails? How must jobs, matching, airport, messages and figures work so that drivers can rely on them?*

*Evidence basis: commit 4684151 and the structure of the live database, read on 24 December 2026. All tests ran in a local copy with invented data. Nothing was installed on the live system.*

**In short**

1. **The base is sound.** One web app, one database, no rewrite. What is missing are the rules of a marketplace.
2. **Today no driver can take, discuss or finish the job of another driver.** 38 of 219 database calls in the code cannot work. In 30 places the page looks normal although something failed.
3. **What to do first.** First week: switch off the pages that cannot work, repair Sign Out. January: the prepared repair in a test project. From mid February at the earliest: for 5 to 10 drivers whom you know. If you pay a developer, leave the repair out, because the new model replaces it. The new model, alerts and papers come after gate 3, the decision of 4 March after the phone trial (chapter 13).
4. **Two drivers must never get the same job.** With the simplest repair the function answers "success" 382 times for 10 jobs. With our function there was one winner in 100 of 100 rounds with 50 drivers.
5. **Every change of a job goes through one database function.** App, office (admin area) and a later bot use the same one.
6. **One table, five kinds, two lists: Jobs and Free taxis.** Two amounts stay apart: what the passenger pays, and what the two drivers settle. A free taxi has no price. A colleague answers it with a job.
7. **Matching starts with a formula every driver can check.** In the example of your brief the trip to Paphos brings 73 euros more than driving home empty, the trip to Limassol 34. Under the strict base area rule a Paphos taxi sees only the first one. The second goes to a Limassol taxi and brings 38.
8. **Messages:** in the app, then a free alert on the locked phone, then an SMS, only when it is critical and nobody opened it.
9. **The airport module has no queue.** Real flight times come later and cost about 18 euros a month.
10. **The licence check must be complete before real drivers join** (details private). No real job before the lawyer's written yes.

Labels: **Verified** (tested, or read in code or data), **Reported** (from a named source), **Observation**, **Assumption**, **Calculation**, **Recommendation**, **Needs access**, **Needs legal advice**. Without a label, a statement about today's code is Verified and a statement about the target is a Recommendation.

## 1. State, and what is prepared

**Why nobody noticed.** The type check, the build and all 170 automatic checks are green. They test calculations, and where they touch the database they use a home-made imitation (QA-02). No test opens a page with the real structure and two drivers.

**What is good and stays.** Supabase (database) and Next.js (web app). The signature checks for Twilio (WhatsApp), Stripe and JCC (cards). Calculations kept apart from the database, the licence form, the community part.

**What this audit wrote and tested.** The files are in the appendix. They are not part of the product yet.

| Part | What it does | Result in the copy |
|---|---|---|
| [Step B, target model](appendix/07-target-model.sql) | Five kinds of listings, all steps of a job, papers, base area, suspension, problems, who may read what | See 8.8 |
| [Step C, messages](appendix/07-messages.sql) | Queue with quiet hours and new tries | 600 messages, 5 senders, none sent twice |
| [Step D, owner figures](appendix/07-owner-figures.sql) | 26 lines for the 21 figures of your brief | 26 as worked out by hand |
| [Step E, routes and plans](appendix/07-routes-and-plans.sql) | Usual routes, regular trips, private diary | Five runs at once, nothing published twice |
| [Measuring](appendix/07-measuring.sql) | Filled returns per week, visits without cookies, health per direction | As worked out by hand |
| [Matching](appendix/07-matching.mjs), [cases](appendix/07-matching-cases.mjs) | Which job fits the way home, and why | 17 cases. The example stays the same with 240 other sets of assumptions |

Step A: see 8.4. Three later reviews tried to break the files. What they found is corrected, and the final files were built from zero and tested once more (8.12).

## 2. Architecture

### 2.1 Today

An **endpoint** is an address that the app calls to read or change data. **Access rules** are conditions inside the database that decide for each row who may see or change it. There are four ways to the data, and each has its own rules. So one rule stands in several places (6.1):

| Way | Database calls | Of these writing | Who checks the business rule |
|---|---|---|---|
| Browser directly | 45 in 18 files | 34 | Access rules |
| Page built on the server | 62 in 22 files | 5 | Access rules, a little in the page |
| Endpoint | 40 in 16 files | 21 | Code of the endpoint |
| Service in `src/lib` | 72 in 8 files | 40 | The service. 22 calls are in two files that nobody uses |

The server code runs in the United States, the database is in Ireland. So every question of a server page crosses the ocean twice (PERF-01, [11](11-PERFORMANCE.md)). Outside services (Twilio, Stripe, JCC, flight data, AI) are switched off.

### 2.2 The target

One way for every change:

```mermaid
flowchart LR
  P["App on the phone"] --> SRV["Thin server functions:<br/>who asks, is the input complete"]
  AD["Office"] --> SRV
  B["Bot, later"] --> SRV
  SRV --> F["Database functions: publish, take,<br/>answer, start, finish, cancel, approve"]
  F --> T[("Listings, turns, history")]
  F --> O[("Message queue")]
  C["Scheduler, every minute"] --> E["Clean-up"] --> T
  C --> W["Message sender"]
  O --> W --> PU["Phone alert, SMS, e-mail"]
  P -. "reads through access rules" .-> T
```

1. **Read** directly, protected by access rules.
2. **Change** a job only through a database function. It checks person, state and time in one **transaction**: either everything is stored or nothing.
3. **Every event** writes one line of history and one entry in the message queue in the same transaction.
4. **Repeating is harmless.** Each request carries a number. The same number gets the same answer.

**Where the code lives:** `src/server/` for the thin functions and input checks, `supabase/migrations/` for the database functions, `src/lib/` only for pure calculations.

**Rejected:** separate services, a second backend server, another database product, a rewrite. One database is enough. The list with 2,000 open jobs answered in 13 to 21 ms, and one new job is compared with 1,000 drivers in about 2 ms. Tests with up to 50,000 drivers: [08](08-DATABASE-AUDIT.md).

## 3. Service by service

The full review of 20 modules in `src/lib` is list 8 in the [lists for the developer](appendix/07-endpoints.md).

| Verdict | Modules | Reason |
|---|---|---|
| Replace, then delete | Steps of a job, price offers, hand-over | Used by no page, or refused at both ends (BE-01, BE-28, BE-29, BE-41) |
| Remove limits and suggestion, keep a table of official fares | Price calculation | Between Paphos and Larnaca it refuses everything above 91.76 euros, and the official day fare from Paphos Airport to Larnaca is 105 (LEG-02, LEG-14) |
| Replace by one list of places | District finder, two lists of places | 13 of 20 test names fail, among them Λάρνακα and Πάφος. "Vulcan" is read as Larnaca (BE-16) |
| Build new, small | Flight matching | Asks for columns that do not exist, four gaps (BE-24) |
| Keep switched off | WhatsApp bot, voice, JCC | BE-30, LEG-21, BE-36, BE-19 |
| Hide or remove | Demand map, tax estimate, hotel portal, business calculation with 19 and 29 euros | BE-26, BE-34, LEG-11, UX-58, LEG-16, BE-18 |
| Repair or use | Live updates, server connection, table descriptions, translation file | PERF-05, FE-06, BE-21, FE-14 |

## 4. What fails silently

"Silent" means: something failed, and the person sees a normal page or even a success message. We found 30 such places, 25 of them proven in the copy (FE-03). For a marketplace this is worse than an error page, because people act on it:

- The list of jobs says "No legs available", but the request failed.
- The office says "All caught up!", but an application is waiting.
- The registration says "Application submitted", but the photos are lost.

**Two causes explain almost all of them.** The code reads only the data and not the error. And when an access rule refuses a change, the database reports no error, it changes 0 rows and says "ok".

**The remedy is two small helpers** in [07-examples.ts](appendix/07-examples.ts). `writeOne` demands that exactly one row comes back. `readList` tells "nothing found" from "could not load, try again". The code check forbids writing without the helper. All 30 places with file and line: list 3 of the appendix.

## 5. The 38 database calls that cannot work

A script compared all 219 database calls in 64 files with the live structure. **38 cannot work, no matter what the driver does** (BE-21):

| Reason | Calls | What it stops | Finding |
|---|---|---|---|
| Access rules that ask each other in a circle | 25 | Chat, price offers, hotels, company accounts | BE-03 |
| The table `airport_queue` does not exist | 6 | Airport page | LEG-07 |
| A link between two tables does not exist | 4 | List of jobs, job page, drivers directory, applications | BE-02, BE-08, BE-32 |
| A column does not exist | 3 | Reports, flight suggestions, JCC | BE-17, BE-24, BE-19 |

**A second fault waits behind the first.** We repaired the first fault of each page to see what comes next. The job page was still "not found", the chat showed only the oldest 50 messages, a price offer said "accepted" and changed nothing. A plan that repairs only the first fault releases broken pages again (list 2 of the appendix).

**Prevention.** Create the description of the tables in the code from the database, so that a wrong name stops the build. Run the comparison on every change, it takes less than a minute. For both, the database must first be buildable from the repository. Today the numbered database files (migrations) 007 and 014 stop on an empty database, and 015 as a consequence (OPS-02, [08](08-DATABASE-AUDIT.md)).

## 6. Topics that touch the whole backend

### 6.1 Where the business rules live

Today the same rule can stand in a screen, an endpoint, a service and an old database function, up to three times with differences (BE-41). **Target:** one owner per rule. Jobs, licences and money: database functions (8.8). Input of a form: one description, used by screen and server.

### 6.2 The server addresses

**Today.** 24 files answer 31 combinations of address and method. The code names three more that do not exist. Two of them are behind buttons (BE-06, QA-12, FE-19).

| Address | What it does | Does it work? |
|---|---|---|
| POST `/api/empty-legs` | Stores a listing | Yes, also impossible and duplicate ones (BE-15, BE-16) |
| GET, POST `/api/driver-verification` | Shows and stores the own application | Yes. Text in "seats" gives a raw database message (SEC-26) |
| GET, POST, DELETE `/api/trusted-drivers` | Trusted colleagues | Yes, but only with a 36-character number (UX-50) |
| POST `/api/handoff/propose`, `/[id]` | Hands a job to a colleague | No, refused at both ends (BE-29) |
| POST `/api/handoff/expire-stale` | Ends old proposals | Nothing starts it (BE-09) |
| GET, POST `/api/flight-matches` | Flight suggestions | No, always empty (BE-24) |
| POST `/api/flights/check` | "Tracks" a flight | No, it invents the time (BE-14) |
| POST `/api/flights/poll` | Reads flights | Switched off (BE-24) |
| GET `/api/heatmap/[z]/[x]/[y]` | Demand map | No, always error 500 (BE-26) |
| GET `/api/tax/export` | File for a quarter | The file comes, all amounts are zero (BE-34) |
| GET, POST `/api/whatsapp/webhook` | Bot | Switched off (BE-30) |
| POST `/api/payments/jcc/checkout`, `/callback` | Card payment by JCC | Switched off. In the test: paid, but no plan (BE-19) |
| POST `/api/subscription/create-checkout`, `/cancel`, `/webhook` | Stripe | **Needs access.** Events can be lost (BE-20) |
| GET, POST `/api/concierge/...` (4 files) | Hotel bookings and quotes | No, refused for the hotel too (UX-58, BE-03) |
| POST, DELETE `/api/admin/tenants...` (2 files) | Creates hotels and staff | Yes (BE-17) |
| GET `/auth/callback` | Ends the sign-in | Yes, errors are not explained (UX-17) |
| POST `/auth/logout` | Sign out | Does not exist (BE-06) |
| POST `/api/settings/vehicle`, `/preferences` | Car. Districts and language, without a button | Do not exist (QA-12) |

**Target.** One address per step, and each one calls one database function. POST `/api/listings/{id}/accept` calls `accept_listing`, for example. Reading goes through the access rules. All 15 rows: list 11 of the [appendix](appendix/07-endpoints.md).

**Version numbers** are not needed while app and server are published together. When a store app or a hotel system calls Dromos one day, addresses start with `/api/v1/`, and an old version stays for six months. A page that was open during a release reloads itself once (FE-07).

### 6.3 Checking what comes in

Of 19 test inputs the posting address stored 8 wrong ones, for example a departure in 2020 or 99 passengers in four seats (BE-15). All 19 with the right answer: list 6 of the appendix. **Target:** two layers. A small free library such as zod gives one message per field. The same limits stand in the database, because office and bot use other ways in.

### 6.4 Sign-in

Supabase handles passwords and sessions, a good choice. Sign Out does not work (BE-06), and a forgotten password has no way back (UX-20). Stronger sign-in: SEC-20, details private. Google sign-in: **Needs access**.

### 6.5 Roles, ownership and access

Roles of the target: visitor, account, approved driver, member of an approved company, administrator.

1. **The database decides, not the screen.** A hidden button is not a protection.
2. **Ownership.** A listing belongs to its poster, a turn to the job giver and the driver who took it, a paper to its driver (8.3).
3. **The server key,** which stands above the access rules, is an exception with a check of the person right before it. The addresses for payment and message companies and for the timer refuse by default (BE-23, details private).
4. **Each database function** has a fixed search path and may be called only where needed. It takes the person from the session, never from a parameter.

### 6.6 Errors

Today one kind of error has several forms ("unauthorized" 17 times, "Unauthorized" 4 times, "forbidden" 10 times). In 14 places of 10 server files a raw database text can reach the user (SEC-26). **Target:** one form for all answers, function `answer` in [07-examples.ts](appendix/07-examples.ts):

`{ "error": { "code": "already_taken", "field": null, "request_id": "8f3c-21" } }`

The app turns the code into a sentence in Greek, English or Russian and shows the request number below it. All codes with their status numbers are in the same file.

### 6.7 Logging and alarms

The app writes 16 lines to the console, eight of them in the browser of the driver, where nobody reads them. When the database went to sleep, nobody was told (OPS-05, OPS-10). **Target:** an error report service, an outside check of the login page and of one health address, and the table `job_runs` ([12](12-INFRASTRUCTURE.md)). First choice for the reports: Sentry, free for one person up to 5,000 errors a month, then 27.16 euros (**Reported**). No passenger name, number or message text ever goes into a log.

### 6.8 Limits for repeated requests

To be set up before real drivers join (SEC-22, details private). For signed-in people a counter in the database, for visitors rules of the hosting firewall, at each paid service a monthly spending limit.

### 6.9 Background work

Nothing runs by itself today (BE-09). **Target:** timers inside the database (Supabase Cron, part of the plan, **Reported**). Only the message sender is started by the hosting ([12, chapter 12.2](12-INFRASTRUCTURE.md)).

| Job | How often | What it does | Twice, or not at all |
|---|---|---|---|
| `expire_listings` | Every minute | Frees run-out reservations, ends old listings, asks job givers without a driver, closes trips after 24 hours | Twice: no effect (tested). Missing: `accept_listing` ignores run-out reservations by itself |
| Message sender | Every minute | Sends what waits | Twice: nothing sent twice. Missing: alarm after 5 minutes |
| Reminders | Every 5 minutes | "Tomorrow" and "in two hours" | One message per trip |
| `people_housekeeping` | Every 15 minutes | When a paper ended, the own entries leave the list. Passenger details are deleted after 30 days | Next run |
| `publish_regular_trips` | Every night, 00:10 UTC | Regular trips of the next three days | Twice: no effect |
| Clean-up by age | Every night, 00:40 and 00:50 UTC | Single events after 90 days. The other periods: [08, chapter 14](08-DATABASE-AUDIT.md) (LEG-13) | Next night |
| Paper check | Every morning | Reminders 30, 14 and 3 days before | One message per paper and day |
| Weekly figures | Monday morning | E-mail with the figures | By hand |
| Airport board, later | Every 15 minutes, 05:00 to 23:00 | Flight times (10.2) | The old value stays, with its time |

### 6.10 Messages from outside services (webhooks)

A webhook is a call from another company to our server, for example "payment received". It can come twice, late or in the wrong order. Today a Stripe event that was not stored is lost (BE-20). A repeated JCC message counts more than once (BE-19). One yes in WhatsApp, delivered five times, gives five listings (BE-30).

**One pattern for all:** check the signature. Store the number of the message in a table `incoming_events` with a unique rule. Already there: answer 200 and stop. Do the work in the same transaction. If anything fails, undo both and answer 500, so that the sender repeats. Ask the service for the present state, do not trust the order.

### 6.11 Outside services and second tries

No call to an outside service has a time limit or a second try. A pretended provider that never answers kept a call open for more than 20 seconds (BE-36). **Rules:** limit 8 seconds. Reading: two more tries after 0.5 and 2 seconds. Writing: a second try only with a repeat key. After five failures in a row a pause of five minutes, and the page says so. The function is `callOutside` in the examples file.

**No outside service may stand between a driver and a job.** Without phone alerts the driver sees everything in the app, and critical messages go out by SMS. Without flight data the typed time counts, without maps the stored distance, without payment a grace period. Only Supabase has no replacement ([12](12-INFRASTRUCTURE.md)).

### 6.12 Steps that belong together, and repeated requests

Seven actions change two or more tables with single requests. When the second one fails, the first one stays, for example a payment without a plan (list 4 of the appendix). In the target each action is one transaction.

**Idempotent** means: sending the same request twice has the same effect as sending it once. Phones repeat requests all the time, because of weak signal and double taps.

| Action | What makes the repeat harmless |
|---|---|
| Publish | One number per opened form. The same trip twice is refused, unless "a second car" |
| Take a job | One number per opened job page: 50 taps, one job, 50 times yes |
| Answer, start, finish, confirm, no-show, hand-over | The state itself, or the number of the offer: 10 taps, one yes |
| Regular trip | Trip and day |
| Message | Event, turn and person: `job_confirmed:<turn>:<person>` |
| Stripe, JCC, bot, flight update | Number of the event, order, message or flight. Design only, the others are tested |

### 6.13 Processing of messages

Today a notification is written together with the job. If it fails, the job fails too. The target is a queue (chapter 11).

### 6.14 Live updates

Every change of any job makes every open list load again: 200 open phones and one change a second mean 200 full lists a second (PERF-05). **Target:** chat and "My trips" live, only the own rows. The list shows "3 new jobs, tap to show". If the connection breaks, the page asks every 30 seconds and says so. How live updates follow the access rules must be tried in a test project (SEC-37, **Needs access**).

### 6.15 Is it big enough?

Yes, 50 taps at the same moment are no problem (8.4). What breaks first are habits, such as loading all jobs again and again (6.14, 6.18).

### 6.16 Is it easy to maintain?

Partly. Good: clear folders, readable code, strict type checking. Bad: table descriptions written by hand, unused files, two marketplaces side by side in the database. No style check, no test of a page (BE-21, BE-41, QA-01, OPS-03). Documents call broken functions finished (OPS-14).

### 6.17 Critical rules on the server

They must be complete before real drivers join. In the target each one has one owner (8.8). The state of today, rule by rule, is part of the private annex.

### 6.18 Unnecessary requests and rules written twice

The chat list asks four questions per conversation, one after the other (FE-17, PERF-02). The list of jobs loads everything (PERF-03). Steps of a job, price offers, plan prices and names of places exist in two to five versions. All eleven cases with their remedy: list 5 of the appendix.

## 7. The marketplace today, and the five situations

### 7.1 How a job moves today

Publishing works. After that the chain breaks: the job page does not open (BE-02), and taking a job stores nothing (BE-01). Handing a job over is refused at both ends (BE-29). Nothing ends a listing: three live ones are open since April and May 2026 (BE-09). And nobody learns of a new job (BE-13).

### 7.2 The 21 points of the brief

| Point | Today | Target |
|---|---|---|
| Free taxis | One list for everything, old entries stay (BE-02, BE-09) | Own list, an entry leaves by itself |
| Transfer requests | A switch on the same form (BE-11) | Own kinds, own list "Jobs" |
| Creating an offer | Works, also with impossible data (BE-15) | Checks in form, server and database |
| Price negotiation | Every offer fails (BE-28) | One amount at the start. Offers later |
| Acceptance | Not possible (BE-01) | One decisive step in the database |
| Confirmation | No deadline, a forgotten answer blocks the job (BE-01) | 10 minutes, or "first approved colleague at once" |
| Expiry | Set by nobody (BE-09) | Every minute |
| Duplicates | Stored twice (BE-15) | Refused, unless "a second car" |
| Conflicting trips | Not checked (QA-16) | Refused for the person who drives |
| Driver availability | No field (BE-12) | From agreed jobs and the private diary |
| Several acceptances at once | Many hear "success" (BE-01) | One winner |
| Cancellation rules | None (UX-02) | Reason required, hours before the trip stored |
| Late cancellation | Not recognised (UX-02) | Under 3 hours: counted, job back as urgent |
| No-show | Does not exist (UX-02) | Button from 15 minutes after the agreed time |
| Disputes | One word, nobody can close it (BE-17) | Report, answer within 24 hours, decision |
| Failed trips | No step (UX-02) | Fixed reasons, both sides told (8.10) |
| Reliability | Empty fields (BE-34) | Counted from facts (8.11) |
| Suspended accounts | Details private (BE-05) | Reason, start, end, asked at every step |
| Expired papers | No end dates (LEG-05) | Papers of person and car, reminders |
| Finished jobs | None possible (UX-02, BE-34) | "Finished", or closed after 24 hours |
| History | Only the last state (QA-18) | One line per step, one row per driver who had the job |

### 7.3 The five situations

| Situation, and its kind in the database | Who drives | Who pays whom | List |
|---|---|---|---|
| 1. A driver goes home empty, `empty_vehicle` | The poster | Nothing yet. A colleague answers with a job | Free taxis |
| 2. Somebody has a passenger and needs a driver, `passenger_job` | The colleague | The passenger pays the fare to the person named in the job. The two professionals settle the rest | Jobs |
| 3. A driver cannot do a booked trip, `cover_request` | The colleague | Normal case: who drives keeps the whole fare | Jobs, urgent |
| 4. A driver looks for a way home, `return_wanted` | The poster | Nothing yet, it is a wish | Free taxis |
| 5. A fleet gives out work, `fleet_job`, not at the start | Own drivers first | Own drivers by contract, others as in 2 | Own drivers, later Jobs |

The driver sees two buttons, not five kinds (UX-06): **"I'm going back empty"** and **"I have a job to give"**. The customer stays the customer of the job giver. Who must act in each case: [10, chapter 6](10-COMPLIANCE.md).

**A mistake in today's text (LEG-03).** The job page tells every driver that the money goes to the colleague who posted. In a passenger job it is the other way round, or both amounts exist at the same time. So the app keeps two amounts apart and says both:

> The passenger pays you 105 euros (airport fare, day). You give 20 euros to the colleague on the day of the trip. 85 euros stay with you.

The database calculates the last number. For a trip by the meter it says "not known before the trip". Dromos sets no limit and makes no suggestion: in the test 1 euro and 500 euros between two drivers were both accepted.

### 7.4 One table or five?

**One table for all five kinds, with strict checks. Passenger details in a second table, because other people may see them at other times. One row per driver who takes a job in a third, because one job can have several drivers one after the other.** Rejected: today's table with a switch, because wrong combinations are possible, and five tables, because every rule would be written five times.

| Field | Free taxi, way home | Job, cover, fleet job |
|---|---|---|
| Kind of fare, who collects it, fixed airport fare, amount between the two | none | required, the amount may be 0 |
| "My customer agrees" | none | before the agreement (fleet: by contract) |
| Booking number, "I need an answer by" | number optional | both optional |
| Seats, bags, child seats (0 to 4), car for a wheelchair | what the car has | what the passenger needs |
| Company | optional | optional, for a fleet required |
| Base area is checked for | the poster | the driver who accepts |

**Nobody can "accept" a free taxi or a wish.** A colleague answers with a job that only this one driver sees. The driver accepts it like any other job (tested).

## 8. The life of a job in the target

### 8.1 The states in one picture

One tap is one step. The app records facts and never decides who owes money.

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> Published
  Published --> Draft: taken back
  Published --> Reserved: a driver takes it
  Published --> Agreed: first approved colleague at once
  Reserved --> Agreed: job giver says yes
  Reserved --> Published: declined, or time ran out
  Agreed --> Agreed: handed to a colleague
  Agreed --> Published: driver cancels
  Agreed --> UnderWay: driver starts
  Agreed --> Finished
  UnderWay --> Finished: driver finishes
  Agreed --> Problem
  UnderWay --> Problem
  Finished --> Problem: within 7 days
  Problem --> Finished: office decides
  Problem --> Cancelled: office decides
  Published --> Expired: time is over
  Published --> Cancelled
  Reserved --> Cancelled
  Agreed --> Cancelled: job giver cancels
  Draft --> Cancelled
```

### 8.2 The eleven states of the brief

Nine are states of the job. "Declined" and "reassigned" are results of one driver's turn, because afterwards the job goes on.

| State, and its name in the database | Who brings a job here, and when |
|---|---|
| **Draft** `draft` | The poster. The system, when the poster is suspended, or a free taxi found another job for the same time |
| **Published** `published` | The poster. Papers valid until the end of the trip, trip in the future. Again after a "no", a run-out reservation, a cancellation by the driver, a no-show |
| **Reserved** `reserved` | One approved driver with "Yes, I take it" |
| **Agreed** `confirmed` | The job giver, only with the tick "my customer agrees". Or at once, when they chose "first approved colleague at once" |
| **Under way** `in_progress` | Only the driver of the job, from 60 minutes before the agreed time |
| **Finished** `completed` | The driver of the job, also without "Start". The system 24 hours after the planned end |
| **Expired** `expired` | The system, when the time is over |
| **Cancelled** `cancelled` | The job giver, with a reason, until the agreed time. The office, when it closes a problem |
| **Problem** `disputed` | Either side. No-show: 15 minutes to 24 hours after the agreed time. Others: from 60 minutes before the start until 7 days after the end. The other side has 24 hours to answer |
| **Declined** | The job giver says no to this driver. The job is on the list again |
| **Reassigned** | The job giver agrees, and the colleague accepts the hand-over within 30 minutes |

At "Finished" the driver answers: "Was this on your way home anyway?" Then the job giver confirms that the trip took place. Both facts together make a **filled return**, the main figure of 12.7 (GRO-08). Who gets which message at each step: 11.2. What is stored, who sees it, what stops doubles and how it recovers: list 7 of the [appendix](appendix/07-endpoints.md).

### 8.3 Who may do what

| Action | Who |
|---|---|
| Read the lists | Approved drivers and the office. A company member sees own jobs only |
| Publish a free taxi or a wish, take a job | Approved driver |
| Publish a job with a passenger | Approved driver, or member of an approved company (BIZ-01) |
| Say yes or no to the driver, confirm that the trip took place | Job giver |
| Hand over | The driver of the job offers it, the job giver agrees, the colleague who was asked accepts |
| Start, finish | Only the driver of the job |
| Cancel, until the agreed time | Job giver: the job ends. Driver: the job is free again. Office: after a problem |
| Report a no-show or a problem | Job giver and driver of the job |
| Close a problem | Office, with a note |
| See passenger details | Job giver. The driver of the job from the agreement until 24 hours after the trip. The office while a problem is open |

Before the approval a driver can save usual routes but sees no jobs, at most route and day. A suspended person can bring agreed jobs to an end, cancel them, and report or answer a problem, nothing else.

### 8.4 Taking a job: one winner

**Step A**, our first safe "accept" for today's table, is now part of the prepared repair. Never install both. **Step B** has the same heart and adds the reservation. One statement changes the job only if it is still free, and the function tells the driver whether they won.

| 50 drivers take the same job at the same moment | Rounds | One winner | Middle answer time | 95 percent under | Slowest |
|---|---|---|---|---|---|
| Step B, directly in the database, two runs | 80 | 80 | 86 and 145 ms | 131 and 245 ms | 170 and 381 ms |
| Step B, through its web interface | 20 | 20 | 34 ms | 71 ms | 129 ms |

In all 100 rounds the stored driver was the one who was told "yes". For comparison, today's code with only its access rule repaired: 382 of 500 answers were "success" for 10 jobs. With two drivers the function answered "success" to both in 30 of 30 rounds, while the page shows nothing to either of them.

### 8.5 The new model, and the base area rule

[07-target-model.sql](appendix/07-target-model.sql) contains nine tables: listings, passenger details, turns of drivers, history, kinds of papers, papers, suspensions, rules of the owner, offers to colleagues.

**The base area of the taxi** is the most important new rule (LEG-01, LEG-05). It is a setting with three values. The start value is the strict one. A taxi takes only trips that start in its base area, or start at an airport and end in this base area. **Needs legal advice** (question L1).

- A Paphos taxi may take: Paphos hotel to Larnaca Airport, Larnaca Airport to Paphos.
- It may not take: Larnaca Airport to Limassol, Limassol hotel to Paphos. A Limassol taxi may take both.

The wider setting "start or end" would also allow a Paphos taxi the trip from the Limassol hotel to Paphos. It may be switched on only after a written yes to L1 (b) (BIZ-07). The third value switches the rule off.

### 8.6 Doing the same thing twice

What makes each repeat harmless: table in 6.12.

### 8.7 Rules for difficult moments

- **Reservation:** 10 minutes, 3 when the trip starts within the hour. Then the job is free, nobody gets a mark.
- **Cancelling:** always with a reason. More than 24 hours before: no mark. 24 to 3 hours: counts half. Under 3 hours: counts as late, the job goes back as urgent. After the agreed time nobody can cancel, only finish or report a problem. Dromos takes no money for it. What the two owe each other: [10, section 7](10-COMPLIANCE.md).
- **Suspended, or a paper ended:** no publishing, taking, taking over or starting. Own entries leave the list within 15 minutes, and a job that comes back is not offered again. Suspended job givers cannot say yes either. The office gets the agreed jobs and finds a solution for each one.
- **Limits for each person, our proposal:** three open requests at once, three jobs given back, ten new jobs and ten cancelled jobs in 24 hours. After a "no" the driver can ask for the same job again after one hour. You change the numbers in the table of rules.
- **Papers:** a renewal is a new entry, so an early one never blocks. A new kind of paper gets a start date.
- **Two trips at the same time:** refused. Less than the driving time between them: a warning.
- **Change of time, place or amount after the agreement:** only when the other side agrees (SEC-06).

### 8.8 What the database itself guarantees

| Rule | Where it lives | Result of the test |
|---|---|---|
| One driver per job | `accept_listing`, unique rule | One winner in 100 of 100 rounds |
| Nobody drives two jobs at once | Rule `no_overlap` | 100 rounds with crossed taps: 200 jobs taken, none overlap |
| Only allowed steps, trip in the future | `guard_listing` | 20 of 72 changes allowed |
| Only people who may work now | `driver_block_reason`, asked at publishing, taking, agreeing, taking over and starting | Refused with the reason |
| Only a suitable car | `suitable_vehicle`: the smallest one with enough seats, wheelchair, valid papers | All cases right |
| Only trips this taxi may take | `fits_base_area` | Three settings, four trips, two taxis |
| The customer knows it | No agreement without the tick | Refused (LEG-12) |
| Money makes sense | Checks per kind | 19 kinds of wrong entries refused |
| Nobody writes around the rules | Browsers read these tables, never write | "Permission denied" |

### 8.9 When something is interrupted

- **The signal is lost right after the tap:** the app sends the same number again and gets the same answer.
- **A step fails in the middle:** the whole step is undone.
- **Somebody does not react:** every waiting state ends by itself. Reservation after 10 minutes, hand-over after 30, open trip after 24 hours.
- **The message service is down:** four more tries in about 45 minutes. The message stays in the app.

### 8.10 When a trip fails

Who pays in each case is a proposal in [02, chapter 2.6](02-BUSINESS-MODEL.md) and **needs legal advice**. The app shows the rule and stores the facts.

| Case, and who reports it | What the app does |
|---|---|
| Driver cancels, with a reason | Job free again at once |
| Driver does not come. The job giver taps "Driver is not here" | Published again as urgent for 30 minutes |
| Job giver cancels, or the flight is cancelled | Job ends. Cancelled flight: no mark |
| Passenger does not come. The driver taps "Passenger is not here" | Problem open, 24 hours to answer |
| Flight late: "New time" | The driver may give the job back without a mark |
| Car breaks down | Job stops. The job giver publishes a new one from this place |
| Accident. The driver reports it after the emergency call | Job stops. No health data, no photos |
| Customer refuses the other driver | Job ends, no mark |
| Amount not paid: "Not received" | Due day and both answers stored (BE-34) |
| Customer taken away: complaint | Both are heard. The membership can end |

**Closing a problem.** Each side can answer up to five times. The office reads both sides, writes a note and chooses "finished", "cancelled" or "no-show". This says nothing about money.

### 8.11 Reliability from facts, not stars

Colleagues see plain counts: "12 jobs done, 0 cancelled late, member since March". For the order of the list one number is calculated from the last 24 months:

`reliability = (kept + 3.5) / (kept + late + 3 x no-shows + 5)`

"Late" is less than 3 hours before the start, 24 to 3 hours counts half. A new colleague starts at 0.70, so nobody is shut out for being new. 20 kept jobs give 0.94, one no-show and nothing else gives 0.44. Below 0.40 there are no alerts. More: [09, chapter 4](09-SECURITY-PRIVACY.md).

A no-show counts only after a decision of the office, or after 14 days without an objection (LEG-20). A number that sorts people needs an impact assessment first, a written check of the risks for them (our reading, [10, chapter 9](10-COMPLIANCE.md)). Until then everybody counts 0.70 and only the plain counts are shown.

### 8.12 The way there, and what is still open

Now is the best moment: one account, three old listings. The new model does not build on the repair. The private annex holds the whole change as one prepared file, everything or nothing: it takes the repair out and puts in the five files of the appendix and the people part of the security work ([08, chapter 15.2](08-DATABASE-AUDIT.md)). A second prepared file is for a database in which the repair was never installed (small order, new test copy). On the live database never run the single files one after the other. The final files passed 219 of 219 steps in the database, 59 more for late additions, 68 for suspended members and 30 of 30 through the web interface. Then an AI agent in the role of an attacker found 33 weak points, 15 of them serious. 30 are corrected in these files, three are steps for the installation. 37 kinds of races, 20 connections and 20 rounds each, ended with the right result and without an error. With the first access rules the list needed 1.2 seconds for 1,000 drivers. With those of the people part and the indexes of 08 it needs 3 to 4 ms ([08, chapter 10.4](08-DATABASE-AUDIT.md)). The old table is deleted only after a backup (OPS-06) and with your approval.

| Still open | What is needed |
|---|---|
| Publishing, taking back, keeping open, offering a job to a colleague, cancelling by the office | Small functions. The checks for them exist. Approving papers, suspending, chat and closing an account are ready in the people part |
| A warning when less than the driving time lies between two jobs | The driving times of the places, then a question in the panel "Yes, I take it" (QA-16) |
| Change after the agreement | A request the other side accepts. Then a long time window can shrink too |
| "Paid" confirmed by both sides | A small table for amounts due (BE-34) |
| Rural taxi: a village, not a district | Class and base place, small change of `fits_base_area` (LEG-05) |
| Written note for airport pick-ups by name | The fields from the notice of the Licensing Authority |
| Who drives a fleet car | A link between car and driver |
| A fulfilled wish goes back to "draft" | A clearer word, for example "found" |

## 9. Matching: the job for the way home

### 9.1 Today

Nothing helps a driver to find a way home (BE-12). A driver cannot say where and when they will be free. Two other matchers, for hotels and flights, can never give a result (UX-58, BE-24).

### 9.2 The proposal in five steps

1. **Know when a driver is free:** from the agreed job, the private diary, or one tap: "Free at Larnaca Airport from 14:00, home is Paphos".
2. **Hard rules first.** One "no" is enough. Points never repair a "no".
3. **Money:** what stays with the driver, minus extra kilometres and extra time, compared with driving home empty.
4. **Points from 0 to 100** for the order of the list.
5. **One sentence that explains it,** and an alert only when it is worth it.

No artificial intelligence, no paid service.

### 9.3 The 19 inputs of the brief

| Input | How it is used |
|---|---|
| Current location, with permission | Later. Only fills in "I am at Larnaca Airport now", never a track |
| Planned destination, way home | Where the driver becomes free, and from there to the home area |
| Departure and arrival time | Pick-up time of the job. End of the present trip plus 15 minutes |
| Time flexibility | Window of the job, waiting limit of the driver |
| Driving time | Distance at 85 km an hour, plus 8 minutes per town |
| Extra kilometres, detour | All kilometres with the job minus the direct way home. Limit 25 km |
| Type of car, seats, bags | Hard rule. The car has no field for bags yet |
| Availability, agreed trips | Hard rule: no overlap, 15 minutes plus the drive between two jobs |
| Professional papers | Hard rule: the same functions as for "Yes, I take it" (8.8) |
| Commercial value, reliability of the colleague | 50 and 15 of 100 points. Reliability only after the impact assessment (8.11) |
| Airport activity, flight delays | Later: arrivals per hour as information. A late flight moves the pick-up time, and everything is calculated again |

### 9.4 The formula

```
gain   = what the driver keeps - extra km x cost per km - extra hours x value of an hour
what the driver keeps = fare, if the driver collects it, minus or plus the amount between the two

points = 50 x gain / official fare for the way home   (each part between 0 and 1)
       + 15 x (1 - minutes later at home / 120)
       + 15 x share of the way home that is paid
       + 15 x reliability of the colleague
       +  5 x certainty of the time (1 fixed, 0.7 planned flight, 0.4 estimate)

alert only if: within all limits of the driver, at least 45 points, gain at least 15 euros,
               reliability of the colleague at least 0.40
```

**Route:** a job on the way has 0 extra kilometres. **Time:** the driver can be there before the latest pick-up, the waiting is within the limit, and the next agreed trip still fits.

**Assumptions**, each driver can change the own values. Diesel costs 1.847 euros a litre (**Reported**, 17 December 2026), the car needs 6.2 litres per 100 km. Tyres and wear cost 0.08 euros a km. Together 0.195 euros a km for a diesel saloon, 0.248 for a van, 0.134 for an electric car. An hour is worth 10 euros. Larnaca Airport to Paphos 135 km, to Limassol 70 km, Limassol to Paphos 65 km, to be measured once.

### 9.5 The example of your brief

A driver ends a trip at Larnaca Airport at 14:00 and wants to go home to Paphos. (**Calculation**)

| | No job | A: to Limassol, 14:30 | B: to Paphos, 15:00 |
|---|---|---|---|
| Waiting | | 15 min | 45 min |
| At home in Paphos | 15:43 | 16:41 | 16:53 |
| Kilometres with an empty car | 135 | 73 | 0 |
| Passenger pays | | 55 euros | 105 euros |
| For the colleague, an example | | 10 euros | 20 euros |
| The driver keeps | 0 | 45 euros | 85 euros |
| Extra kilometres and extra time | | 1.56 + 9.67 euros | 0 + 11.67 euros |
| **Gain compared with driving home empty** | 0 | **33.78 euros** | **73.33 euros** |
| Points: money, time, way, reliability, certainty | | 16.1 + 7.7 + 6.9 + 13.5 + 5.0 | 34.9 + 6.25 + 15.0 + 13.5 + 5.0 |
| **Points** | | **49.2** | **74.7** |

The fare of 55 euros is official. 105 comes from two private guides, the official list names it for the opposite direction ([10, chapter 3](10-COMPLIANCE.md)).

**Job B is better.** The app says: "Larnaca Airport to Paphos 15:00, you keep 85 euros: 73 more than driving home empty. Home 70 minutes later, no extra km, 45 minutes waiting."

**The base area rule changes the picture.** Under the strict rule a Paphos taxi sees only B. Job A goes to a Limassol colleague at the airport, who gains 38.33 euros and is home at 15:37. Both drive home with a passenger.

### 9.6 Seventeen cases

All 17 are in [07-matching-cases.mjs](appendix/07-matching-cases.mjs) with their expected values. Five of them:

| Case | Situation | Result |
|---|---|---|
| 2 | The flight behind B is 90 minutes late | A first. B: gain 58.33, 135 minutes waiting, no alert |
| 5 | Six passengers | Hidden for four seats. Van: gain 103.33, 89.0 points |
| 6 | Wrong direction, Nicosia and Ayia Napa | Hidden, 68 and 88 km more |
| 12 | Paphos Airport 09:00, home Larnaca | To Limassol: gain 28.78, alert. Paphos to Larnaca Airport: 60.28, but 32 km more |
| 13 | Two jobs in a row | 73.50 against 73.33 for B alone: not worth the risk (BE-43) |

**How stable is it?** We tried 240 combinations: an hour worth 5 to 30 euros, diesel 1.30 to 2.20, wear 0.05 to 0.20, 70 to 100 km an hour. B stays first in all, by 35.04 to 41.69 euros.

### 9.7 Limits the driver sets

Start values: 25 extra kilometres, 90 minutes waiting. Up to 1.5 times the limit a job stays in the list, marked "over your limit", without an alert. Above that it is hidden, like a job below the own minimum. Home more than 120 minutes later only costs the points for time. The driver also sets the value of an hour, the car and the alerts.

### 9.8 When the phone rings

Only for jobs that pass the limits of 9.4. All fitting drivers get the alert at the same moment, at most one per plan and hour: "3 jobs for your way home, the best brings 73 euros".

### 9.9 Usual routes, regular trips, the private diary

[Step E](appendix/07-routes-and-plans.sql) has usual routes, regular trips ("Monday to Friday 06:00, Paphos to Larnaca Airport") and a private diary for bookings from outside Dromos. A daily job publishes the next three days. After 90 days at the latest the app asks again. Tested: nothing is published twice, and 06:00 stays 06:00 when the clocks change. Own bookings, suspension and old papers leave a day out. Nobody else can read the diary, and an entry never blocks "Yes, I take it", it only warns.

**Suggestions by themselves:** "You will be free in Larnaca at 14:00. Look for a way home?" "Save it as a regular trip?" (after three times in four weeks). "Publish it again for tomorrow?"

### 9.10 Extra earnings and fuel, honestly

In the example the extra earnings are 73 euros, for the Limassol colleague 38, with the driver's own values. 135 empty kilometres are avoided, always called "estimated". The fuel for the way home, 15.46 euros, "is paid", not "saved", because the driver would have driven anyway. Really saved are about 31 euros: the colleague's 270 km there and back. No promise of an income.

### 9.11 Hours and running cost

40 to 64 hours (BE-12) with the 17 cases as lasting tests. The formula runs on the server at three moments: a job is published, a driver says "I am free", a flight moves. The database first selects by time, seats and district. Distances come from a fixed table, 0 euros. Exact roads later: at 1,000 drivers about 14,000 requests a month, 18.72 euros at Google or nothing at Mapbox (list 9 of the appendix).

### 9.12 When does AI add something measurable?

- **Rules decide, always:** who may take a job, who gets it, why it fits. They must be explainable and equal for everybody.
- **Reading a pasted booking text:** rules on the phone, a person confirms every field. We build it only when a test with 60 real messages passes, a small paid model perhaps after 120. Voice only with proof ([15](15-AI-AUTOMATION.md)).
- **A learned order of the list:** after 1,000 matches, kept only if at least 10 percent more alerts lead to a job (BE-43).
- **Forecast ("How many trips on Friday?"):** after 6 to 12 months of own data, measured against "same as last week".

## 10. Airport module for Larnaca and Paphos

Take flights, queue and map out of the menu now (UX-48, LEG-07, BE-14, BE-26). They invent times, promise a place in a queue and cannot store anything. Dromos must never look like the official taxi line.

### 10.1 The 15 points of the brief

| Point | Today | Target | When |
|---|---|---|---|
| Arrival estimates | An invented time for every number, also "ZZ 9999" (BE-14) | Expected landing with source and age | With flight data |
| Driver availability, expected departures, coordination | A queue page. Its table does not exist (LEG-07) | "Free near Larnaca Airport from 14:00 to 15:30, wants to go to Paphos" | With the matching |
| Return journeys | Can never show one (BE-24) | Chapter 9, base area first | With the matching |
| Flight tracking, notices of delay and cancellation | No provider, four gaps in the code | 10.2 and 10.3 | Months 7 to 12 |
| Planned pick-ups | No field for a flight number | Flight number in the passenger details, written note for pick-ups by name | New model |
| Airport news | Nothing | One line with a link to the official notice | New model |
| Check-in and check-out | A position and a price | One tap, no number, ends after 90 minutes | With the matching |
| Geofencing (the phone notices the area) with consent | The app never asks for the place | Only "inside or outside", no history, after an impact assessment | Later, maybe never |
| Demand forecast | The map always fails (BE-26) | First the number of planned arrivals per hour | Later (BE-43) |
| Waiting times, verified airport activity | Nothing | Not planned. Both need the official line or tracking | |

### 10.2 Real flight times

**No job, no question.** The app asks for an airport only while an agreed job there has a flight in the next six hours. One answer contains all arrivals, so 20 or 1,000 drivers cost the same:

`calls a month at most = 2 airports x 4 an hour x 18 hours x 30 days = 4,320`

This fits into the plan for 17.79 euros. Asking for each flight alone is cheaper only below 43 drivers (**Calculation**). **Stored for 7 days,** because the provider allows no longer (**Reported**): airport, flight number, day, planned and expected time, state, time of the answer. No passenger. **Four gaps of today's code to close:** more than 100 flights, flights after midnight, cancelled flights, a time limit.

### 10.3 Delays and cancellations

| What the airport says | What the app does |
|---|---|
| Less than 20 minutes different | Changes the time, no message |
| 20 minutes or more | Alert to both. "New pick-up 15:05?" The other side agrees with a tap |
| The new time meets the next trip of the driver | "I wait", "Give back without a mark", "Call the colleague" |
| Cancelled or diverted | Urgent alert to both. The job giver decides |
| No data for 30 minutes | "No current data" and a link to the airport. Never an old time without its age |

### 10.4 Check-in without a queue

The driver taps the airport, from when until when, and where to. No price, no number. Checked colleagues see "2 colleagues near Larnaca Airport", sorted by destination, never by arrival. The note feeds the matching. When it ends, it is deleted.

### 10.5 Informal help or official line

| | Informal, among colleagues | Official taxi line |
|---|---|---|
| Who decides | The drivers | The Licensing Authority for the right to enter. The rest is not clear |
| About | A job, a time, a car | Who loads the next passenger who walks out |
| Dromos | Probably allowed (**Needs legal advice**) | No numbers, no waiting list, no sold places |
| Words | "near the airport", "free from 14:00" | Never "queue", "position", "your turn" |

**Is a queue in the app allowed?** We found nothing that lets a private app give out or sell places in the official line ([10, chapter 5](10-COMPLIANCE.md)). A wrong hint about a meeting point could cost a driver the right to enter the airport, so the driver types it.

### 10.6 Providers and prices

**Flight times:** AeroDataBox first: 7.02 euros in the test month with one question every 30 minutes, then 17.79. Business use is allowed, data for Paphos not confirmed. **Maps:** an own list of about 60 places and a fixed table of distances cost nothing. A button opens the map app of the phone. All prices compared (**Reported**, 24 December 2026): list 9 of the [appendix](appendix/07-endpoints.md).

### 10.7 Phases

The order stands in the last column of 10.1. Before flight times: one week of comparison for both airports (BE-24, 20 to 36 hours). Before any promotion at the terminals: a written answer of the airport operator and of the Licensing Authority.

## 11. Messages

Today a driver learns of a job only by opening the app and looking (BE-13).

### 11.1 The 14 points of the brief

| Point | Today | Target |
|---|---|---|
| In the app | A page with the last 50. 8 of 14 kinds are created | Every message lands here |
| Alert on the phone (push) | No code, but the settings promise it | **First channel to build** |
| SMS | No code | Phone check and safety net |
| E-mail | Only the mails of the sign-in service | Papers, receipts, new terms |
| WhatsApp Business | A bot, switched off (BE-30) | Never as an alarm |
| Driver to driver, chat | Cannot be read (BE-03). After the repair the newest messages are missing (FE-17) | One chat per job, newest first |
| Direct calling | No button | "Call" for both sides from the agreement on |
| Settings | Stored, read by nobody | The queue reads them |
| History, read receipts | Last 50. The time of reading is stored, nobody sees it | Notices are deleted after 90 days, chat after 12 months. "Seen" only for an agreed job |
| Delivery status | None | Waiting, sent, delivered, opened, failed |
| New tries | None | After 30 seconds, 2, 10 and 30 minutes, then a warning |
| No duplicates | No protection | One key per event and person |

### 11.2 Which event sends what

"SMS 3" means: an SMS follows when nobody opened the alert within 3 minutes. **Bold** messages are urgent and also ring at night. The texts in English and Greek are list 10 of the [appendix](appendix/07-endpoints.md).

| Event | To | Channel |
|---|---|---|
| Job for the way home | Fitting drivers | Push |
| Free taxi that fits an open job | Job giver | In the app |
| **A driver takes the job** | Job giver | Push, SMS 3 |
| **Job agreed** | Driver | Push, SMS 5 |
| Declined, or time ran out | Driver | Push |
| **Job giver cancels** | Driver | Push, SMS 5 |
| **Driver cancels** | Job giver | Push, SMS 3 |
| 24 and 2 hours before the trip | Driver | Push |
| Driver starts ("driver approaching") | Job giver | Push |
| Flight landed | Driver | Push |
| Flight 20 minutes late or more | Both | Push |
| **Flight cancelled, or the next trip is in danger** | Both | Push, SMS 5 |
| Trip finished: "Did it take place?" | Job giver | In the app |
| **No-show or problem** | Other side, office | Push, SMS 5 |
| **Hand-over asked, accepted or refused** | Colleague, first driver, job giver | Push |
| Chat message | Other side | Push, one per chat until opened |
| **Nobody took it by the time you need an answer:** keep it open or take it back? (BIZ-02) | Job giver | Push |
| Listing expired | Poster | In the app |
| Paper ends in 30, 14 or 3 days, **or ended** | Driver | E-mail, push |
| Papers checked, **account suspended** | Driver | Push, e-mail |
| Three days before a pass ends: what it brought. Nothing renews | Driver | Push |
| Announcement of the office | All, or one district | In the app, push only if important |

No text contains a passenger name, number or address, because it can be read on a locked screen. A tap opens the job itself.

### 11.3 As few interruptions as possible

1. Quiet from 22:00 to 06:00. Only urgent messages about an own job ring at night.
2. Alerts only for own plans and usual routes, never "all new jobs". One per plan and hour.
3. Nothing rings while the app is open. During a trip only urgent messages.
4. Two switches on the first page: "quiet for 2 hours", "on holiday until".
5. After three alerts without a tap in a week the app offers to send fewer.

That is about two alerts per working day.

### 11.4 Order of the channels

1. **In the app:** everything. Free and complete.
2. **Push:** what should arrive soon. Free and quick. iPhone: from iOS 16.4, only when Dromos is on the home screen (**Reported**).
3. **SMS:** critical and not opened. Works on every phone, 0.025 euros each.
4. **WhatsApp:** "Share to group" by hand. Automatic messages cost money and get lost among group chats.
5. **E-mail** for papers, **telephone** when something goes wrong in an agreed job.

The push service confirms only that it took the message. So the app must report "opened", otherwise nobody knows whether an SMS is needed (**Observation**).

### 11.5 The queue

The message is written in the same transaction as the event: no job, no message. If sending fails, the job is stored all the same. The code is [Step C](appendix/07-messages.sql). Tested: 20 reports of one event give one message. A sender that stops is replaced after two minutes. An alert older than 12 hours is not sent. Quiet hours are right in winter and summer. Not written yet: the sender itself, the report "opened" and the SMS step, because no keys exist (**Needs access**).

### 11.6 How many messages, and what they cost

**Calculation.** Per driver and month 13.9 alerts in a quiet month, 47.7 expected, 121.1 in a busy one. Critical among them 2.4, 9.4 and 23.6. One critical message in ten needs an SMS (**Assumption**). The expected use is high on purpose: 4 jobs given, 4 taken, 10 plans, 14 listings, while [12](12-INFRASTRUCTURE.md) counts 8 listings.

| Active drivers, expected use | 20 | 100 | 500 | 1,000 |
|---|---|---|---|---|
| Alerts on the phone, free | 955 | 4,774 | 23,870 | 47,740 |
| **SMS safety net** | **0.48 euros** | **2.35 euros** | **11.80 euros** | **23.60 euros** |
| For comparison: all alerts except chat messages by SMS | 15.88 euros | 79.35 euros | 396.75 euros | 793.50 euros |
| For comparison: only job alerts and urgent messages by WhatsApp | 5.11 euros | 25.51 euros | 127.57 euros | 255.14 euros |

**The largest cost risk is a paid channel for new jobs.** Never announce jobs by SMS or WhatsApp.

### 11.7 Providers and prices

Push: sent by the app itself, 0 euros. SMS and phone check: a prepaid pack of a Cyprus gateway, for example WebSMS, 30 euros for 1,200. E-mail: Resend, 3,000 a month and 100 a day free, enough for about 350 active drivers ([12, chapter 11.3](12-INFRASTRUCTURE.md)), then 18.73 euros a month. Automatic WhatsApp messages: not at the start. All prices are **Reported** (list 9 of the appendix).

### 11.8 Hours

40 to 64 (BE-13). Queue and sender 8 to 12, push with help for iPhones 14 to 22, SMS and "opened" 5 to 8. Texts and settings 6 to 10, tests on real phones 7 to 12.

### 11.9 Chat and calls

One chat per job, open from the first "Yes, I take it". One question before is allowed. From the agreement on both see the other phone number. Chat and numbers close 14 days after the trip. Answers with one tap: "I am here", "5 minutes late", "I cannot find the passenger". The steps of the job appear in the chat, written by the database only.

## 12. Office and figures

### 12.1 The ten office pages today

**Works (2):** the list of users, without any action, and "New hotel". **Half (2):** the dashboard counts users and applications correctly, but "Rides", "Bookings" and "Paid" read old tables, and "Active drivers" means "approved". "Analytics" shows old figures too. **Does not work (6):** "Applications" says "All caught up!" while one is waiting (BE-08). "Rides", "Reports", "Subscriptions" and the list of hotels stay empty, the page of one hotel is "not found" (BE-17). So you need a developer for every routine step.

### 12.2 The 27 modules of the brief

- **Before known drivers use the repaired app:** see a listing and close it, withdraw an approval.
- **Before the app opens for all members, people:** driver approval, document check, expiry of papers with reminders (BE-08, LEG-05), vehicles with their papers. Simple accounts for companies (BIZ-01). Suspension and lifting it, with reason and dates (SEC-38). Disputes with both answers.
- **Before the app opens for all members, platform:** log of the office, areas as a list of places (BE-16). Settings and feature switches in one table (`platform_rules`). Maintenance: "We are back at 14:30", agreed jobs stay readable.
- **Months 7 to 12:** one page per user. Search and history of jobs, publish again. Transactions: agreed amounts, only to look, Dromos moves no money (BE-34). Announcements to all or one district, with preview. Support list. Exports, each one logged, and the yearly platform report (LEG-15). Airports: link and date of the official notice.
- **Only if the payment test succeeds:** subscriptions and free trial, that is two free jobs, then the pass (12.8). One price table (BE-18).
- **Later:** fleets.
- **No own module:** promotion codes. Texts and translations are files in the project, checked by a native speaker.

### 12.3 The test: twelve tasks without a developer

The office is finished when you can do these alone, on a phone:

1. Approve or refuse a driver.
2. Suspend a driver and lift it.
3. Add a new kind of paper with a start date.
4. Change the base area rule.
5. Add a place.
6. Cancel a listing and publish it again.
7. Close a problem.
8. Send an announcement.
9. Switch a function off and on.
10. Give a driver a free period.
11. Export drivers and jobs.
12. See whether the platform is healthy.

Rules stand in a table, not in the code: one changed word in the base area rule counts at once (tested).

### 12.4 Approval

1. The driver sends one form (UX-17): name, car (plate, seats, suitcases, wheelchair place) and photos of the papers.
2. The office types licence number, class, base area and end dates from the photos. The system checks at once: dates in the future, number and plate not used twice. The office looks at the public list of licensed taxis. Then it approves, asks for a better photo, or refuses with a reason. Aim: within one working day.
3. Licence, profile, history and message change together, or not at all. The driver is told at once.
4. The photos are deleted 7 days after the decision. Number, class, base area and dates stay.

Reminders, objection (LEG-20) and checklist: [09, chapter 3](09-SECURITY-PRIVACY.md).

### 12.5 Log and roles

Every action of the office writes one line in the same transaction: when, who, what, on whom, before and after, reason. No line, no change. Nobody can change lines through the app. A helper gets an own account with the role "support": check papers, answer, close problems, but no rules and no exports ([09, chapter 6.5](09-SECURITY-PRIVACY.md)).

### 12.6 The 21 figures of the brief, with exact calculation

Today these figures cannot be calculated (BE-35). One function, `owner_metrics(from, to)` in [Step D](appendix/07-owner-figures.sql), gives 26 lines, because some figures need two. Test accounts are left out, days are Cyprus days.

| Figure | Exact calculation |
|---|---|
| Registered drivers, new registrations | Accounts marked as driver: all time, and created in the period |
| Verified drivers | Approved, not suspended, own papers valid today |
| Waiting for approval | Applications with the state "waiting" |
| Active today, in 7 days, in 30 days | Different drivers who opened the app. One line per driver and day, no place, no page |
| Published empty legs | Free taxis and ways home announced in the period, without drafts |
| Available jobs | Jobs open right now |
| Successful matches | Jobs agreed by both sides in the period, each counted once |
| Finished transfers | Trips ended in the period. Beside it: closed by the system |
| **Match success rate** | Jobs that found a driver / jobs whose time is over x 100 |
| Average time to match | Minutes from the first moment on the list to the tap of the driver who got the job, middle value and average |
| Cancellation rates | Cancelled after the agreement / agreed x 100, for job givers and drivers apart. No-shows apart |
| Most popular routes | Jobs, jobs filled and free taxis per pair of districts, top 10 (`owner_routes`) |
| Empty kilometres avoided, **estimated** | Sum of the distances of finished trips that were on the way home anyway |
| Income from subscriptions | Money for passes received in the period |
| Monthly recurring revenue | Prices of all passes that run on the last day of the period |
| Churn | Drivers with a running pass on the first day and none on the last / all on the first day x 100. A pass starts with a job, so in winter this looks worse than it is. Really gone is who had fitting jobs for 60 days and bought no pass |
| Support | Questions opened, middle time to the first answer |
| System health | Minutes since the clean-up job last succeeded, messages that failed for good |

**Alarms, at once:** clean-up job silent for 5 minutes, health address silent twice, a new kind of server error, or more than 10 in 5 minutes ([12, chapter 8.6](12-INFRASTRUCTURE.md)). Also when an urgent message failed or the oldest one waits 5 minutes. **Same day:** fewer than 200 SMS left, last restore test older than 90 days.

**Honest figures:** show the number of cases beside every percentage ("57 percent, 4 of 7").

### 12.7 Measuring what matters

**The one figure: filled returns per week.** A filled return is a finished job on a way the driver had to drive anyway, confirmed by both sides. It is the first candidate of your brief, only stricter. Counted Monday to Sunday, Cyprus time. For gates and rewards at most two of the same two people count per week. The other candidates stand beside it. *Empty kilometres* are an estimate. *Extra earnings* are never seen by Dromos. *Active drivers* can grow while each one gets less. Queries: [07-measuring.sql](appendix/07-measuring.sql). Targets: [14](14-GROWTH-STRATEGY.md).

| Event of the brief | Where it comes from |
|---|---|
| Landing page visit, opened job link | One number per day, page, language and source. No cookie, no device (GRO-07) |
| Registration started, papers sent, alert sent and opened, first job that fits, job lost to a faster colleague | One small table, 90 days, then daily totals only |
| Registration completed, approved, first listing, first accepted and finished job, repeat use, pass started, no new pass | From the tables of the product |

- **Funnel.** Share that reaches the next step: number left, papers brought, papers in order, first action, first filled return, second one, payment.
- **Cohorts.** Drivers by the month of their first filled return: how many had one again, month by month.
- **Health of a direction,** by part of the day. For a city: all directions that start there. Share filled: green from 40 percent, red below 20, grey with fewer than 20 jobs. Beside it: jobs a day, free taxis per job, minutes to the agreement, job givers and share of the largest, broken promises.
- **Does a driver earn more?** What stays after the amount for the colleague, minus extra kilometres x cost per km. The extra minutes stand beside it. The proof needs a comparison group: [14](14-GROWTH-STRATEGY.md).

| Dashboard | At most six figures |
|---|---|
| Founder, Monday | Filled returns, jobs a day, share filled, drivers with two or more in 30 days, active job givers with the largest share, cash in months |
| Operations, morning and evening | Jobs and ways home of tomorrow, trips without the second yes, papers waiting, papers ending, failed alerts |
| Support | Open questions, longest waiting, subjects, complaints |
| Fleet owner, later | Own jobs without a driver, own cars going home empty, jobs given, filled returns, open amounts, papers |
| Driver | Filled returns this month, what stayed, extra kilometres, open amounts, own papers |

A driver never sees a ranking, the income of others or averages per route.

### 12.8 The pass

The first two finished jobs of a driver are free. At the third one the button shows the price, and with the agreement a pass of 9.99 euros starts for 30 days. Nothing renews. If this first job is cancelled and no other one takes place, the pass is given back. The database counts and decides. The table is in Step D (`subscription_periods`, one line per pass), the function is still to be written (FIN-03, 8 to 14 hours). Prices and dates: [13](13-MONETIZATION.md).

## 13. Order of work

Hours and dates of all phases stand only in [17](17-DEVELOPMENT-ROADMAP.md).

| When | What for the backend |
|---|---|
| First 7 days | Switch off what cannot work: flights, queue, demand map, hotels, tax, price plans (UX-48, LEG-07, BE-14, BE-26, UX-58). Repair Sign Out (BE-06). Take away untrue statements (LEG-10) |
| January | The prepared repair, in the test project first. The office can see and close a job. Limits and suggestions for prices go (LEG-02) |
| From mid February, only in the full order | Trial with 5 to 10 drivers whom you know, only after the lawyer's written yes (L1, L2, L3) and the answers to L7, L8 and L18 |
| After gate 3 | New model, places, clean-up job, alerts, papers, approval, suspension, company account. Then the app gate |
| Months 4 to 6 | Matching, figures |
| Months 7 to 12 | Office for all daily work, flight times. Payment only if the test in June succeeds |
| Later, with proof | JCC, price offers, WhatsApp bot, learned ranking (BE-19, BE-28, BE-30, BE-43) |

**If you pay a developer,** order before gate 3 on 4 March only the first week and safe package versions. The repair can then fall away, because the new model replaces it ([plan, chapter 6](IMPLEMENTATION-PLAN.md)).

**What the prepared repair covers.** One main and two smaller database files and 29 app files, only as a complete set. Registration, approval, publishing, taking, chat, start, finish and cancel then work in a browser: 51 of 51 steps, 50 of 50 races with one winner.

| Finding | Covered | Still open afterwards |
|---|---|---|
| BE-01, BE-02, SEC-06 | Yes. The first approved driver gets the job at once | "I confirm" comes with the new model |
| BE-03 | Chat | Company accounts. Price offers stay off |
| BE-05, BE-08 | One function for the approval (details private) | The licence check must be complete before real drivers join (FIX-06) |
| BE-09, UX-02 | Old listings leave the list. "My trips", start from 3 hours before, finish, cancel | Clean-up job, no-show, problems, history |

The drivers directory shows approved drivers again, only its district filter still finds nobody (BE-32). The calls of all other pages stay broken (BE-21). A second AI reviewer found FIX-05 and FIX-07, both are corrected in it. Database and app go live together (FIX-04).

**Payment, in this order:** one price table (4 to 8 hours, BE-18), the pass (8 to 14, FIN-03), the invoice (10 to 18, LEG-18). Automatic card payment (14 to 24, closes BE-20) comes only from about 150 passes a month. Together 36 to 64 hours. Until then a payment link and one look a day are enough. At 9.99 euros the passes do not pay back the development on any path ([18](18-FINANCIAL-PROJECTIONS.md)).

**How to test the new core.** 1. Build a copy without data: the starting file, the first package of access rules, then the prepared file of the private annex for a database without the repair. It holds the five SQL files, the people part and the files of 08 in the right order ([08, chapter 15.2](08-DATABASE-AUDIT.md)). Without the first package the file stops at once and changes nothing. Then install the first package and run the file again. 2. Turn list 6 of the [appendix](appendix/07-endpoints.md) into lasting tests, the race with 50 drivers first. 3. Run the 17 matching cases (`node 07-matching-cases.mjs`), they check themselves. 4. When the screens exist, walk through one job with two phones. 5. A second experienced developer reads every access rule. Later the tests run on every change (QA-01, OPS-01). Of the 31 tests for the main paths of today's app 3 pass, with the prepared repair 19 ([16](16-TESTING-PLAN.md)).

## 14. Findings

Proof, solution and acceptance are in the [register](FINDINGS-REGISTER.md). P0 comes first, P4 can wait. Hours are estimates (**Assumption**). In brackets: the old number.

| ID | Priority | Finding | Hours | Chapter |
|---|---|---|---|---|
| BE-01 | P0 | No driver can take a job, and the simple repair would let several drivers win the same job | 8-14 | 8.4 |
| BE-02 | P0 | The list of jobs and the job page cannot load, and a second fault waits behind the first one | 6-10 | 5 |
| BE-03 | P0 | Chat, price offers, hotels and company accounts cannot be read, because the access rules call themselves | 4-8 | 5 |
| BE-05 | P0 | The licence check and the suspension of a driver must be complete before real drivers join (details private) | 10-18 | 8.8 |
| BE-08 | P0 | Approving a driver does not work and leaves no trace | 10-18 | 12.4 |
| LEG-07 (BE-25) | P0 | Numbered airport queue with asking prices | 1-2 | 10 |
| SEC-06 (BE-04) | P0 | Agreed jobs must be protected against one-sided changes (details private) | 6-12 | 8.7 |
| UX-02 (BE-10) | P0 | There is no "My trips": an agreed job is found only through notifications or chat, and nobody can finish it, cancel it or report a problem on it | 24-40 | 8 |
| BE-06 | P1 | Sign Out leads to an address that does not exist, and the driver stays signed in | 1-2 | 6.4 |
| BE-09 | P1 | Nothing runs by itself: listings, reservations and hand-offs never expire | 6-12 | 6.9 |
| BE-11 | P1 | One table mixes "I have an empty car" with "I have a passenger", and three of the five business situations cannot be expressed | 40-70 | 7 |
| BE-12 | P1 | There is no matching for drivers: nothing compares a planned return with the open jobs | 40-64 | 9 |
| BE-13 | P1 | Messages reach a driver only while the app is open, 6 of 14 kinds are never created, and the settings are read by nobody | 40-64 | 11 |
| BE-14 | P1 | "Track flight" stores invented arrival times and shows them as real | 1-3 | 10 |
| BE-15 | P1 | The server stores impossible and duplicate listings | 6-10 | 6.3 |
| BE-16 | P1 | Places are free text: Greek and many local names are not recognised, and a price limit without legal basis depends on them | 8-16 | 3 |
| BE-17 | P1 | The admin area cannot run the marketplace | 40-70 | 12 |
| BE-18 | P1 | Prices shown, prices charged and features sold do not match, and the beta switch has no effect | 4-8 | 13 |
| BE-20 | P1 | Stripe: lost events, ignored failed renewals, unknown price becomes "free", and the licence badge is mixed with the plan | 14-24 | 6.10 |
| BE-21 | P1 | 38 of 219 database calls in the code cannot work on the production structure | 10-18 | 5 |
| BE-23 | P1 | Service entry points must refuse by default (details private) | 2-4 | 6.5 |
| FE-03 (BE-22) | P1 | Failures are swallowed: 23 of 39 writes and 72 of 73 reads on the screens never look at the result | 10-16 | 4 |
| FE-17 (BE-27) | P1 | The chat shows the oldest messages, shows own messages twice, and says "accepted" when the price was not changed | 8-14 | 11.1 |
| QA-12 (BE-33) | P1 | Vehicle details and preferences in Settings are never saved, and the driver is not told | 6-10 | 6.2 |
| SEC-22 (BE-37) | P1 | Protection against too many requests must be set up (details private) | 4-8 | 6.8 |
| SEC-38 (BE-38) | P1 | No suspension, blocking or useful reporting | 10-20 | 12.2 |
| UX-17 (BE-07) | P1 | Two different registrations: the landing page leads to a light one, the full one is linked from nowhere, and car data is asked twice | 16-28 | 12.4 |
| UX-58 (BE-31) | P1 | A hotel booking promises a driver queue that does not exist | 1-2 | 3 |
| BE-19 | P2 | A JCC payment gives the customer nothing, and a repeated bank message is counted more than once | 12-20 | 6.10 |
| BE-24 | P2 | Flight matching can never suggest anything, and its data source has four gaps | 20-36 | 10 |
| BE-26 | P2 | The demand map always fails and then says that there is no activity | 8-14 | 10 |
| BE-28 | P2 | Price offers cannot be made, and after the repair they say "accepted" without changing the price | 10-16 | 7.2 |
| BE-29 | P2 | Handing a confirmed job to a colleague is refused at both ends | 8-14 | 7.1 |
| BE-30 | P2 | The WhatsApp bot has dead ends and stores a listing several times | 16-28 | 3 |
| BE-32 | P2 | The drivers directory is always empty | 2-4 | 5 |
| BE-34 | P2 | No money record is ever written, so earnings, tax export and reviews have no source | 12-20 | 8.12 |
| BE-35 | P2 | The owner's key figures cannot be calculated from today's data | 16-28 | 12.6 |
| BE-36 | P2 | Calls to outside services have no time limit and no second try, and errors go nowhere | 6-12 | 6.11 |
| OPS-14 (BE-42) | P2 | README, runbook, security policy and settings example contain wrong statements | 5-10 | 6.16 |
| UX-50 (BE-40) | P2 | A trusted colleague can be added only by typing a 36-character technical number | 8-12 | 6.2 |
| BE-41 | P3 | Business rules live inside the screens, some twice, while the services written for them are used by nobody | 12-20 | 6.1 |
| SEC-26 (BE-39) | P3 | Raw database messages are shown to users and API callers | 2-4 | 6.6 |
| BE-43 | P4 | Two jobs in a row, demand forecast and learned ranking | 40-80 | 9.12 |

The target also answers BIZ-01, BIZ-02, BIZ-07, FIN-03, GRO-07, GRO-08, QA-16 and QA-18. FIX-04 to FIX-07 belong to the prepared repair (13).

## 15. What could not be checked, and what is missing for it

| What | What is needed |
|---|---|
| Real answers of flight data, Stripe, JCC, Twilio and AI services. The code was tested against imitations | Test accounts |
| Photos of papers, live updates between two phones, real e-mails, sign-in with Google | A test project (OPS-04) |
| Alerts on real phones | One iPhone, one Android phone |
| Whether the flight data covers Paphos, and Larnaca without gaps | One week of comparison, 7.02 euros |
| Base area, fares, jobs between drivers | Lawyer and Licensing Authority |
| Start values of the matching, number of messages, share of critical ones | 5 to 10 drivers and 30 days |
| Real distances and driving times. Today's table is a placeholder | Measured once |
| The exact version of the live database (17.6). Our copy runs on 16 | A test project |

Times were measured on a shared computer with four cores. They show the size, not a promise. No lawyer, no driver and no human developer has checked this document yet.
