# 11 Performance

*This document answers: How fast is Dromos today? What makes pages slow or heavy? How many drivers can it carry, and at what cost? What should be done first?*

*Evidence basis: commit 4684151, measured on 24 December 2026. The four public pages were measured on the live site (chapter 4) and in a local copy. The pages behind the login were measured only in the local copy, with invented data. All values come from test programs that imitate a phone or a computer. Values from real drivers do not exist yet.*

## In short

1. **Dromos is light and quick to open.** On the live site the public pages reach 98 to 99 of 100 points for speed on the phone, 100 on the computer. The main content appears after 0.9 seconds. The technical base can stay.
2. **What to do.** First week: server to Dublin and hidden map off, together 0.75 to 1.5 hours. Days 15 to 30: pages that repair themselves (FE-07). Days 61 to 90: a job list that comes from the server. All six steps: 12 to 26 hours, 0 euros a month (chapter 13). The days belong to the full order. In the small order everything after the first week waits for gate 3 on 4 March ([plan, chapter 6](IMPLEMENTATION-PLAN.md)).
3. **The server works in the United States, the database in Ireland.** Every question of the server crosses the ocean and comes back. One line of settings repairs this (PERF-01).
4. **The job list, the most important page, shows its content last.** On a slow phone line the first job appears after 4.6 seconds, other pages need 1.5. First the page says that there are no jobs. In our trial the job came after 1.6 (PERF-03).
5. **The message list gets slower with every conversation.** With a delay of 0.08 seconds per question it took 2.4 seconds with 6 conversations and 7.6 with 21. In the trial 0.4 and 0.5 (PERF-02).
6. **Feed and profile load a map program that no page shows:** 583 and 590 KB on the first visit instead of 294 (PERF-04).
7. **One late file can kill a page.** In 23 of 27 tries the driver got an error text, or a page without a working button. "Try Again" never helped (FE-07).
8. **Accessibility misses your target on every page:** 80 to 93 points instead of more than 95 (PERF-07). It means use with weak eyes, by voice or with one hand.
9. **The database carries more drivers than Cyprus has, the pages do not.** First the message list becomes too slow, then the job list moves too much data. After the repairs nothing breaks up to 5,000 drivers (**Calculation**, chapter 12).
10. **Nobody measures real phones.** The reaction to taps (INP) has no value, because there are no visitors yet (PERF-08).

Points 4 to 8 were measured in the local copy. Today the lists of jobs and messages stay empty (BE-02, BE-03), so we repaired them there first.

Labels: **Verified**, **Reported** (from a named source), **Observation**, **Assumption**, **Calculation**, **Recommendation**, **Needs access**. Without a label, a statement about today is Verified (measured, or read in the code), a statement about the target is a Recommendation.

## 1. How it was measured

**Laboratory and field are two different things.** A laboratory test can be repeated and shows the causes. Field data comes from the phones of real visitors. The app has no measuring code, and the statistics of the hosting company are switched off. So **every number here is a laboratory number**. The field data of Google could not be asked, its shared daily limit was used up.

| Instrument | Setting | Chapters |
|---|---|---|
| Lighthouse 13.9.1, the test program of Google | Three runs per page and device, middle value. 24 runs live, 60 in the copy, 18 in a second check. Simulated phone: processor 4 times slower, 1.6 Mbps, 150 ms delay | 2 to 5 |
| Browser with a really slowed line and processor | Three runs, middle value. Fast 4G: 9 Mbps, 165 ms delay. Slow 4G: 1.6 Mbps, 562 ms. 3G: 0.5 Mbps, 2,000 ms | 5, 6, 8 to 10 |
| Relay between app and database | Adds 0, 40, 80 or 160 ms to every question and counts the questions | 7 |
| Finished code files, stopwatch | Size after compression. 40 calls per address | 8, 11 |

**Three versions of the app.** *As shipped:* today's code with the database structure of production (all Lighthouse runs). *Repaired copy:* the same, without the two database faults that hide jobs and messages (BE-02, BE-03). *Trial:* a private copy with four small changes (9.4), not part of the product.

**Limits.** The copy has no distance to the database (chapter 7). The test computer was shared, so differences below 10 percent mean nothing. Mbps says how much a line carries, delay how long it takes to answer. 1,000 ms are one second. KB are 1,024 bytes, kB (code files) 1,000.

All single runs and complete tables: [appendix](appendix/11-MEASUREMENTS.md).

## 2. The targets of your brief

