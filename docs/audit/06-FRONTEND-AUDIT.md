# 06 Frontend audit: code of the screens, phone and installation, languages

*This document answers: how are the screens built, and what breaks in them? Website or store app? How do three languages get in? What comes first?*

*Evidence: commit 4684151 and the structure of the live database, read on 24 December 2026. Tests ran in a local copy with invented data and simulated phones, never on a real phone. Nothing was changed on the live system.*

## In short

1. **No rebuild is needed.** The base is modern and small. The faults lie between the screens and the database.
2. **After the honest page and the backup, by 18 January at the latest: take away what cannot work.** Hide pages and buttons without a function, repair missing addresses and Sign Out (UX-48, FE-19, BE-06).
3. **By 17 January: update the packages,** the ready-made parts written by others. Two of them have weaknesses rated critical (OPS-13).
4. **By 31 January, at the latest mid February: the next main version of the framework,** the ready-made base of the app. According to a public answer from its project, the installed one gets security updates only until 31 January 2027 (FE-09).
5. **By mid February: the prepared repair** for 5 to 10 drivers you know. Today the job page does not look whether a job is still free (BE-01). With it come failure pages that load themselves again (FE-07). **If you have to pay a developer,** the repair falls away, because the new model replaces it. Point 4 and the failure pages wait for gate 3, the decision of 4 March after the phone trial ([plan, chapter 6](IMPLEMENTATION-PLAN.md)).
6. **Only after a yes at gate 3: the large part.** Today 23 of 39 places that save and 72 of 73 that read never look at the result (FE-03). Nothing warns when code and database do not fit: 59 mismatches in 24 files (BE-21).
7. **Before the app opens for all members: the installable web app.** Today Dromos is a website with a bookmark: no icon, no offline copy, no alerts (FE-05). On a weak line pages break and written texts are lost (FE-04). Same code, no store: 28 to 46 hours, 1,300 to 3,900 euros. With SMS, settings and tests on real phones the plan counts 64 to 104 hours (11.5).
8. **Later the same app in the stores,** when the figures of chapter 11.8 are reached: Google Play 6 to 12 hours more, then the iPhone 70 to 130. **Not now:** React Native, Flutter or two native apps. They cost 330 to 1,100 hours, take over every fault of rules and database, and solve none.
9. **Greek, English and Russian need no rewrite.** This was tried with all 43 pages. The work is the number of texts, 1,245 in 96 files: 36 to 61 hours plus translation (FE-13, FE-14, FE-15).
10. **21 findings:** 10 with priority P1, 8 with P2, 3 with P3, together 128 to 229 hours. They are already inside the plan of [17](17-DEVELOPMENT-ROADMAP.md). Do not add them again.

Look and words: [05](05-UI-UX-AUDIT.md). Server: [07](07-BACKEND-AUDIT.md). Speed: [11](11-PERFORMANCE.md).

**Labels.** Facts about today's app are **Verified**: run in the local copy or read in the code. Statements about the target are **Recommendations**. Every other label stands at its sentence: **Reported** (seen only through a search service), **Observation** (open to judgement), **Assumption**, **Calculation**, **Needs access**, **Needs legal advice**. Hours are estimates.

**Words.** *Frontend:* the part of the software that runs in the phone or prepares the pages for it. *Gate:* a date with numbers that decide about going on. *Pipeline:* checks that run by themselves before a change goes live. *Cookie:* a small note that the browser keeps for a website. *Feed:* the social wall of the app. *Repaired copy:* a test copy in which only the fault in front of a screen was corrected. It is not the prepared repair of chapter 13.

## 1. How this was checked

Every file of the screens was read completely: 43 pages, 144 source files with 20,150 lines, 17 test files with 3,509 lines. Browser tests ran in the engine of Chrome at 360 to 412 px, upright and landscape. They used slow lines, no connection, a refusing server and expired logins.

A second AI reviewer checked every finding again. All hold, seven were corrected. [06-code-checks.js](appendix/06-code-checks.js) repeats the counts at any time. It only reads.

## 2. How the frontend is built

### 2.1 Framework and versions

- **Installed:** Next.js 15.5.15 with the "App Router" (pages, addresses, server code), React 19.2.5 (draws the screens), TypeScript 5.9.3 (finds mistakes before running) and Tailwind CSS 3.4.19 (look). Supabase brings login, database and live updates. All are right choices. Updates are due (chapter 9).
- **Not there:** a library for forms, state, data, tests or translation. Only translation is needed now. An automatic code check, a test command and a pipeline are missing too (OPS-01, OPS-03, QA-01).

### 2.2 Folders

43 pages: 24 in the driver app, 10 for the administration, 4 for hotels, 3 for sign-in and registration, 2 public ones. Next to them stand 23 server addresses (API: here the screens send data to the server) and 10 shared parts. `src/lib` holds rules, prices and outside services. Lines per folder: [list 1](appendix/06-FILE-LIST.md).

### 2.3 Pages made by the server and pages made in the phone

Either the server prepares the page and the phone receives finished content. Or the phone receives a program that fetches the content afterwards. The first way is faster on a weak line. 24 of the 43 pages come from the server, 19 run in the phone (list 1).

**Judgement:** right for forms, wrong for lists that a driver wants to see at once: jobs, trusted colleagues, flights. In a trial the server made the list of jobs. On slow 4G the first job came after 1.6 instead of 4.6 seconds ([11, chapter 9](11-PERFORMANCE.md)).

### 2.4 How the pages get their data

- **Three ways side by side.** Some pages ask the database directly, from the server or from the phone. Others use a server address of their own (posting, licence, trusted colleagues, hotels). *Recommendation:* read on the server page, send every change through one server function that checks the input and answers clearly.
- **One after another.** Server pages wait for one answer before they ask the next question (PERF-02).
- **Never kept.** 22 pages and frames and 19 server addresses are built fresh each time (`force-dynamic`). Right for jobs, slow for lists that never change, such as districts.
- **No limits.** The list of jobs asks for all open jobs (PERF-03), and again after every change of any job (PERF-05). The list of messages has no limit either.
- **Live updates.** Feed and airport page wait for signals that production never sends ([08, chapter 11](08-DATABASE-AUDIT.md)).
- **After a change** 12 places ask for fresh data with `router.refresh()`. On pages with a loading picture this is not reliable. In the trial of the repair the job page kept the old state after 14 of 40 taps (UX-03, old number FIX-01). After a full load of the page it was 0 of 30. *Recommendation:* load the whole page after every step of a job, as the prepared repair does. Measure again with version 16.

### 2.5 State: what the screen remembers

- Only the built-in tool of React is used (`useState`), enough for this size.
- Filters and form entries are neither in the address nor stored. Going back loses them (UX-14), a reload empties a half-written form (FE-04).
- Data copied into the screen is not renewed after saving: members of a hotel (FE-22), airport queue, feed.
- Good example for chat and forms: `LikeButton.tsx:19-53` and `FollowButton.tsx:18-40` show the tap at once and take it back when the server refuses. Taking a job must wait for the server (11.3).

### 2.6 Forms and checks

- 21 forms check their input by hand, without one description of what is allowed (FE-12). The posting form demands 30 minutes until departure (`post/page.tsx:121-128`), the server has its own rules, the database a third set.
- The registration shows its success page after 40 ms, but the saving ended after 2,175 ms (UX-16). It has no form element, so "Go" on the keyboard does nothing. It refuses the phone number that it prints as the example (UX-18).
- **Trap for later:** the fields have no names today. When they get names, give every form `method="post"`. Otherwise a page whose code did not load (FE-07) would write e-mail and password into the address.

### 2.7 Loading, failure and empty pages

- **Loading pictures** (grey shapes until the data comes) exist for nine areas and work well. Administration and hotels have none.
- **Failure pages (FE-07):** two files, `src/app/error.tsx` and `src/app/app/error.tsx`. In a test every code file of three public pages was lost once, 27 cases, in two ways ([11, chapter 6.4](11-PERFORMANCE.md)).
  - *File too late:* 11 times the failure page came. "Try Again" helped in 0 of 11, loading the page again in 11 of 11. 12 times the page looked right, but no button reacted. 4 times no harm.
  - *File refused at once:* never a failure page, but again 12 pages without a working button.
  - *Solution:* the page loads itself again once, then it shows a plain sentence with a button that really reloads. These few lines stand in the frame of the page, outside the files that can get lost. Add `global-error.tsx` for faults of the frame itself. Print no raw technical text.
- **Page drawn twice (FE-25).** In about one of twenty page views (46 of 950) the app throws the finished page away and draws it again. Drivers hardly notice it, automatic tests and the error monitor do ("React error #418"). The cause is a known fault in the framework's own copy of React. With the [official correction](https://github.com/facebook/react/pull/35494) it was 0 of 250. Version 16.2 names this correction, 15.5.31 does not. Until then a small phone component (`'use client'`) around the page content avoids it, 0 of 500 ([register](FINDINGS-REGISTER.md)).
- **"Page not found"** always leads to the feed, also for visitors who are not signed in (UX-51).
- **Empty pages cannot be told from failures (FE-03).** The screens do not look at the result. 6 of their 29 calls to the own server have no protection against a lost connection. The list of jobs even says "No legs available" for the first 50 to 640 ms of every visit, before it has asked (PERF-03). *Solution:* one helper for reading and one for writing, which always answer "ok" or name the reason ([07, chapter 4](07-BACKEND-AUDIT.md)).

### 2.8 Addresses, links and sign-in

Clear addresses, one folder per page. The page guard, a small program in front of all pages, sends visitors to the sign-in page. Session checks need a second layer (SEC-17, details private).

**After signing in (FE-20).** The page guard forgets where the driver wanted to go: a job link opened signed out ends in the feed. A confirmation link opened in another browser than the registration confirms the address, but the page says nothing. The first profile page without a session stays on "Saving...". *Solution:* remember the wanted page (package DR-018 comes first), and show "Your address is confirmed. Please sign in."