| Target | Live site, four public pages | Local copy, ten pages, phone | Reached? |
|---|---|---|---|
| Lighthouse speed above 90 | 98 to 99, computer 100 | 94 to 100 on nine pages, map page 69 | Yes, except the map page |
| Accessibility above 95 | 89 to 93 | 80 to 93 | **No, on no page** |
| Best practices above 95 | 96 | 96 on nine pages, job list 77 | Yes, except the job list |
| Search basics (SEO) of public pages above 95 | 100 | 100 | Yes |
| Largest content visible (LCP) below 2.5 s | 0.9 s | 0.8 s on eight pages, alerts 3.0, map 5.5. Profile 3.1 in the second check | Public pages yes. Alerts and map no |
| Reaction to a tap (INP) below 200 ms | **No value** | **No value**, only a stand-in test (5.2) | Unknown |
| Jumping of the page (CLS) below 0.1 | 0 | 0 to 0.008 | Yes |

- **Accessibility.** Every page fails for the same two reasons: grey text with too little contrast and no marked main area. Some pages add fields, buttons and links without a name (3.3). Three repairs together should lift all pages above 95, because no other check fails (**Assumption**): UX-29 (4 to 8 hours), FE-21 (also UX-34, 6 to 12), PERF-07 (0.5 to 1).
- **Map page.** It never shows a map, and its data always fails (BE-26, also FE-18). Switch it off (UX-48), do not make it faster.
- **Alerts and profile.** Lighthouse calculates about 3 seconds. On a really slow line both showed their content after 1.5. No work now.
- **Job list, best practices.** 19 of the 23 missing points come from a message about our test server (**Observation**). Measure again after the repair of BE-02.

**A warning about the 100 points of the job list.** Lighthouse measures when the largest text is visible. On the job list this text is "No legs available matching your filters". It stands there after 0.8 seconds, before the app has asked for jobs at all. The page gets full marks for showing a wrong sentence quickly. When a driver sees the first job: chapters 6 and 9.

## 3. Ten pages in the local copy

### 3.1 Phone

As shipped, 30 runs, middle value of three, in brackets the range. "Points" are accessibility, best practices and search. "Blocked" is the time in which the phone cannot react while the page starts.

| Page | Speed | Points | Largest content, s | Blocked, ms | KB |
|---|---|---|---|---|---|
| `/` | 100 (99 to 100) | 90/96/100 | 0.8 | 81 | 266 |
| `/pricing` | 100 | 91/96/100 | 0.8 | 56 | 266 |
| `/auth/login` | 100 | 93/96/100 | 0.8 | 48 | 262 |
| `/auth/register` | 99 (98 to 100) | 89/96/100 | 0.8 | 100 | 270 |
| `/app/feed` | 99 (94 to 99) | 93/96/54 | 0.8 (0.8 to 2.9) | 113 | **587** |
| `/app/rides`, job list | 100 | **80/77**/63 | 0.8 | 66 | 288 |
| `/app/post` | 100 | 82/96/63 | 0.8 | 58 | 287 |
| `/app/notifications`, alerts | 94 (90 to 95) | 93/96/54 | **3.0** (2.8 to 3.1) | 122 | 309 |
| `/app/profile` | 98 (94 to 99) | 89/96/58 | 0.8 (0.8 to 3.0) | 126 | **602** |
| `/app/heatmap`, map | **69** (62 to 75) | 89/96/63 | **5.5** (5.5 to 5.7) | **429** (251 to 696) | 573 |

### 3.2 Computer

100 points for speed on nine pages, 97 on the map page. The largest content appears after 0.2 to 0.3 seconds, on the map page after 1.3. The other points are the same as on the phone.

### 3.3 Checks that failed

| Check | Pages | Repair |
|---|---|---|
| Contrast of text | All ten | UX-29 |
| No marked main area | All ten | PERF-07 |
| Order of headings, link shown only by its colour | Headings: `/`, `/pricing`. Link: `/auth/register` | PERF-07 |
| Fields, buttons or links without a name | `/app/rides`, `/app/post`, `/app/profile`, `/app/heatmap` | FE-21 |
| Faults in the browser log | All ten: icon files are missing. Job list also a refused request | FE-05, UX-44, BE-02 |
| Closed to search engines, some without a short description | The six pages behind the login | Wanted, see 3.4 |

### 3.4 How to read these results

- **54 to 63 points for search behind the login are right.** Private pages must not appear in search engines. But today only the file `robots.txt` asks for that. A header and a tag "noindex" are needed (GRO-06, [14, chapter 13](14-GROWTH-STRATEGY.md)). The 100 points of the public pages check technical basics, not whether anybody finds Dromos.
- **Feed and profile vary,** because they arrive in two parts, frame and content. Lighthouse counts the content sometimes early, sometimes late.
- **Second check.** A second AI reviewer made 18 more runs on six pages. Four pages differed by one point at most, the map page had 77. The profile gave 93 to 94 points and three times 3.1 seconds, so there the higher time is not an exception.

## 4. Live site

24 December 2026, 19:46 to 19:49 in Cyprus, from a data centre in the United States. Middle value of three runs. Only page views: no sign-in, no form sent. **This is a laboratory test too.**

| Page | Speed | Points | Largest content, s | Blocked, ms | First answer, ms | KB, requests |
|---|---|---|---|---|---|---|
| `/`, phone | **99** | 90/96/100 | 0.9 | 113 | 25 | 267, 19 |
| `/pricing`, phone | **99** | 91/96/100 | 0.9 | 114 | 26 | 267, 19 |
| `/auth/login`, phone | **98** (97 to 98) | 93/96/100 | 0.9 | 180 | 24 | 263, 18 |
| `/auth/register`, phone | **99** (98 to 99) | 89/96/100 | 0.9 | 144 | 26 | 271, 20 |
| All four, computer | **100** | The same | 0.3 | 0 to 1 | 25 | The same |

- **The local copy tells the truth.** The points and the failed checks are the same as in chapter 3, and nothing jumped (CLS 0). The size differs by 1 KB, the speed by two points at most.
- **The first answer** comes from finished files near the computer that asked. From Cyprus it was not measured.

## 5. Core Web Vitals and the first answer of the server

### 5.1 Largest content (LCP)

Core Web Vitals are three values with which Google describes how a page feels: largest content, reaction, jumping. The first one is in chapters 2 to 4. On a really slow line the content that the driver wants came after 1.5 seconds on five of six pages. The job list needed 4.5 (6.1).

### 5.2 Reaction to taps (INP)

**INP is not available.** It is a value of real visits, and there are none. Our stand-in test is not an INP value: eight actions, ten taps or letters each, processor 4 times slower. The middle reaction took 40 to 64 ms on all pages except the posting page. There a tap took 120 ms (slowest 216) and a typed letter 132 (slowest 280). Three of the 80 reactions took more than 200 ms, all on this page. Every letter draws the whole form again (`src/app/app/post/page.tsx`, 392 lines). The new posting form should solve this (UX-08, FE-12).

**The bigger problem: on a slow line the page is visible but does not listen yet.** On slow 4G the text stands there after 1.5 seconds, taps are accepted after 2.5 to 3.1. On 3G the gap is 4 to 6 seconds (UX-36).

### 5.3 Jumping (CLS)

0 on nine pages, 0.008 on the job list. The font brings a stand-in letter of the same width, and there are hardly any pictures. Photos are the risk for later (10.2).

### 5.4 First answer of the server (TTFB)

- **Public pages:** 24 to 26 ms live, 3 to 7 in the copy.
- **Pages behind the login that the server makes:** 13 to 15 ms in the copy. In production the content follows 0.1 to 0.8 seconds later, on the message list several seconds (**Calculation**, chapter 7). Real times: **Needs access**.
- **Pages that load in the phone,** such as job list, posting and map: 5 to 10 ms, but the content comes later.

## 6. Slow lines

Repaired copy, processor 4 times slower, middle of three runs. "Content" is what the driver wants, on the job list the first job. "Reacts" means that the first tap has an effect.

### 6.1 First visit, nothing stored in the phone

Each cell: text/content/reacts, in seconds.

| Page | Fast 4G | Slow 4G | 3G |
|---|---|---|---|
| `/` | 0.6/0.6/0.8 | 1.5/1.5/2.5 | 4.9/4.9/8.5 |
| `/auth/login` | 0.7/0.7/1.1 | 1.5/1.5/3.0 | 5.0/5.0/10.6 |
| `/app/feed` | 0.7/0.7/1.4 | 1.5/1.5/3.1 | 4.9/5.3/10.6 |
| **`/app/rides`** | 0.6/**1.9**/0.9 | 1.5/**4.5**/2.7 | 5.0/**14.2**/9.6 |
| `/app/notifications` | 0.6/0.7/1.1 | 1.5/1.5/3.0 | 5.0/5.3/10.5 |
| `/app/profile` | 0.6/0.7/1.0 | 1.5/1.5/2.8 | 4.9/5.2/9.7 |