**Wrong links (FE-19).** Switch on `typedRoutes`, a [stable function of the installed version](https://nextjs.org/blog/next-15-5). Then a link to a missing page stops the build. It does not look at targets of forms such as `/auth/logout`. For those keep the count `links` of [06-code-checks.js](appendix/06-code-checks.js) in the pipeline.

## 3. Point by point: the list of brief section 15

In brackets: the chapter or finding with the details.

- **Good:** framework and version, updates due (9). Loading behaviour (2.7). Fonts: one family from your own server, the text does not jump. Responsive behaviour (does a page fit every screen?): 28 of 29 checked pages fit five sizes (11.1).
- **Good, one leak:** bundle size, the code a phone must load: 102 to 178 kB per page, 102 of them shared, map page 380. The leak is PERF-04.
- **Enough for this size:** component architecture, pages with their own small parts, the largest screens too long (FE-11). State management (2.5). Rendering strategy, except the list of jobs (2.3).
- **Middle:** code quality: readable, useful comments, no automatic check. Type safety (7). Routing: five missing targets (5). Caching (keeping what was loaded): files yes, data nowhere ([11](11-PERFORMANCE.md)). Maintainability: small and clear, but no test opens a page (QA-01).
- **Weak:** reusable components: no shared button, field or card frame (UX-46). Forms (2.6). API integration and data fetching (2.4). Error boundaries, the failure pages (2.7). Code duplication (6). Images: 19 plain image tags without sizes, avatars from another company (SEC-27). Accessibility (8).
- **Missing:** internationalization, more than one language (12).
- **Easy to remove:** dead code and unused dependencies (5).
- **Technical debt:** 128 to 229 hours, manageable without a rewrite (14).

## 4. Problems file by file

116 places with file, line, problem and finding are in [list 2](appendix/06-FILE-LIST.md). Five files hold most of the faults that stop a driver: list of jobs (`src/app/app/rides/page.tsx`), job page (`src/app/app/ride/[id]/page.tsx`), posting (`src/app/app/post/page.tsx`), chat (`src/app/app/messages/[id]/ChatThread.tsx`) and registration (`src/app/auth/register/page.tsx`). Other paths in this document are shortened where the file is clear.

Three findings that no other chapter explains:

- **Chat (FE-17).** Of 60 messages it shows numbers 1 to 50, the newest ten are missing. Own messages appear twice when live updates work. Accepting a price offer is three separate steps, and the screen does not look at their results. When the second one failed, the chat said "Price updated", but the price stayed at 55 euros.
- **Order of the conversations (FE-24).** They are sorted by the day on which they began, so a new message can stay far down. Opening an alert does not mark it as read.
- **Administration (FE-22).** The hotel name "Synthetic Beach Hotel" gives the web address "s". The bars of the statistics page are 0 px high. A new member of a hotel appears only after a reload.

## 5. Dead code, unused packages, stray files

A script followed every import from all 86 starting points (pages, server addresses, special files) through 161 files (FE-10). Nothing reaches these six files with 901 lines:

- `src/components/ui/RideCard.tsx` (71 lines) belongs to the old ride-sharing idea: delete.
- `src/lib/config/beta.ts` (42): delete, or use it for the switches of UX-48. Not both.
- `src/lib/i18n.ts` (186): take over some words, then delete (12.8).
- `src/lib/services/leg-lifecycle.ts` (184): delete when the job page uses the database functions (BE-01).
- `src/lib/services/counter-offer.ts` (152): delete with FE-17.
- `src/lib/services/unit-econ/model.ts` (266) is a calculation for the business plan, used by a script and tests only: move it out of `src/`.

Also to clean:

- **Names:** 52 exported names are used nowhere, 29 of them in these six files ([list 3](appendix/06-FILE-LIST.md)).
- **Packages:** remove `@stripe/stripe-js`, it is never imported. `maplibre-gl` serves one page that does not work (BE-26), `stripe` three addresses that cannot work without keys (BE-20).
- **Files that do not belong in the repository (FE-23):** a picture file that does not belong to the product, an old lock file, helper settings of one computer, a temporary file. Names in the [register](FINDINGS-REGISTER.md).
- **Pages without a link (FE-19):** `/auth/register`, `/app/fleet`, `/app/corporate`.
- **Links without a page (FE-19):** `/auth/logout` (Sign Out, `profile/page.tsx:184`, `app/settings/page.tsx:257`), `/api/settings/vehicle` and `/api/settings/preferences` (`settings/client.tsx:52, 80`), `/app` (`heatmap/page.tsx:183`), `/app/rides/<id>` (`whatsapp/replies.ts:163`).

## 6. Logic that exists more than once

Six subjects do the most damage. Their files and lines, and five smaller cases: [list 9](appendix/06-FILE-LIST.md).

- **Rules of a job** (take, confirm, reject, cancel): the job page uses its own copy and does not look whether the job is still free (BE-01).
- **Price offers:** the careful version is not the one in use (FE-17).
- **Districts** stand in 13 files. The filter in the directory of drivers finds nobody, and one list names Kyrenia (BE-32).
- **Licence and vehicle form:** three ways to register, and the vehicle is stored in three places (UX-17).
- **Prices of the plans:** another price for each way of paying (BE-18).
- **Look:** 36 versions of the blue button in 58 places (UX-46), the same page header written 25 times. Contrast and size must be corrected in dozens of places.

*Recommendation (FE-11):* one file per subject, made together with the pages that are touched anyway, not as a project of its own.

## 7. Types: where the safety net has holes

"Types" describe what a value may look like. TypeScript compares them before the software runs. Its strict setting is on, but three holes remain:

1. **The database is unknown.** `src/types/database.ts` is written by hand, describes the old marketplace and is connected to nothing. A test with a description made from the production structure found **59 mismatches in 24 files** (BE-21). 34 are names that do not exist (16 on the job page, 14 on the airport page). 16 are empty values that nobody handles. 9 are free texts where only certain values are allowed.
2. **The check is switched off** 32 times with `any`, nearly always where a database answer enters the screen.
3. **Assertions instead of checks.** 137 times the code tells the tool "believe me" (`as ...`), four times twice in a row.

*Recommendation:* 1. Make the description again after every change of the database. 2. Give it to the three database clients. 3. Work through the 59 places, job page first ([list 4](appendix/06-FILE-LIST.md)). 4. Forbid `any` in new code. 5. Check answers from outside (payment, WhatsApp, flights) when they arrive, for example with the small package `zod`.

## 8. Accessibility in the code

Can people with weak eyes, a screen reader, voice control or only one free hand use the app? The brief wants more than 95 points in the test program Lighthouse. Measured: 80 to 93 (PERF-07).

A script counted what has no name for a screen reader ([list 5](appendix/06-FILE-LIST.md) has all lines):

- **Fields without a tied label: 96 of 125,** most in registration (14), posting (14) and licence (10). A visible text near the field is not enough.
- **Buttons: 12 of 99,** among them "Send" in the chat and all switches of the alert settings. 7 more show their name only to a mouse.
- **Links: 22 of 106,** the back arrow of nearly every page.
- **Also missing:** a marked main area on the driver pages, spoken messages for "saved" or "failed" (`role="alert"`, `aria-live`), the state of switches, the language of Greek parts. The phone setting "less movement" is ignored (UX-35).
- **Good:** every picture has an alternative text, only real buttons and links can be tapped, the bottom bar has names, zooming is allowed.

*Recommendation (FE-21):* shared field, icon button and switch with a compulsory name, and one page header with a named back button. They remove more than half of the list. An automatic check keeps it that way.

## 9. Packages: safe update or migration

"Patch" means a small correction without new functions, "migration" a new main version that can break existing code. The advice rests on the official release notes, some of them read only through a search service (**Reported**, see the [sources](appendix/06-SOURCES.md)). Every package with its newest version and all reasons: [list 10](appendix/06-FILE-LIST.md).

| When | Package | Reason, and what to test |
|---|---|---|
| **Now** (OPS-13) | next 15.5.15 to **15.5.31**, maplibre-gl 5.24.0 to **5.24.2** | Patch. Weaknesses rated critical. The map package can also leave together with the map page |
| **Now** | react and react-dom to 19.3.1, @supabase/supabase-js to 2.121.0, @supabase/ssr to 0.10.3, postcss to 8.5.35, autoprefixer, tsx, ten packages that come with others | The new supabase-js [changed login renewal and sign-out](https://github.com/supabase/supabase-js/blob/master/CHANGELOG.md). Test sign-in, confirmation link, renewal after one hour, two tabs, sign-out |
| **With FE-06** | @supabase/ssr to 0.12.7 | The three cookie functions used here are [marked as outdated](https://github.com/supabase/ssr/blob/main/CHANGELOG.md), the package itself warns of "random logouts" |
| **By 31 January 2027** (FE-09) | next to 16.2 or newer | Migration. Needs Node 20.9, Safari 16.4 and Chrome 111 or later. `middleware` gets the new name `proxy` (the old one still works), `next lint` is gone |
| **Only with payments** | stripe 14.25.0 | From version 18 [the end of the paid period moved](https://docs.stripe.com/changelog/basil/2025-03-31/deprecate-subscription-current-period-start-and-end). `api/subscription/webhook/route.ts:45, 73` would read nothing |
| **Stay** | tailwindcss 3.4.19, typescript 5.9.3, date-fns 3.6.0, lucide-react 0.470.0 | The new main versions bring drivers nothing. TypeScript 7 refuses the setting `target: es5` used here |

**Order.** 1. All steps marked "Now" in one change. Then test sign-in, list, posting, job page, chat and administration by hand. 2. FE-06. 3. Version 16 as a change of its own, 16.2 or newer ([release notes](https://github.com/vercel/next.js/releases/tag/v16.2.0)). This step was not tried in the audit. 4. Then a weekly automatic proposal, installed only when the tests are green.

**Never merge a proposal for version 16 on GitHub with a click.** It would be online a minute later. The one of August (number 30) was closed on 25 December without a merge.

**Why the old main version cannot stay.** A collaborator of the Next.js project answered on 28 October 2026: ["We'll continue publishing security releases for Next.js 15 through Jan. 31, 2027."](https://github.com/vercel/next.js/discussions/100786) [Version 15.5.31 of 15 December 2026](https://github.com/vercel/next.js/releases/tag/v15.5.31) alone corrects eight weaknesses, five of them rated high. The official support page could not be opened from here, so the developer confirms the date there on the first day.

## 10. What NOT to change

- **Next.js, React, TypeScript, Supabase:** suitable and current, one language for screen and server. Only the installed version brings one small fault (FE-25).
- **Folders and addresses of the pages:** easy to find, and existing links stay valid.
- **Server pages** for feed, messages, profile and job: content after about 1.5 seconds on slow 4G.
- **Tailwind 3 with its two colour families** in `tailwind.config.js`: 1,681 uses go through these names. So better greys (UX-29) and the colours of 05 are entered in one place. Only 342 colours of states are typed by hand and must be replaced.
- **No library for state or forms, no ready-made component kit:** own shared parts (UX-46) are smaller and fit the thumb.
- **Fonts from your own server,** Latin and Greek loaded first. Load the typeface of 05 in the same way.
- **Official fare calculated on the server** (`api/empty-legs/route.ts`): right place. The values must come from the official tariff, and the result is information, not a limit (LEG-02).
- **Five places in the bottom bar,** strict type check, 170 small tests, answers in two languages (`whatsapp/replies.ts`), small numbers that stay hidden (heatmap service).

**Not advisable now:** one repository for several apps, another database client or question language (GraphQL).

## 11. Phone and installation

The pages are light and fit nearly every phone. What makes an installation useful is missing, but all of it can be added to the present code. Statements about iPhones, Samsung and the stores come from the makers' documentation, mostly read through a search service (**Reported**), and from the code.

### 11.1 Screen sizes

29 pages were opened at 360 x 740, 390 x 844, 412 x 915, 844 x 390 (landscape) and 768 x 1024 (tablet). 28 fit everywhere.

- **The list of jobs does not fit (UX-32).** It is 136, 106 and 84 px too wide on the three phones, because the filters cannot shrink (`app/rides/page.tsx:149-205`). The bottom bar then lies below the visible screen, and a tap at its usual place opens a listing.
- **In the chat** the input box lies behind the bottom bar (`messages/[id]/page.tsx:117`, UX-15).

### 11.2 The points of the brief one by one

Responsive layouts: 11.1. Network interruptions and offline: 11.3. Installation: 11.4. Push notifications: 11.5.

| Point | State today | What to do |
|---|---|---|
| Android, Chrome | All pages open in the engine of Chrome 159. Needs Chrome 64 or newer, after the framework update 111 | Test on a cheap, three-year-old phone |
| iPhone, Safari | Safari's engine was not available. Needs Safari 12 or newer, after the framework update 16.4. The height `h-screen` counts the area behind the browser bar (chat, map) | Real iPhone before the first driver uses the app. Unit `dvh` (FE-16) |
| Login in Safari | Safari removes cookies written by page code [after seven days](https://webkit.org/tracking-prevention/). The login cookie is written that way | **Assumption:** who returns after a week may have to sign in again. Test it. The installed app is less affected |
| Samsung | Same engine as Chrome (**Assumption:** same behaviour). It may [delay alerts of apps put to sleep](https://documentation.onesignal.com/docs/notifications-show-successful-but-are-not-being-shown) | One Samsung in the test group, a help page "Let Dromos wake your phone" |
| Mobile keyboard | Right keyboard for phone and e-mail, no other hints. 53 of 110 fields have text under 16 px: the iPhone enlarges the page when one is tapped | 16 px, hints per field, main button above the keyboard (FE-12, FE-16) |
| Touch | 87 of 258 targets are under 44 px (UX-30). Only two files show that a button was pressed. Reaction time: [11, chapter 5.2](11-PERFORMANCE.md) | 48 px and a visible press in the shared button (UX-46) |
| Safe areas | The bar reserves space for the lower edge of an iPhone, but the page never switches the function on | `viewport-fit=cover` (FE-16) |
| Orientation | Landscape fits, header and bar take 118 of 390 px. The installed app is fixed upright, without effect on iPhones | Do not block landscape for a phone in a holder |
| Mobile navigation | Five places of 56 x 48 px: good. The arrows lead to a fixed page, not back | An installed iPhone app has no browser arrow, so every page needs its own way back (05, chapter 6) |
| Battery | No position, no timers. List of jobs, feed, chat and airport keep one line open, with a sign of life every 25 seconds. Use could not be measured | Close the line in the background, load once when the app returns |
| GPS accuracy, background restrictions | The code never asks for a position. A web page gets one [only while it is visible](https://www.w3.org/TR/geolocation/). On iPhones nothing works in the background except a visible alert | No position in the background, no speed detection. The active trip uses taps, not tracking (05, chapter 7.2). If Dromos ever asks for a position: only after a tap, with "at the airport" as a choice for car parks |

### 11.3 Weak signal and no signal

Tested with a cut line and a refusing server. Slow lines: [11, chapter 6](11-PERFORMANCE.md).

| Situation | What the driver sees today | What must happen |
|---|---|---|
| Opens a page or taps "Chat" without a signal | Failure page of the browser. The app is gone | The app opens, shows the last list and "No signal, list from 14:05" |
| List of jobs without a signal | "Loading available legs...", later "No legs available". Still the same 2.5 seconds after the signal is back | The old list stays, loads by itself when the signal returns |
| Publishes without a signal | "Publishing..." for ever, also with a new signal. After a reload the form is empty | "Not sent yet. Your text is saved", sends itself or offers a button |
| Chat message without a signal | Looks sent, never arrives, gone after a reload | Clock symbol until the server confirms, then a tick |
| Takes a job without a signal (repaired copy) | "Something went wrong. Failed to fetch", until "Retry" is tapped. Nothing was stored, the job is still free | "You need a signal to take a job", the page stays |
| Server refuses | The list says "No legs available". Posting shows "insert_failed", 172 px above the visible area | A plain sentence at the button, "Try again" |

**With the prepared repair** the list of jobs, taking a job and the chat show a plain sentence instead. Opening a page and posting without a signal stay as they are.

**Rule for the developer: three kinds of actions.** *Reading* always shows the last known state with its time. *Own texts* (listing, message, profile) are kept in the phone and sent once, with a number that prevents doubles (BE-15). *Agreements* (take, confirm, cancel, price) need the server at that moment and never wait in a queue. Two drivers must never both believe that they have the job.

### 11.4 The installation today, and what is missing

| Part | Today | Needed |
|---|---|---|
| Address | `dromos-ten.vercel.app`, an address of the hosting company | Own domain **first** (OPS-12). An installed app and its permission for alerts belong to one address. After a change every driver would have to install again |
| File `public/manifest.json` | Name, start page, colours, full screen, upright | Add `id`, `lang`, `scope`, pictures, two shortcuts ("I'm going back empty", "Jobs") |
| Icons 180, 192, 512 px, browser icon | Named, but the files do not exist, also not live. Chrome reports "no acceptable icon" | The files, plus one with a safe edge for round Android icons. Design: 05, chapter 5.4 (UX-44) |
| Page "Put Dromos on your phone" | None | Android: own button when the browser offers it. iPhone: two pictures, "Share" and "Add to Home Screen". iPhones never ask by themselves |

FE-05 has three steps. This table takes 2 to 4 hours after the icon exists, the service worker 8 to 14, the screen part of the alerts 10 to 16.

**The service worker** (none today) is a small program that the browser keeps next to the website. It should do four things and no more. It keeps the code files, a page "No signal", and the last list and own agreed trips with their time. And it receives alerts. Personal details of passengers are stored only for own agreed trips that are not finished, and deleted on sign-out.

*Risk:* a badly built one keeps old code on the phones for days. So a new version starts at the next opening, the server can switch it off, and a test covers the change. None was written in this audit.

**Trap on iPhones.** The installed app and Safari are two separate browsers, and links in e-mails open in Safari (**Assumption**, needs a real phone). *Recommendation:* confirm with a code that is typed into the app, not with a link.

### 11.5 Alerts on the locked phone (push)

Nothing exists today, and the alert page offers switches that nothing reads (UX-38). The way:

1. The driver installs Dromos. On iPhones this is a condition: [iOS 16.4 or later, started from the Home Screen](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).
2. After the first useful moment, for example the first saved way home, the app asks: "Tell you when a job fits?" Only "Yes" opens the question of the phone, because a refusal there is hard to undo.
3. The phone gives an address for messages. It is stored per device with language and last use, and deleted on sign-out or when the push service reports it as gone.
4. The server sends the message in the language of the driver, signed with a pair of keys that belongs to Dromos ([12](12-INFRASTRUCTURE.md)).

**Rules.** One message per event, quiet hours, no job alert during a trip (05, chapter 9.2), a button "Send me a test alert". On iPhones every message must be shown, [silent ones cost the permission](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers).

**An alert is never a guarantee.** A [public fault report](https://bugs.webkit.org/show_bug.cgi?id=319865) of July 2026 describes accepted but never shown messages on an iPhone (one report, unconfirmed). Agreed jobs need a second way, SMS or a call ([07, chapter 11.4](07-BACKEND-AUDIT.md)).

**Hours.** The 28 to 46 hours of 11.6 are FE-05 (20 to 34) plus queue and sender on the server (8 to 12). The plan in 17 counts 64 to 104. It adds SMS, settings, the texts of the alerts and tests on real phones (BE-13, UX-39).

### 11.6 Six ways to build it, compared

For about 20 driver screens. Administration and hotel pages stay a website in all cases. Hours are estimates for one experienced developer, no offers. Euros = hours x 45 to 85 (**Calculation**). Where hours and rates come from: [list 12](appendix/06-FILE-LIST.md).

| | 1. Responsive website | 2. Installable web app (PWA): the same with icon, offline copy, alerts | 2b. The same in Google Play, in a small official wrapper | 3. The same screens in a shell for both stores (Capacitor) | 4. React Native, 5. Flutter: new screens, one code for both systems | 6. Two native apps: everything twice |
|---|---|---|---|---|---|---|
| **Development cost** | 0 to 4 h, under 350 euros | 28 to 46 h, 1,300 to 3,900 euros | 6 to 12 h more, 300 to 1,000 euros | 70 to 130 h more, 3,200 to 11,000 euros | React Native 330 to 550 h, 15,000 to 47,000 euros. Flutter 380 to 650 h, 17,000 to 55,000 euros | 650 to 1,100 h, 29,000 to 94,000 euros |
| **Maintenance cost a year** | small | 10 to 20 h, 450 to 1,700 euros | small, plus Google's rules | 40 to 80 h, 1,800 to 6,800 euros | 100 to 180 h, 4,500 to 15,300 euros, a second code next to the website | 200 to 350 h, 9,000 to 30,000 euros |
| **Time to market** | days | 2 to 3 weeks | under a week, plus Google's check | 5 to 8 weeks with the first check | 3 to 5 months, Flutter 3 to 6 | 6 months and more |
| **Push notifications** | Android yes, iPhone no | Both, iPhone only when installed | as 2 | Both, most reliable | Both | Both |
| **Background location** | no | no | no | with parts of other makers. Google then [wants a declaration and a video](https://support.google.com/googleplay/android-developer/answer/9799150) | yes, same rule | yes, best control |
| **Performance** | First text 0.6 to 1.5 s, second visit 0.7 s | Same, opens without a signal | as 2 | Starts from the phone. Lists need the same time for data | Best feeling in long lists and maps | Best possible |
| **App Store requirements and fees** | none | none | [25 dollars once](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en). New personal accounts: [12 people test for 14 days](https://support.google.com/googleplay/android-developer/answer/14151465) first | Google as before. [Apple 99 dollars a year](https://developer.apple.com/support/enrollment/). Apple [refuses mere copies of websites (4.2) and wants account deletion in the app (5.1.1)](https://developer.apple.com/app-store/review/guidelines/) | as 3, less danger with rule 4.2 | as 3 |
| **Commercial suitability** | To show it, not to work with it | A first group that you help in person. "Search in the store" does not work | Android drivers who come by themselves | Growth without personal help, or partners who ask for a store entry | A team and proven demand | Not this size of market |

- **Apple may refuse way 3.** Developers report that alerts alone were not always enough (forum posts, not official).
- **Apple's share.** For passes sold inside an iPhone app Apple asks a share. When the driver pays outside Apple's own system, its terms for the EU since 1 October 2026 [name 20 percent, in some cases 10](https://developer.apple.com/support/apps-in-the-eu/). For apps outside the App Store it is 5 percent (**Reported**). The web app avoids both.

### 11.7 Recommendation for now: the installable web app

1. The first group is small and known, and each driver gets help with the installation. A store brings nothing there.
2. No function of the first version needs the position in the background.
3. The defects that stop drivers today lie in rules, database and texts. **A new app would inherit every one of them.**
4. A correction reaches all phones in minutes, without a check by Apple or Google.
5. Every hour stays useful: the store app uses the same screens, server functions and texts.
6. At 9.99 euros the passes do not pay back the development on any path ([18](18-FINANCIAL-PROJECTIONS.md)). So take the cheapest way that does the job.

**No rebuild is justified today,** neither technically nor commercially. No limit of the present technology was reached in any test.

*To keep the way to the stores open, at no extra cost:* put every question to the database into one named function, for example `getOpenJobs`. The server page uses it today, a server address later. Put every change into a server function and the texts into language files.

### 11.8 Recommendation for growth, and the figures that trigger it

First Google Play with the [small official wrapper](https://developer.chrome.com/docs/android/trusted-web-activity) (Trusted Web Activity), then the iPhone with Capacitor. Count four weeks before each decision:

- **More than 20 percent of approved drivers have not installed the app or have no alerts,** after personal help: store apps (3).
- **Fewer than 95 percent of test alerts are confirmed within 60 seconds** on installed phones: first SMS for agreed jobs, then store apps (3).
- **About 250 active drivers a month,** growth without personal help begins: Google Play (2b), then store apps (3).
- **A paying partner demands a store entry or a live position,** or drivers need the position with the screen off: store apps (3). A position first needs the check of [10](10-COMPLIANCE.md).
- **Store apps run, more than 1,000 active drivers, three developers, and measured slowness that cannot be repaired:** compare React Native again. Not before.

**How soon?** Our expected path has 233 active drivers at the end of 2029, the optimistic one passes 250 during 2028 (18, chapter 5.1). All of Cyprus has [1,893 taxi licences](https://www.stockwatch.com.cy/storage/library/68e8c45de891d.pdf) (**Reported**), and 1,000 active drivers would be more than half of them. The ways 4 to 6 will probably never pay off here (**Assumption**).

*Before a store app:* deletion of the account inside the app (LEG-13), a privacy page (LEG-06), accounts of the company at Apple and Google. Whoever offers sign-in with Google must also offer a second service that hides the e-mail address (Apple rule 4.8). Or leave Google out of the iPhone app.

## 12. Languages: Greek, English and Russian without a rewrite

Every text stands in the middle of the code. Three languages are possible without touching the logic of the pages. This was tried: in a separate copy all 43 pages were moved into a language folder and ran in three languages. First hide what the first drivers do not need (UX-48). Then agree on the words (UX-42, [05, chapter 10](05-UI-UX-AUDIT.md)). Then move the texts screen by screen.

### 12.1 How many texts there are

- **1,245 texts in 96 files,** 965 of them different, 4,167 words: 1,192 English, 52 Greek, one mixed, none Russian (counted by script, about 5 percent are not real texts). More sentences are written inside the database (`005_messaging_notifications.sql:168, 188-231`).
- **First package:** 550 texts in 33 files, 438 different ones with about 1,520 words. The pages of UX-48 are left out, administration and hotels stay in English for now. All folders and the largest files: [list 8](appendix/06-FILE-LIST.md).

### 12.2 The points of the brief one by one

Missing translations: 12.1 and 12.10. Switching and saving the language: 12.4. Notifications, e-mails, error messages, legal documents: 12.5. Dates: 12.6. Address names: 12.7. Further languages: 12.9. Local terminology: 05, chapter 10.4.

- **Translation quality:** the Greek texts are partly translated word by word. *Solution:* the word list of 05, and two drivers read every text.
- **Mixed-language screens:** Greek titles or words on five English pages: landing page, prices, trusted colleagues, handing over a job, plans. This goes away when texts come from one file per language.
- **Greek typography:** the typeface has all Greek letters. Labels in capitals (16 places) keep their accents, because the page says it is English. With the right `lang` on the page the browser removes them by itself (tested).
- **Russian letters exist.** The browser loaded one more file of 18.5 kB by itself and drew 36 of 36 letters. Do not add `cyrillic` in `src/app/layout.tsx:5`, then every driver would load it.
- **Registration forms:** English, language always stored as English (`register/page.tsx:231`). *Solution:* language is the first question (05, chapter 7.8).

### 12.3 The structure

**Recommendation: the package `next-intl` with one text file per language.** It works in server and phone pages, knows the plural rules of Russian and needs [no language in the address](https://next-intl.dev/docs/getting-started/app-router/without-i18n-routing). Version 4.17.5 [supports Next.js 15 and 16 and React 19](https://github.com/amannn/next-intl/blob/main/packages/next-intl/package.json). It was not tested, because no package could be installed. The structure was tested with a stand-in of 20 lines.

In the page stands only the name of a text, for example `t('count', { count })`. The sentence stands in the three files. All pages move into the folder `src/app/[locale]/` and stay unchanged inside, `src/middleware.ts` chooses the language.

**Addresses.** Landing page, prices and legal pages get `/el`, `/en`, `/ru`: search engines need one address per language ([14](14-GROWTH-STRATEGY.md)). The app keeps its addresses, for example `/app/rides`. When a driver sends a link to a colleague, the colleague sees it in their own language.

**The trial** changed only five files and added one small one. Switching needed no new sign-in, the bottom bar fits at 360 px in all three languages, and the code shared by all pages did not grow. Folders, an example, details of the trial and three traps for the developer: [list 11](appendix/06-FILE-LIST.md).

### 12.4 Whose language, and where it is stored (FE-15)

Today: three locked buttons (`app/settings/page.tsx:202-233`) and three fields with three lists of values. Target, after the database files are in order (OPS-02):

1. **First visit:** language of the phone, if it is Russian or English. Otherwise Greek. A visible switch "ΕΛ EN RU" stands on the first screen, never flags.
2. **Before sign-in:** a cookie. It serves a wish of the user, so it probably needs no consent banner (**Assumption**, [10](10-COMPLIANCE.md) decides).
3. **After sign-in:** the field `profiles.locale` is the only truth. It exists (`001_initial_schema.sql:31`), only `ru` is missing. At sign-in the profile sets the cookie, so a second phone is right at once.
4. Copy the present values once, then remove `driver_verification.language_preference` (el, en, tr). The WhatsApp field `last_locale` goes too, or stays as a copy that also allows `ru`.
5. **Everything that leaves the server uses this field:** alerts, SMS, e-mail, WhatsApp.

### 12.5 Texts that are not on a screen

- **Notifications, first message in a chat, price messages** (`ChatThread.tsx:206, 236`) are stored as finished English sentences. *Solution:* store kind and values (from, to, time, price), for alerts in the existing column `data`. The sentence is made when it is shown or sent, in the language of the reader. Old entries stay.
- **Error messages:** 77 in the screens, 45 from the server, as a code, an English sentence or raw database text. *Solution:* the server sends a code, never a sentence ([07, chapter 6.6](07-BACKEND-AUDIT.md)). One text per code in three languages, and one general sentence for unknown codes.
- **Names of choices** (vehicle, luggage, job type) stand in English in `src/lib/constants.ts` and in screens. *Solution:* store the short value as today, take the name from the language file.
- **E-mail templates** belong to the sign-in service and are not visible (**Needs access**). The app sends no mail of its own. *Solution:* own sender (OPS-11), three texts per mail. The account stores the language at registration, so that the template can choose (**Assumption**).
- **WhatsApp answers:** 20 kinds in Greek and English, good pattern. They move into the same files, with Russian, when the bot is switched on.
- **Legal documents:** none (LEG-06). *Solution:* one file per language and version. Accepted version, language and date are stored. Which language binds: **Needs legal advice**.
- **Page titles, share texts:** English, fixed in `src/app/layout.tsx:8-30`. Per language, with 14.

### 12.6 Dates, times and amounts (FE-13)

36 places write dates by hand, in English or in the format of the device, and 56 places write amounts by hand ([list 6](appendix/06-FILE-LIST.md)). No screen names the time zone of Cyprus. A job at 09:00 in summer shows as 06:00 on its own page. In the hotel form 19:30 typed on a device set to New York gave 86.15 instead of 66.27 euros.

**Solution:** one small file, no new package: [06-format.ts](appendix/06-format.ts). It gave equal results on devices set to Cyprus, London and New York. Midnight is 00:00, and both nights of the clock change in 2027 are right. The same moment reads "Πέμ 3 Ιουν, 09:00", "Thu 3 June, 09:00" and "чт, 3 июня, 09:00".

**Typed times** go to the server as text ("2027-06-03", "09:00"). There they become a moment in Cyprus time, with the tested function [16-cyprus-time.ts](appendix/16-cyprus-time.ts) (DB-14).

### 12.7 Names of places

A place is not a text but an entry with a number, a point on the map and three names (BE-16). The present list has Latin names only (`src/lib/constants/locations.ts`). *Solution:* one table with Greek, English and Russian name, nicknames and both spellings (Limassol, Lemesos). The listing stores the number. Names of streets and hotels stay as typed. A driver checks the Russian names of the towns.

### 12.8 What to do with `src/lib/i18n.ts`

The file holds 93 entries in Greek and English and is used nowhere. Only 41 of them appear on today's screens. **Do not switch it on.** It uses words that drivers do not use ("σκέλος"), and promises "Τα δεδομένα σου μένουν εδώ" (your data stays here), which is not true. It has no plurals and no Russian. Copy only general words such as sign in, password, back and search, after a check.

### 12.9 More languages later

- **Turkish:** the written taxi exam is held [in Greek and Turkish](https://www.tjirkallis.com/news/uploads/Exam-Taxi-27-06-26-20260523181603.pdf) (**Reported**). The licence form offers it, but no text exists. Not now, remove the choice.
- **Georgian:** [91 of the permits issued in 2025](https://dailytaxinews.gr/archives/15267) went to people from Georgia, 28 to people from Russia (medium confidence). Ask the first drivers which language they prefer. Perhaps Greek or Russian is enough (**Assumption**).
- A further language costs one text file, its review and one entry in the list. *Trigger:* 20 drivers or one paying partner ask for it.

### 12.10 So that it stays clean

1. **Every text in every language:** a script compares the three files. A missing entry stops the pipeline.
2. **No new texts in the code:** the count `texts` of [06-code-checks.js](appendix/06-code-checks.js), limited to the finished folders, stops the pipeline.
3. **No wrong name of a text:** `next-intl` can report it while the developer writes.
4. **Pictures** of every screen in three languages at 360 px show a word that is too long ([16](16-TESTING-PLAN.md)).
5. **For the readers:** the three files as one table with place, Greek, English and Russian. Two drivers check it, a script brings it back.

### 12.11 Order and effort

36 to 61 hours, in this order:

1. Language folder, page guard, page language, switch: 6 to 10 (FE-14).
2. One stored field: 2 to 4 (FE-15).
3. `format.ts`, the 36 places and the amounts: 4 to 7 (FE-13).
4. First package, 438 different texts, two to three minutes each: 15 to 22 (FE-14).
5. Alerts, first chat message, server codes: 5 to 10 (FE-14).
6. Checks of 12.10, one look at every screen in three languages: 4 to 8 (FE-14).

Step 1 comes before the new home, posting and job pages of 05. Then their texts stand in the right place from the first day.

Translation is extra: about 1,500 words per language, one to two days for a translator (**Assumption**), plus an evening with two drivers per language. Greek and English come first, Russian when a native speaker has read the texts. Administration and hotels (283 texts) can wait if the office reads English.

## 13. Order of work

Dates, hours and gates stand only in [17](17-DEVELOPMENT-ROADMAP.md). **If you have to pay a developer,** order before gate 3 only the first line and the safe packages. The rest waits, and the prepared repair may fall away, because the new model replaces it. With one developer the app then opens for all members about the end of July instead of mid June ([plan, chapter 6](IMPLEMENTATION-PLAN.md)). The framework update (6 to 14 hours) is then the first work after gate 3, before any driver gets access. If a serious security message comes earlier, do it at once (FE-09).

- **First week:** after the honest page and the backup, by 18 January at the latest, hide pages and buttons without a function and repair missing addresses (UX-48, UX-12, FE-19, BE-06, BE-26). Move the server work to Ireland (PERF-01). Remove the hidden map download (PERF-04).
- **Until 17 January:** safe packages (OPS-13), login cookies (FE-06, with SEC-17 built as in 11, chapter 7.5), own domain (OPS-12), stray files (FE-23).
- **Until mid February:** the prepared repair (BE-01, BE-02, UX-03, UX-15, UX-16). List of jobs that fits (UX-32). Failure pages that repair themselves (FE-07). Next main version of the framework (FE-09, FE-25).
- **February:** shared link, and the wanted page after sign-in (FE-20).
- **March, only after a yes at gate 3:** type file (BE-21), shared parts (UX-46), Greek and English (FE-15, first part of FE-14), two lists from the server (PERF-03, PERF-05), clear failures (FE-03).
- **April to June:** before the app opens the installable app (FE-05, FE-16), alerts (BE-13) and bad signal (FE-04). Then chat (FE-17, FE-24), Cyprus time everywhere (FE-13), Russian and the remaining texts (FE-14).
- **July to December:** accessibility, what the shared parts leave open (FE-21), one place per rule and form (FE-11, FE-12), faster pages (PERF-02, PERF-06), old code (FE-10).
- **Later:** hotel portal (FE-22).

**Do not begin with beautiful screens.** Every new screen built before BE-21 and FE-03 brings new silent failures.

**The prepared repair** ([IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md)) is a complete set: one main and two smaller database files and 29 app files. It is made for 5 to 10 drivers whom you know. If you order it, start from it instead of writing these parts again. It solves BE-01 and UX-16 and parts of FE-03, FE-04, FE-12, FE-13, FE-16, FE-17, BE-21 and BE-32. You will still notice three things:

- Price offers are switched off.
- The district filter in the directory of drivers finds nobody.
- A long chat shows the oldest 50 messages.

What is left of each finding: [list 13](appendix/06-FILE-LIST.md).

## 14. Findings

Proof, solution and acceptance test: [register](FINDINGS-REGISTER.md). In brackets: the old numbers.

| ID | Priority | Finding | Hours | Chapter |
|---|---|---|---|---|
| FE-03 (BE-22, UX-13) | P1 | Failures are swallowed: 23 of 39 writes and 72 of 73 reads on the screens never look at the result | 10 to 16 | 2.7 |
| FE-04 (UX-37, QA-08) | P1 | Without a signal the app breaks instead of waiting, and texts already written are lost | 8 to 14 | 11.3 |
| FE-05 | P1 | The app can be saved as a bookmark, but it is not an installable app: no icon, no offline copy, no push | 20 to 34 | 11.4 |
| FE-07 | P1 | When one code file is lost on the way, the page is replaced or stays visible but dead, and "Try Again" cannot repair it | 1 to 3 | 2.7 |
| FE-09 (OPS-22) | P1 | The installed main version of the framework receives security updates only until 31 January 2027 | 6 to 14 | 9 |
| FE-13 (UX-43) | P1 | Dates, times and amounts are written by hand in 36 places, in English, without the Cyprus time zone | 4 to 7 | 12.6 |
| FE-14 (UX-40) | P1 | No language layer: 1,245 texts are written directly into 96 files | 30 to 50 | 12 |
| FE-17 (BE-27, DB-20) | P1 | The chat shows the oldest messages, shows own messages twice, and says "accepted" when the price was not changed | 8 to 14 | 4 |
| FE-19 (UX-49) | P1 | Five addresses used in the code do not exist, and three finished pages have no link | 2 to 4 | 5 |
| FE-20 | P1 | After signing in the driver never reaches the page they wanted, and a failed confirmation link says nothing | 2 to 4 | 2.8 |
| FE-06 | P2 | The renewal of the login mixes up large login cookies and makes unnecessary calls | 1 to 2 | 9 |
| FE-11 | P2 | The same logic and the same look are written many times, and the largest screens hold everything in one file | 8 to 14 | 6 |
| FE-12 | P2 | 21 forms check their input by hand, and screen and server follow different rules | 12 to 20 | 2.6 |
| FE-15 (UX-41) | P2 | The language of a driver is stored in three places with three different lists of choices | 2 to 4 | 12.4 |
| FE-16 | P2 | Details that iPhones need are missing: safe areas, real screen height, zoom on typing | 2 to 4 | 11.2 |
| FE-21 (UX-34) | P2 | Names and announcements for screen readers and voice control are missing in the code | 6 to 12 | 8 |
| FE-22 | P2 | Faults in the administration screens: broken web address, invisible chart, member list that does not refresh | 2 to 4 | 4 |
| FE-24 | P2 | A new message does not bring its conversation to the top, and opening an alert does not mark it as read | 1 to 3 | 4 |
| FE-10 | P3 | 901 lines in six files, 52 exports and one package are used by nothing | 2 to 4 | 5 |
| FE-23 (SEC-40) | P3 | Files that do not belong into a public code repository | 0.5 to 1 | 5 |
| FE-25 (FIX-02) | P3 | In about one of twenty page views the app draws the page twice, because of a fault in the installed framework version | 0.5 to 1 | 2.7 |

Together 128 to 229 hours. Four old findings of this document are counted in other documents: BE-21 (FE-01), BE-01 (FE-02), OPS-13 (FE-08) and BE-26 (FE-18).

**Connected findings elsewhere:** OPS-10 (with FE-03, FE-07), SEC-17 and SEC-42 (FE-06), BE-41 and DB-02, old number DB-23 (FE-10, FE-11), BE-28 and SEC-13 (FE-17), UX-28, UX-31 and PERF-07 (FE-21), UX-55 (FE-22), OPS-15 (BE-26). Speed: PERF-08 and PERF-09. List of jobs: UX-11.

**Technical debt in one sentence:** about four to seven working weeks for one person. More than half of it are functions that were never finished (languages, installation, handling of failures), not bad code. The low number of a range is valid when automatic tests exist and the words are decided.

## 15. What could not be checked, and what is missing for it

- **iPhone and Samsung** (installation, alerts, on-screen keyboard, battery, use in a car): one of each, and one cheap Android phone.
- **Live updates** of list, chat and alerts: a test project (OPS-04). The local copy has no service for them.
- **Next.js 16, `@supabase/ssr` 0.12, `next-intl`, MapLibre 6:** permission to install packages in a test copy. Only the notes were read, those of Stripe 15 to 22 not completely.
- **Templates of the sign-in e-mails, kind of the login keys:** settings of the database service (**Needs access**).
- **The live site behind the login:** a test account. It was not part of this audit.
- **Greek and Russian examples in this document:** drivers who grew up with the language.

No driver, no lawyer and no human developer has checked this document yet.

## 16. Sources

All links with the note which pages were read directly: [06-SOURCES.md](appendix/06-SOURCES.md).