1.5 seconds on a slow line is good. Only the job list makes the driver wait three times longer, and it is the page they come for. A second series gave 4.6 instead of 4.5. [05](05-UI-UX-AUDIT.md) used a slower line (0.4 Mbps) and a normal processor. There the job list came after 8 to 8.5 seconds, and the posting page ignored taps until 6.5 to 7.

### 6.2 Second visit, code files already stored

This is the normal case for a regular driver: 10 to 14 KB per page. On slow 4G the content appears after 1.0 second (feed, profile) and 2.2 (job list), on 3G after 2.5 and 5.1.

### 6.3 Moving inside the app

After a tap in the bottom bar the page changes within 0.1 to 0.5 seconds on every line. The next pages were loaded in the background before. Keep this. The content of the job list needs 1.0 second even without any limit of the line, 1.5 on slow 4G, 3.1 on 3G. Publishing a listing takes 0.3 seconds on fast 4G, 0.7 on slow 4G, 2.2 on 3G.

### 6.4 When one code file is lost on the way

On a weak signal a code file can arrive too late or not at all. Each code file of three public pages was lost once, 27 cases:

| What happens | File too late (0.7 s) | File refused at once |
|---|---|---|
| The page is replaced by "Something went wrong" | 11 | 0 |
| **The page looks right, but no button reacts and nothing is said** | 12 | 12 |
| No harm | 4 | 15 |

"Try Again" helped in 0 of 11 cases, a full reload in 11 of 11. The button does not ask for the file again (`src/app/error.tsx`). The same can happen to a driver who keeps the page open while a new version goes live. Repair: FE-07, 1 to 3 hours.

## 7. Distance between server and database

### 7.1 The rule

The server that builds the pages stands in Washington ([`iad1`](https://vercel.com/docs/regions)), the database in Ireland (`eu-west-1`). The phone asks the server once. The server asks the database several times, and mostly waits for one answer before it asks the next question:

**Time of a page = own work + questions in a row x one trip**

The relay confirmed this rule. With 80 ms per trip a message list with 21 conversations should need 578 + 87 x 80 = 7,538 ms. We measured 7,589.

**How long is one trip?** Others measured [70.3 ms](https://www.economize.cloud/resources/aws/latency/us-east-1-vs-eu-west-1/) and [66.6 ms](https://gist.github.com/caius/21eca095ba281393f0616e2325410278) (**Reported**). The distance alone needs at least 55 ([12, chapter 13.1](12-INFRASTRUCTURE.md)). This document counts with **70 ms**. The value of the live site: **Needs access**.

### 7.2 Questions per page

The question "who is signed in" is included, it goes to Ireland too. The message list asks 3 questions and **4 more for each conversation**. The other pages behind the login ask 2 to 11. File and line of every question: [appendix, chapter 4](appendix/11-MEASUREMENTS.md). Today the message list and the conversation stop after two questions with an error (BE-03). The numbers show the state after that repair.

### 7.3 What it costs, and what the two repairs bring

Two repairs are independent of each other: **shorter trips** (server to Dublin, PERF-01) and **fewer questions in a row** (ask side by side, PERF-02). The second one was measured in the trial. The four columns on the right are a **Calculation** for the live site, in seconds. It counts 70 ms per trip today and 2 ms when both stand in Ireland (**Assumption**).

| Page | Questions in a row, today/trial | Measured at 80 ms, today/trial | Live today | Only Dublin | Only side by side | Both |
|---|---|---|---|---|---|---|
| Message list, 21 conversations | 87/4 | **7,589/473 ms** | 6.7 | 0.8 | 0.5 | 0.2 |
| Message list, 6 conversations | 27/4 | **2,362/388** | 2.1 | 0.2 | 0.4 | 0.1 |
| Start page of the office (area of the administrator) | 11/2 | 973/215 | 0.9 | 0.1 | 0.2 | 0.1 |
| Conversation | 8/2 | 710/208 | 0.6 | 0.1 | 0.2 | <0.1 |
| Page of a driver | 5/2 | 448/194 | 0.4 | 0.1 | 0.2 | <0.1 |
| Feed | 4/3 | 368/276 | 0.4 | 0.1 | 0.3 | 0.1 |
| Own profile | 3/2 | 279/189 | 0.2 | <0.1 | 0.2 | <0.1 |

The job page asks two questions: 0.2 seconds today, less than 0.1 from Dublin.

**What it means.** The move is one line, `"regions": ["dub1"]`, in a new file `vercel.json`, for 0 euros on [every plan](https://vercel.com/docs/functions/configuring-functions/region). It brings almost everything. Dublin is also nearer to Cyprus, about 3,700 km instead of 9,200. Asking side by side is still worth it for the message list, because this page grows with every conversation.

**Not included:** after a pause the hosting company must first start the program ("cold start"). Not measured (**Needs access**).

### 7.4 Pages that load in the phone

Job list, posting, flights and others arrive as an empty frame, then the phone asks. The job list asks the database in Ireland directly, so the move to Dublin does not make it faster.

### 7.5 The login check (PERF-06)

A page that the server makes behind the login first asks the login service who is signed in. The questions to the database wait for the answer. So the feed needs three steps in the trial, not two.

The security review asks for a second layer of session checks (SEC-17). Built in the simplest way it costs speed. The framework (Next.js, the ready-made base of the app) loads 6 to 11 linked pages in the background. Each of them would ask again. In a private copy one page view then caused 8 to 13 such questions instead of at most one. The feed took 457 instead of 367 ms (at 80 ms per trip).

**Solution:** the second check runs on the own server, without a trip (function `getClaims`). This needs a login service that signs with a modern kind of key ([explanation](https://supabase.com/blog/jwt-signing-keys), [discussion](https://github.com/orgs/supabase/discussions/29289)). Only sensitive actions ask the login service itself. The kind of keys of the live project: **Needs access**. SEC-17 is planned for days 8 to 14, long before PERF-06. Build it this way from the start.

## 8. What the phone has to load

Sizes after compression. The size of each of the 43 pages: [appendix, chapter 5](appendix/11-MEASUREMENTS.md).

### 8.1 The shared base

102.4 kB on every page: React, which draws the page (54.2), Next.js, which changes the pages (46.0), and start files (2.2).

### 8.2 What comes on top

The own code of a page is very small, 0.2 to 4.7 kB. The largest avoidable part of normal pages is the database library (PERF-09). It has 61.3 kB on 18 pages, 34 to 45 of it unused at the start.

### 8.3 First load per page

| Pages | Code, kB |
|---|---|
| Landing page, prices, own profile, message list, job page, most office pages | 102 to 115 |
| 18 pages with the database library: login, registration, feed, job list, posting, alerts, conversation, airport and others | 166 to 178 |
| **Map page.** The map program (MapLibre) alone has 272.3 | **380** |

### 8.4 The hidden download (PERF-04)

The framework loads the pages behind all links in the background (6.3). But the feed and the profile have a small link to the map page (`src/app/app/feed/page.tsx:62`, `src/app/app/profile/page.tsx:168`). So the phone also loads the map program and its parts, **287 kB**, for a map that never appears. Without it the first visit needs 294 KB instead of 583 (feed) and 590 (profile). On the feed the line is free again after 4.5 instead of 6.5 seconds on slow 4G, 15.1 instead of 22.7 on 3G. Repair: remove the two links together with the page (UX-48).

## 9. The job list, step by step

### 9.1 What happens in the first second

Repaired copy, one open job, no limit of the line. Lines are those of `src/app/app/rides/page.tsx`.

| Time after opening | What the driver sees | Why |
|---|---|---|
| 0.05 s | **"No legs available matching your filters"** | The page starts as "not loading" with an empty list (lines 23-24) |
| 0.6 s | "Loading available legs...", and only now the first request | A wait of 0.5 s, meant for typing in the filter, also applies to the first load (36-37, 113) |
| 0.64/0.75/0.96 s | The job | When the database needs 0/0.1/0.3 s |
| Never | When the answer is a fault, the wrong sentence stays (101-103, 223) | Failures are swallowed (FE-03, also UX-13) |

On a slow line the first step is much longer: first the code must arrive.

### 9.2 With many open jobs

The page asks for all open jobs at once (lines 40-53). First visit, processor 4 times slower:

| Open jobs | Answer in KB, uncompressed/compressed | First job, no limit/slow 4G, s | Elements on the page | Phone blocked, s |
|---|---|---|---|---|
| 3 | 3/1 | 1.2/4.5 | 240 | 0.3 |
| 50 | 55/3 | 1.2/4.8 | 2,231 | 0.5 |
| 1,000 | 1,104/38 | 1.9/**11.2** | **42,447** | **2.7** |
| **Trial, 1,000 jobs, first 30 from the server** | Part of the page | 0.4/**1.5** | 1,387 | 0.4 |

In the first year 50 open jobs at once would already be a success. The problem is the start of the page, not the number of jobs.

### 9.3 Live updates (PERF-05)

After every change of any job the page loads the **complete** list again (lines 121-126, `src/lib/hooks/useRealtimeLegs.ts:15-45`). **Calculation:** 100 open phones and 60 changes an hour make 6,000 complete lists an hour. The copy had no live service, so only the size of each load was measured.

**Recommendation:** show a line "3 new jobs" and load after a tap, at most once in 30 seconds and never in the background.

### 9.4 The trial: what four small changes bring

(1) The first 30 jobs come with the page, without the wait at the start. (2) No background loading behind the links to the map (8.4). (3) Questions side by side on six pages. (4) The message list asks for all conversations at the same time (7.3). The code is in the private annex, as an example, not reviewed. The job list, today/trial, in seconds:

| Line | First job | Reacts to taps | Line is free |
|---|---|---|---|
| Fast 4G | **1.9/0.7** | 0.8/1.3 | 2.1/1.5 |
| Slow 4G | **4.6/1.6** | 2.7/3.4 | 5.2/4.1 |
| 3G | **14.2/5.3** | 9.6/11.5 | 16.3/14.2 |

**One drawback:** the job list accepts taps 0.5 to 1.9 seconds later, because the list travels before the code. **Recommendation:** make the job cards real links, which work before the code has arrived.

## 10. Map, pictures, fonts, storing, place of the work

### 10.1 Drawing the map

The map never appears, because its area has the height 0 (BE-26). We corrected this in the test browser and added invented points. The map then was visible after 1.4 seconds, on slow 4G after 5.6, and blocked the phone for 1.3 to 1.4. Every movement asks the own server again: 18 requests for five short drags. The public servers of OpenStreetMap that deliver the map pictures give [no guarantee](https://operations.osmfoundation.org/policies/tiles/) (**Reported**, OPS-15). If a map returns: load it only after a tap on "Map", wait 0.4 seconds after a movement, keep answers for a day. Use a service with a contract.

### 10.2 Pictures

- The app uses 19 plain picture tags. The picture part of the framework, which makes small versions by itself, is not used.
- The initials of a driver without a photo are drawn by an outside company (`src/lib/constants.ts:56`). Better: draw them in the app (SEC-27).
- Photos in posts have no reserved space (`src/components/feed/FeedClient.tsx:227`, `src/app/app/driver/[id]/page.tsx:179`), so the page will jump. They are also stored and shown in full size (`src/app/app/post/page.tsx:78-80`), often several megabytes. **Before photos of cars or papers are shown:** reduce them to 1,200 pixels in the phone and give them a fixed frame. Load them only when they come into view.

### 10.3 Fonts

Very good, keep it. One typeface (Inter) comes from the own server. Latin (48.3 kB) and Greek (19.0) are loaded early. Russian needs 18.5 kB more, only when Russian letters appear.

### 10.4 Storing (caching)

- **Right:** code files and fonts are stored for one year. The four public pages are finished files in the network of the hosting company. Private pages and answers of the own interfaces are never stored.
- **Missing:** going back to the job list loads everything again. Keep the last list for a minute and show it while the new one loads. Without a signal nothing appears (FE-05).

### 10.5 Server or phone: where the pages are made

24 of 43 pages are made by the server, 19 in the phone. On slow 4G feed and alerts come from the server and show content after 1.5 seconds. The job list is made in the phone and needs 4.5. The rule: **a list that the driver wants at once comes from the server. Forms and chats work in the phone.**

## 11. Answer times of interfaces and database

### 11.1 Interfaces and pages

Local copy, little data, one call after the other. An interface is an address that the app calls. In production every question in a row adds about 70 ms.

| Call | Middle, ms | 95 percent under, ms |
|---|---|---|
| Database: open jobs, own profile, 15 posts, 50 alerts | 3.1 to 4.2 | 3.7 to 6.0 |
| Sign in with password, slow on purpose for safety | 74.1 | 80.1 |
| Own interfaces: colleagues, licence, flights, tax file | 15.6 to 21.1 | 18.4 to 24.8 |
| Pages: alerts, profile, airport, feed, earnings, message list with one conversation | 26.5 to 52.9 | 30.9 to 58.2 |

### 11.2 Database

**The database is not the bottleneck.** We filled copies with invented data, on a small test computer ([08, chapter 10](08-DATABASE-AUDIT.md)):

- With 100 drivers every main question takes 0.7 to 15.5 ms. With 50,000 drivers and 925,000 listings the first 30 jobs take 4.3, all open jobs 67.8.
- Only the chat needs an index, a list with which the database finds rows quickly. With 50,000 drivers the list of conversations takes 580 ms today and 4.8 with it, one conversation 166 and 1.5 (DB-16).
- **The new listing model needs its indexes and the fast form of the access rules from the first day.** With both the first 30 jobs take 3 to 4 ms. Without both it was unusable from about 1,000 drivers on, 1.2 seconds (DB-15, DB-16).
- 50 drivers took the same job at the same moment. The new function answered in 34 ms (middle), 95 percent under 71 ([07, chapter 8.4](07-BACKEND-AUDIT.md)).

## 12. More drivers: what breaks first, and what it costs

Your brief names six numbers of drivers. We added 2,000, because Cyprus has 1,893 taxi licences (**Reported**, [03, chapter 2.1](03-COMPETITOR-ANALYSIS.md)). More means other countries. The three paths of [18](18-FINANCIAL-PROJECTIONS.md) end with 90 to 450 active drivers at the end of 2029. For you the first two rows count.

All of this is a **Calculation**, as if BE-02 and BE-03 were already repaired. Reloads and data (not compressed) come from [08, chapter 10.5](08-DATABASE-AUDIT.md). It assumes 6 listings per driver and month and 4 changes per listing. In the busiest hour 20 percent of the drivers look at the list. 1,000 listings count as 513 kB, a shorter form of the list, and no load brings more than 1,000. The costs come from [12, chapter 14.2](12-INFRASTRUCTURE.md) and its [appendix](appendix/12-COST-DETAILS.md): expected use, without VAT and without people.

| Active drivers | Lists loaded again, busiest hour | Data a month, GB | What breaks first | What to do | Euros a month |
|---|---|---|---|---|---|
| 100 | 160 | 0.3 | The message list: 7.6 seconds with 21 conversations (7.3) | PERF-01, PERF-02 | 78 |
| 500 | 4,000 | 38 | The same, now for everybody: 23 conversations each after three months | The same, and DB-16 | 135 |
| 1,000 | 16,000 | 308 | The data volume. The paid database plan contains [250 GB](https://supabase.com/docs/guides/platform/billing-on-supabase) | PERF-03, PERF-05 | 238, at high use 693 |
| 2,000 | 64,000 | 2,460 | The list loses jobs without a word: the data service sends at most 1,000 rows if the usual setting is active (**Needs access**) | PERF-03: 30 jobs, then "show more" | 238 to 715 |
| 5,000 | 400,000 | 15,400 | Costs, slow phones | The same repairs | 1,410 |
| 10,000 | 1,600,000 | Not counted | The database: 444 lists a second are wanted, 343 were possible | The same repairs: 67 are wanted, 1,669 possible | About 1,800 to 4,200 |
| 50,000 | 40,000,000 | Not counted | Impossible | After the repairs 333 are wanted. Then a larger server, archive for old rows | Not calculated |

- **Today** hosting and database are free. The two paid plans that real drivers need cost 42 euros a month together.
- **The amounts assume the repaired list.** With the list of today, the data above 250 GB costs extra. That is about 5 euros a month with 1,000 drivers, 186 with 2,000 and 1,277 with 5,000. Compressed it is far less. With a spending limit the service stops instead.
- **Sources** of all amounts: [appendix, chapter 11](appendix/11-MEASUREMENTS.md).

**The answer for you:** PERF-01, 02, 03 and 05 and the indexes (DB-16), together 11.5 to 24 hours, are enough for the whole trade of Cyprus.

## 13. Order of work, ranked by measured benefit

| Order | What | Benefit | Hours | Finding | When |
|---|---|---|---|---|---|
| 1 | Server to Dublin | 0.1 to 0.8 s on most pages behind the login, several seconds on a long message list (**Calculation**) | 0.5 to 1 | PERF-01 | First week |
| 2 | Job list: first 30 jobs from the server, wait only while typing, "Loading" at the start | First job 1.2 s earlier on fast 4G, 3.0 on slow 4G, 8.9 on 3G | 4 to 8 | PERF-03 | Days 61 to 90, with the two new lists |
| 3 | Questions side by side, one question for the message list | At 80 ms: 2.0 s less with 6 conversations, 7.1 with 21 | 4 to 8 | PERF-02 | Message list: months 4 to 6, together with the chat (FE-17, also BE-27). Other pages: months 7 to 12 |
| 4 | Pages repair themselves after a lost file | A reload repaired 11 of 11 pages, "Try Again" 0 | 1 to 3 | FE-07 | Days 15 to 30 |
| 5 | No hidden map | 289 KB less on the feed, 296 on the profile | 0.25 to 0.5 | PERF-04 | First week |
| 6 | No complete reload after every change | Up to the full list per change and phone | 2 to 5 | PERF-05 | Days 61 to 90 |

Together 11.75 to 25.5 hours, 0 euros a month.

**Then, in months 7 to 12, without a measured gain in seconds:** PERF-07 (main area, headings, icons) and PERF-06 (login check without a trip, but see 7.5). Also PERF-08 (measuring real phones, limits) and PERF-09 (61 kB less on up to 18 pages).

The times follow the [roadmap](17-DEVELOPMENT-ROADMAP.md). **One wish:** build the first step of the measurement, about two hours, before the app opens for all members (end of April to mid June, in the small order about end of July). Otherwise nobody sees the speed on their phones.

**What not to do:** no other framework or hosting company, no paid speed service, no own cache server. No rewriting of database questions, except for the message list. No measurement asks for more.

## 14. Keep it quick: limits and measuring

The automatic check before publishing ("pipeline", OPS-01, [16, chapter 9](16-TESTING-PLAN.md)) should stop a change that breaks one of the first three limits:

| Limit | Value | Today |
|---|---|---|
| Code of a page that drivers use | 200 kB | 102 to 178, map page 380 |
| Everything on the first visit | 350 KB | 262 to 310, feed 587, profile 602, map page 573 |
| Lighthouse on the phone | Speed 90, accessibility 95 | 94 to 100 (map page 69), 80 to 93 |
| Questions in a row per server page | 3 | Up to 87 |
| First job on slow 4G, with 10 and with 1,000 jobs | 2.0 s | 4.5 to 11.2 |

The accessibility limit starts after the repairs of chapter 2 (months 7 to 12), or it would stop every change. The last limit is also in the [launch checklist](20-LAUNCH-CHECKLIST.md).

**Measuring real phones.** The framework can report the web values of each visit (`useReportWebVitals`). A small own table with page, value, kind of phone and time is enough, without name and account number. Look at the value that three of four visits beat (the "75th percentile"). The ready service of the hosting company is not needed (its price was not checked).

**Measure again** after the repair of BE-02 and BE-03 and after the move to Dublin. The test project (OPS-04) will have the real distance behind the login. Then take two real phones, an older Android and an iPhone, to the car park of Larnaca Airport.

## 15. Findings

| ID | Priority | Finding | Hours | Chapter |
|---|---|---|---|---|
| PERF-01 (also OPS-08) | P1 | The server works in the United States, the database in Ireland: a page crosses the ocean two to eleven times, the message list far more often | 0.5 to 1 | 7 |
| PERF-03 (also DB-18) | P1 | The most important page shows its content last: the job list waits half a second by design, loads in the phone and loads everything | 4 to 8 | 9 |
| PERF-02 (also DB-17) | P2 | Pages ask the database one question after the other, although most questions do not depend on each other | 4 to 8 | 7.3 |
| PERF-04 | P2 | Every first visit to the feed and the profile downloads a map program of 287 kB that never shows a map | 0.25 to 0.5 | 8.4 |
| PERF-05 (also DB-19) | P2 | Every change of any job makes every open phone load the complete list again | 2 to 5 | 9.3, 12 |
| PERF-06 | P2 | The login is checked over the network on every page, and a second check can multiply this | 2 to 4 | 7.5 |
| PERF-07 | P2 | Accessibility misses the target of 95 on all ten measured pages, and missing icon files cost points everywhere | 0.5 to 1 | 2, 3.3 |
| PERF-08 | P2 | Nobody will notice when the app becomes slow: no measurement on real phones, no limit in the pipeline | 3 to 6 | 14 |
| PERF-09 | P3 | The database library is loaded on 18 pages, mostly unused | 0 to 2 | 8.2 |

Together 16.25 to 35.5 hours, already inside the roadmap. Evidence, solution, acceptance test and meaning of the priorities: [register](FINDINGS-REGISTER.md). Connected findings: OPS-10, FE-06, SEC-37, UX-11, BE-41.

## 16. What could not be checked, and what is missing for it

| What | What is needed |
|---|---|
| LCP, INP and CLS of real users | Real visitors and a measuring code (PERF-08) |
| Pages behind the login over the real distance, live updates, battery, pictures from other companies | A test project (OPS-04) |
| Real trip time to the database, "cold start", speed of the live database (version 17.6, our copy 16), kind of login keys, the 1,000 row setting | A look into the settings and logs of the live project |
| Real phones, heat, old processors | An older Android phone and an iPhone |

**One known fault of the framework** does not touch these values. The app sometimes draws a page twice (FE-25, [06, chapter 2.7](06-FRONTEND-AUDIT.md)). It ends with the framework update (FE-09).
