# 12 Infrastructure: where the app runs, how changes go online, what it costs

*This document answers four questions. Is the technical base right? What is missing around it? What does it cost every month? What do you do when something breaks?*

*Evidence basis, 24 December 2026: commit 4684151. Settings and structure of the live system were read, nothing was changed. Tests ran in a local copy with invented data.*

## In short

1. **The base is right and stays:** the app at Vercel, database and sign-in at Supabase in Ireland. What is missing is everything around it.
2. **Today, one to two hours, only you:** list 0 of [20](20-LAUNCH-CHECKLIST.md). Two settings can stop everything. If confirmation mails reach only your team, no new driver can finish the registration (OPS-11). If the site uses the old kind of database keys, it stops on the day they are removed (OPS-21).
3. **From today nobody uploads to the main version (`main`) or presses "Merge" without a test.** Every change is online about one minute later, without a check (OPS-01).
4. **Until 10 January, 10.5 to 21 hours:** two paid plans (about 42 euros a month), a copy every night, the server in Dublin. Today the database falls asleep after about seven quiet days, and nobody can sign in (OPS-05). There is no backup (OPS-06). The hosting plan is for private use only (OPS-07), the server stands in the United States (PERF-01).
5. **Until 17 January, 29 to 58 hours:** one starting file, because the repository cannot rebuild the live database (OPS-02). Then a test copy (OPS-04), an own domain (OPS-12), mails that arrive, safe packages (OPS-13).
6. **Then** an alarm (OPS-10), automatic checks and timers (BE-09). Today nobody is told when something breaks, and nothing runs by itself. All work: 87.5 to 172 hours. If you pay a developer, most of it can wait for the phone trial (18.2).
7. **Monthly costs of all tools, without VAT:** 0 euros today as far as we can see. **53 at low use (50 active drivers), 91 at expected use (250), 693 at high use (1,000)** (chapter 14).
8. **With bookkeeping, audit, care of the app and marketing: about 700 to 1,000 euros a month.** On the expected path the passes at 9.99 euros do not pay that before 2030 ([18](18-FINANCIAL-PROJECTIONS.md)).
9. **Four decisions are yours.** Two paid plans. A second person who can enter every account. Who gets the alarm at night. A private repository (GitHub Pro, about 4 euros a month, reported).

## How to read this document

**Labels.** Statements about today are **Verified** (tested or read), proposals are a **Recommendation**. Other labels stand at the sentence. **Reported:** seen in a search result or quoted by others, the page itself was not opened. PRC and MKT are source numbers. **Open** in a link: one weak source, or two that differ. **P0** blocks safe operation, **P1** comes before the commercial launch, P2 and P3 later.

**Files** in the appendix are not part of the product yet. The three workflow files never ran at GitHub.

**Words**

- **Hosting:** the company that shows your pages and runs the program behind them. Here: Vercel. **Region:** the place where the computers stand.
- **Repository:** the folder with the code and its history, at GitHub. **`main`** is its main version. **Pull request:** a proposed change that somebody can look at before it counts.
- **Environment:** one complete set of app, database and settings. Production is the real one, staging a copy with invented data.
- **Migration:** a numbered file that changes the structure of the database.
- **Pipeline:** automatic checks after every change. **Deployment:** putting a version online. **Rollback:** going back to the version before.
- **Timer:** a small program that starts by itself. **Waiting list:** a table with notices that still have to be sent.
- **Numbers in answers:** 200 means it works, 404 not found, 405 wrong kind of call, 500 and 503 a fault.

## 1. What exists today

All 22 points of your brief.

| Point | What exists, and our judgement |
|---|---|
| Production environment | One Vercel project (free Hobby plan), one Supabase project (free plan, PostgreSQL 17.6). 1 account, 3 old listings, no driver. Good for a demonstration, not for a business (OPS-05, OPS-07) |
| Development environment | **None that works.** The database step of the README fails at file 007 of 17. A new developer would connect to the real database (OPS-02) |
| Staging, separation of environments | **None.** Every try-out touches the real data (OPS-04) |
| Preview deployments | Vercel can build a page for each proposed change. But settings are missing, so sign-in and all app pages answer with error 500 (OPS-04) |
| GitHub workflow | 22 pull requests in April 2026, then changes went straight to `main` (chapter 4) |
| Pipeline (CI/CD) | **None.** No `.github` folder, no `test` command (OPS-01) |
| Database migrations | 17 files that stop at 007, 014 and 015. Supabase tries to apply them to production by itself, so far without success (5.1). The most urgent technical point (OPS-02) |
| Deployment reliability | The build works (compiled in 16.7 seconds). Nothing checks the new version (chapter 6) |
| Rollback | **Not enough.** The "one-line rollback" of the runbook is only four switches. The database has no way back (5.4, 6.2) |
| Monitoring, error tracking | **None.** `/api/health` answers 404. 16 places write errors to the console, where nobody looks (OPS-10) |
| Uptime monitoring | No trace in the repository. An outside service could exist in your accounts (**Needs access**) |
| Backup automation, disaster recovery | **None.** No backups on the free plan, no plan, no target times. Our rehearsal in the local copy worked (chapters 9, 10) |
| Domain | A `vercel.app` name, written into the code in four places (OPS-12) |
| SSL (the lock in the browser) | Good. Vercel renews it (11.2) |
| E-mail delivery | The app sends no mail, only the sign-in service does. Whether its mails reach strangers depends on a setting (OPS-11, **Needs access**) |
| Scheduled jobs | **None.** Listings and reservations never end (BE-09) |
| Serverless limits | Server in the United States, database in Ireland (PERF-01). No call to an outside service has a time limit (BE-36) |
| Infrastructure costs | 0 euros for hosting and database. That will not stay (chapter 14) |
| Vendor dependency | Two companies carry everything. Both use open standards (**Observation**). Acceptable with precautions (OPS-19) |

## 2. The system in pictures

### 2.1 Current architecture

Full lines are used today. Dotted lines cannot work, because production has no keys for them.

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

**The browser of a driver talks to the database directly.** This is normal with Supabase. So the access rules inside the database are the real lock, not the pages ([09](09-SECURITY-PRIVACY.md)).

### 2.2 Proposed architecture

The same two companies and the same code, repaired and completed.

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

Not drawn: the browser may still read some tables directly, for example the chat. Payments, WhatsApp bot, AI, flights and map are left out, the first release does not need them ([17](17-DEVELOPMENT-ROADMAP.md)).

**What changes, and why**

- **Accepting, cancelling and finishing become functions inside the database** (BE-01, also QA-06, DB-04). Only there two taps at the same moment can be decided. Local copy: one winner in 50 of 50 races. Each step also writes a line into the history. Today a cancelled job leaves no trace (QA-18).
- **Notices go through a waiting list** (BE-13). A notice cannot get lost, and a fault in a notice cannot stop a job. No message reaches a driver today who has closed the app.

### 2.3 Integration map

An integration is a connection to an outside service. Thick lines are missing and needed.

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

| Service | State, and what happens when it fails | Personal data that leaves | First release |
|---|---|---|---|
| Vercel | Works. Site down: nobody is told | Every request with its IP address | Yes, paid plan |
| Supabase: database, sign-in, files, live updates | Works, sleeps after a quiet week. Failure: errors or empty lists (FE-03, also UX-13). Licence photos are lost without a message, because the folder name in the code does not exist in production (UX-17). Live updates could not be tested | All data | Yes, paid plan. Files after the repair |
| DiceBear (`src/lib/constants.ts:56`) | Draws initials, 15 places in 14 files. [Free only for non-commercial use](https://github.com/dicebear/dicebear/blob/11.x/apps/docs/pages/integrations/http-api/index.md) | **The full name of the driver** | No. Draw them in the app (SEC-27, also UX-45) |
| OpenStreetMap (`src/app/app/heatmap/page.tsx:53`) | Background of the demand map, which itself always fails (BE-26). [May block without notice](https://operations.osmfoundation.org/policies/tiles/) | IP address, part of the map | No (OPS-15) |
| Google Fonts (`src/app/layout.tsx`) | Loaded once during the build, which can stop without it | None | Yes |
| Stripe (`src/app/api/subscription/*`), JCC (`src/lib/services/jcc/config.ts:45`) | No keys. At Stripe a lost payment event stays lost (BE-20, also QA-22). JCC charges another price than the page shows (BE-19) | E-mail address, account or order number, amount | No |
| Twilio (`src/app/api/whatsapp/webhook/route.ts`), OpenAI, Anthropic (`src/lib/services/ai/`) | Switched off, no keys | Phone number, text, voice, perhaps passenger names | No. First DB-14, BE-30, QA-25 |
| AviationStack (`src/lib/services/flight-match/provider.ts:52`) | No key. The page then shows invented times (BE-14, also QA-29) | None | No. Take "Track flight" away now |
| E-mail service (OPS-11), web push (BE-13), SMS gateway | Missing | E-mail address, phone number or technical address of the phone, short text | **Needed.** Up to 50 drivers one call by you can replace the SMS for the phone check |
| Error tracking, uptime check (OPS-10) | Missing | Technical data, no names, no numbers | **Needed** |
| Nightly copy: GitHub, second company (OPS-06) | Missing | All data (9.2) | **Needed** |

Each service that receives personal data needs a processing contract and a line in the privacy notice (our reading, [10, chapter 9](10-COMPLIANCE.md)).

### 2.4 The other diagrams

Core of the database, way of a driver, life of a job and way of a notice: [master report, Part E](MASTER-AUDIT-REPORT.md). Rules for notices: [07, chapter 11](07-BACKEND-AUDIT.md).

## 3. Environments (OPS-04)

### 3.1 Today

Only production (chapter 1).

### 3.2 Proposal: three environments

|  | Development | Preview (the staging copy) | Production |
|---|---|---|---|
| App | On the developer's computer | Vercel builds one page for each proposed change. A second person tries it on a real phone | Only through the release button (4.4) |
| Database | Own local copy, `supabase start` | One separate Supabase project | The production project |
| Data | Invented, from a script | The same script, reset every week | Real |
| Who can open it | The developer | Founder, developer, invited test drivers. Behind a sign-in, with a bar "TEST" | Drivers |
| E-mail, SMS, push | Caught on the computer | Only to addresses on a short list | Sent |
| Extra cost | None | None. A [free project](https://supabase.com/docs/guides/platform/billing-on-supabase) in a second organisation is enough, it may sleep | Chapter 14 |

**Hard rule:** a copy of real data never goes to development or preview ([16, chapter 12](16-TESTING-PLAN.md)).

### 3.3 Settings

Which setting belongs where: [set-up steps](appendix/12-SETUP-STEPS.md), part 1. One file should check all settings when the app starts and name the missing one (OPS-16).

## 4. GitHub workflow and pipeline (OPS-01)

### 4.1 Today

In April 22 pull requests were merged, 19 made by people and 3 by the update program Dependabot. The last 8 steps of April and the file upload of 8 October 2026 went straight to `main`. No rule protects it.

**Every change of `main` is published by itself, without a check.** Of 49 publications half came within 51 seconds after the change, 43 of 47 comparable ones within three minutes.

### 4.2 Proposed way of working

A small change, then a pull request. Checks run by themselves (8 to 12 minutes, **Assumption**), Vercel builds a preview page, somebody tries it on a real phone. Then the change goes into `main`, and the release button puts it online.

- **Rules at GitHub:** nobody changes `main` directly, also not you. The checks `code` and `database and journeys` must be green.
- **A second, experienced person** reads every change of access rules and job functions, about 8 hours a week ([IMPLEMENTATION-PLAN](IMPLEMENTATION-PLAN.md), chapter 5).
- **Habits:** one topic per pull request, no file upload through the web page.

**Public or private repository?** Private, because today everybody can read your plans. But GitHub gives its protections for free only to public repositories ([prices](https://github.com/pricing), [plans](https://docs.github.com/en/get-started/learning-about-github/githubs-plans)):

- **GitHub Pro brings two of them back:** the rule that protects `main`, and a locked store for the release keys (GitHub calls it "environment"). Price: 4 US dollars, about 3.75 euros a month (**Reported**, [page without a date](https://docs.github.com/en/get-started/learning-about-github/faq-about-changes-to-githubs-plans)).
- **Two are still missing then:** your approval of every single release, and the warning about keys in the code (switched off today). Your approval of the pull request replaces the first one, a free program such as gitleaks the second one (not in our file yet).
- **Minutes for checks:** 2,000 a month for a private repository (about 160 to 250 runs), 3,000 with GitHub Pro, no limit for a public one.

**Recommendation:** private today, GitHub Pro on the day a developer starts. Until then the rules are only a habit. About the licence text in the repository (LEG-25): [10, chapter 16](10-COMPLIANCE.md).

**Reported** from the [documentation of Vercel](https://vercel.com/docs/git): from a private repository it publishes a change only when the author has access to the project. On the free plan that is only the owner of the Vercel account. So the developer later tries one small, tested change. On the paid plan every developer needs a seat (a paid place), 18.73 euros a month. Choose "Manual Approval", because "Auto Approval" adds seats without asking.

**The four old update proposals are closed.** They had waited since May to August. On 25 December 2026 they were closed on GitHub without a merge (**Verified**). That was right, but the updates are still missing. Do the update round of OPS-13 as one tested change (`next` to 15.5.31). The [Dependabot file](appendix/12-dependabot.yml) then brings new proposals every week. Press "Merge" on none of them without the tests.

- **Number 30 was the dangerous one.** It would have lifted `next` from 15.5.15 to 16.3.0, the next main version of the framework (the ready-made base of the app, FE-09).
- Number 27 (`esbuild`, `tsx`, only for development) goes with the update round.
- Numbers 26 (`ws` to 8.21.0) and 25 (`qs` to 6.15.2) were too old. Needed are `ws` 8.23.0 and a `qs` above 6.16.0.

### 4.3 The checks

The [checks file](appendix/12-checks.yml) runs for every pull request and every change of `main`. The first part checks types (do the parts fit together?), code style, unit tests, known weaknesses and the build. The second part builds an empty database from the migration files, checks the access rules and plays the first test suite in a real browser.

These checks would have caught the worst faults of today: the empty job list (BE-02, also DB-03), accepting without effect (BE-01), unreadable messages (BE-03). Also agreed jobs that nobody can find (UX-02), Sign Out (BE-06, also QA-11) and a list wider than the phone (UX-32).

**The file cannot be green yet.** OPS-02, OPS-03, OPS-13, QA-01, QA-03 and BE-21 (also QA-05) come first. The missing files stand in part 6 of the [set-up steps](appendix/12-SETUP-STEPS.md).

**Tried by hand in the local copy:** the types of the app are right, two test files contain 6 type errors. The check of the code style (lint) cannot run. All 17 unit test files pass, and so does the build. Of the 31 tests of the first suite 3 pass today, 19 with the prepared repair.

### 4.4 The release button

The [release file](appendix/12-release.yml) appears in GitHub as a button. It asks for the word RELEASE, runs only for `main` and records who pressed it. A new file `vercel.json` belongs to it. It moves the server code to Dublin, stops the automatic publishing of `main` and starts the sender of notices every minute (paid plan):

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["dub1"],
  "git": { "deploymentEnabled": { "main": false } },
  "schedules": {
    "send-notices": { "schedule": "* * * * *", "path": "/api/jobs/send-notices" }
  }
}
```

1. **Build first.** If the build fails, nothing has happened.
2. **Database first, app second.** Each database change only adds something (5.3), so the old app keeps working in the minute between (exception: 5.4).
3. **At the end the live site must name the new version.** If not, the run turns red and names the way back.

**Before the first use** OPS-02 must be done, `/api/health` (8.3) must exist, and GitHub needs an environment `production` with the keys named in the file. Leave the block `schedules` out until `/api/jobs/send-notices` (12.2) exists.

## 5. Database changes (OPS-02)

### 5.1 Why this is urgent

17 numbered files should be able to build the database from nothing. They stop at 007 (an index is created twice), and after a repair by hand again at 014 and 015. Production contains changes that are in no file, among them the folder for licence photos and several corrected access rules, and it never received 007.

So nobody can make a second copy, and nobody knows what the next change will do. Whoever "repairs" the files and sends them to production could undo corrections that exist only there.

**Supabase already tries to send them.** The live project is linked to the repository at GitHub. After every change of `main`, Supabase tries to apply the files of the folder `supabase` to production by itself, also when none of them was changed. GitHub shows 10 such attempts between 24 April and 8 October 2026, and all of them failed (**Verified**, read on 26 December 2026). Five failed because the tables exist already, four because the list of applied files did not match the folder, the last one because the database did not answer. So production is protected by chance and not by a decision.

### 5.2 Repair in seven steps

A starting file with the production structure of 24 December is ready and is delivered privately. In the local copy it shows 0 differences in 406 objects and 98 access rules ([08, chapter 12](08-DATABASE-AUDIT.md)).

1. **Backup first** (chapter 9).
2. **Switch off the attempts of 5.1:** Supabase dashboard, Project Settings, Integrations, GitHub, option "Deploy to production" ([sources](appendix/12-SOURCES.md)). After step 6 they would succeed, and every new file in `main` would change production without a question. Later the release button (4.4) sends the files.
3. Move the 17 old files to an archive folder.
4. Only when the repository is private (LEG-25): run `supabase init`. Put the starting file into `supabase/migrations/`, and as second file the first package of access rules, which is installed by then.
5. Prove it: build an empty database from the folder and compare it with production. 0 differences.
6. On production change only the list of applied files, not the database:

```bash
supabase link --project-ref <project reference>                         # after "supabase login": connects this folder with production
supabase migration list --remote                                       # shows what the list contains today
supabase migration repair --status reverted <each old number> --remote # takes the old numbers off the list
supabase migration repair --status applied 20261224000000 --remote     # marks the starting file as applied
supabase migration repair --status applied <number of the second file> --remote   # and the installed access rules
supabase db push --dry-run --remote                                    # must answer: nothing to do
```

7. Switch on the checks of 4.3.

According to the [official description](appendix/12-SOURCES.md) `migration repair` "updates the tracking table only". We did not run the commands. Try them on the test project first. Step 6 writes to the live project and needs your approval.

### 5.3 Seven rules for every change

1. **One file per change,** made with `supabase migration new <name>`. An old file is never edited.
2. **Never by hand in the dashboard.** That is how the difference came about.
3. **Add first, remove later.** Release 1 adds the new part, release 2 uses it, release 3 removes the old one, at least two weeks later. So the way back of the app always works.
4. **Test on an empty database and on the test copy with data.**
5. **A changed access rule needs a new line in the permission table,** in the same pull request ([16](16-TESTING-PLAN.md)).
6. **Do not block drivers.** Put `set lock_timeout = '3s';` at the top. If the table is busy, the change stops and is repeated at night.
7. **Write the way back** as a comment at the end: what undoes this change, and which data would be lost.

### 5.4 Ways back for the database

- **The new app version is bad:** go back with the app only (6.2). Seconds.
- **A new function or rule is wrong:** a new file brings the old version back. 10 to 30 minutes (**Assumption**).
- **A change damaged data:** restore the last copy into a new project and copy only the damaged rows back (9.3). 1 to 4 hours (**Assumption**).
- **The whole project is lost:** chapter 10.

**The first exception: the repair of the core path (FIX-04).** With only one half live, 6 or 7 pages stop in the local copy. Forward: the database first, the app directly after it. Back: the earlier app version, then at once the way-back files and the first package of access rules. The old faults return, so accept no registrations until they are corrected. Rehearse both directions once on the test copy.

**The second exception: the switch to the new listing model.** There the way back is the copy from before, but only until two test drivers have finished their journey. After that correct forward ([08, chapter 15.3](08-DATABASE-AUDIT.md)).

## 6. Reliable releases and the way back

### 6.1 What can go wrong at a release today

- **Nothing checks the new version.** The smoke test (a short check after a release) reports "23 ok, 0 fail" on a copy where nobody can use the marketplace (QA-04). Better: the health check in the release button, and one person who signs in and opens a listing.
- **An open page of the old version breaks.** It asks for a file that no longer exists and shows "Something went wrong". "Try Again" helped in 0 of 11 cases, a full reload in 11 of 11 (FE-07). Better: the page reloads itself once ([06](06-FRONTEND-AUDIT.md)), and [Skew Protection](https://vercel.com/docs/skew-protection) at Vercel keeps the old files. It probably needs the paid plan (**Reported**).

### 6.2 The way back for the app

`vercel rollback` points the public address to an earlier version. It takes seconds, nothing is built again. The Hobby plan offers [only the version directly before](https://vercel.com/docs/instant-rollback), the paid plan every earlier one. Afterwards new versions no longer go live by themselves, until somebody runs `vercel promote <address of the new version>`. The database stays as it is (exception in 5.4).

**Go back at once, without searching first,** when drivers cannot sign in, accept or post, or when somebody sees data of other people.

### 6.3 Switches for single functions

The code has four switches: WhatsApp bot, voice notes, flight matching, JCC. They are settings at Vercel, so each change needs a new deployment. For the functions that matter to drivers there is no switch.

**Recommendation.** Put switches into the settings table that the database already has: posting, accepting and registration on or off, and a message bar for all drivers. Then one tap on your phone contains a problem.

### 6.4 Checklist for a release

[16, chapter 11](16-TESTING-PLAN.md), and "Going live, step by step" in [20](20-LAUNCH-CHECKLIST.md).

## 7. Settings, keys and access

### 7.1 State

- **No secret value** was found in the files or in the whole history of the public repository (search by pattern).
- The code uses 28 settings, and the lists of them disagree (OPS-16, chapter 16).
- **Private helper files are public,** among them `settings.local.json` of a coding assistant with 27 allowed commands and local folder names (OPS-18). Take them out of the repository. No document says how a key is changed.

### 7.2 The old kind of database keys will be removed (OPS-21)

A key is a long secret text with which the app identifies itself at the database. Supabase replaces its two old keys by new ones.

**When?** No day is published. The [documentation](https://supabase.com/docs/guides/getting-started/api-keys) calls both old keys deprecated (out of date) "in early 2027". For the removal the older [announcement](https://github.com/orgs/supabase/discussions/29260) names "Late 2026, TBC" (not decided). It adds: "You have to migrate to use the new API keys by this point or your app will break."

**Does it concern you?** Perhaps not. [New projects get only the new keys](https://github.com/orgs/supabase/discussions/29260) since November 2025, and the code begins in April 2026. Paused projects do not get the old keys back when they are restored, and yours was restored on 24 December 2026. Nobody could look, so it stays P1. **If you find the old kind, it is P0 and the first work of the day.**

**Look now, ten minutes:** Supabase dashboard, Settings, API Keys. Compare with the two settings at Vercel (`NEXT_PUBLIC_SUPABASE_ANON_KEY` and the server-only database key).

- **They start with `sb_publishable_` and `sb_secret_`:** new kind. Nothing to do now. Later switch the old keys off in the dashboard.
- **They are very long and start with `eyJ`:** old kind, 1 to 3 hours. Create the new keys, the old ones keep working beside them. Exchange both values at Vercel, publish again, sign in, post a test listing, open the administrator area. Then switch the old keys off.
- **They do not exist in the dashboard:** the site cannot reach the database at this moment. The same steps, today.

No line of code has to change ([guide](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys)), but a changed public setting works only after a new build. The old keys can be switched on again if something was forgotten.

### 7.3 Rules for keys (OPS-18)

1. **One list** in a password manager that two people can open: name, purpose, place, who made it, date.
2. **Write-only** for every key of production: Vercel can store a value so that nobody can read it back.
3. **Other keys for each environment,** each with the smallest possible right. Only the nightly copy needs the main user of the database. Its connection text stays in the private backup repository.
4. **Change keys** once a year, on the day a person leaves, and at once after a suspicion. Without a suspicion delete the old key a day later, because the version before still uses it. Rehearse it once with a harmless key.
5. **Second factor** for every account, and for the administrators of the app.

| Key | Where it lives | If it leaks | How to change it |
|---|---|---|---|
| Server-only database key | Vercel | The holder can read and change everything | Create a second one, exchange it at Vercel, publish, delete the old one |
| Database password | GitHub environment `production`, private backup repository (inside `BACKUP_DB_URL`), password manager | The same | Reset it in the Supabase dashboard, exchange it at both places in GitHub |
| Access tokens of Supabase and Vercel | GitHub environment `production` | Control over the project, or a false version of the site | Delete in the account, create a new one |
| `CRON_SECRET` | Vercel | Timers can be started more often | New value, publish |
| Web push key pair | Vercel, password manager | False notices to drivers | New pair. **Every phone must be registered again** |
| E-mail service, SMS gateway | Vercel, Supabase | Mails in your name, costs | New key at the provider |
| Private key of the nightly copy | **Only** password manager and paper | The copies become readable | New pair. Old copies stay readable with the old key |

## 8. Monitoring, error tracking, logs and alerts (OPS-10)

### 8.1 State

Today a driver would have to phone you. Vercel keeps [server messages](https://vercel.com/docs/logs/runtime) for one hour (free plan) or one day (paid plan), Supabase [database logs](https://supabase.com/docs/guides/observability/logs) for one day or seven days.

**Often the error is not even visible.** The code asks the database in 219 places. In 150 of them it never looks at the error (98 of 117 when reading, 52 of 102 when writing). The page then shows an empty list or a success message. So first the shared helper for database calls must treat a failed answer as a failure ([07](07-BACKEND-AUDIT.md)).

### 8.2 Five questions, five tools

1. **Does the site answer?** An uptime service opens the start page, `/api/health` and `/api/health/jobs`. First choice [UptimeRobot](https://help.uptimerobot.com/en/articles/11604710-who-should-use-uptimerobot-s-free-plan): every 5 minutes for free, every minute from 10 euros a month (**Reported**). Before drivers rely on the app at night you need a plan that rings on two phones.
2. **Is something broken inside?** An error tracker. First choice [Sentry](https://sentry.io/pricing/): free for one user and 5,000 errors a month, then 27.16 euros a month (**Reported**). Choose storage in the "European Union" when you open the account, it [cannot be changed later](https://github.com/getsentry/sentry-docs/blob/master/docs/organization/data-storage-location/index.mdx).
3. **Do the timers run?** A run log in the database (12.3).
4. **Is the data in order?** Twelve questions every night that must all answer 0 ([16, chapter 7.9](16-TESTING-PLAN.md)).
5. **Does the business run?** The owner's figures every morning ([07, chapter 12.6](07-BACKEND-AUDIT.md)).

### 8.3 The health address

The [example](appendix/12-health-route.ts) reads one line of the official fares with the public key, as a driver's phone does, and shows no personal data. In the local copy it answered 200 with the published version in 0.03 seconds. Without a database it answered 503, and when the database never answered, 503 after 3.0 seconds.

`/api/health/jobs` still has to be written. It answers 503 when a timer or the nightly copy is late, or when an urgent notice failed for good. It shows only yes or no.

### 8.4 Settings of the error tracker

No names, numbers or page contents, a daily limit, preview and production apart ([set-up steps](appendix/12-SETUP-STEPS.md), part 5).

### 8.5 Logs

Logs are for the last hours. What must be known later belongs in the database: who accepted what, what an administrator did, which notice was sent.

### 8.6 Alerts

An alert means "do something now". Test each one once by producing the fault on the test copy. Eight more signals for security: [list 11](appendix/09-DEVELOPER-TARGETS.md).

| Signal | Limit | Who is told |
|---|---|---|
| Site or database does not answer | Twice in a row: 5 to 10 minutes with the free check, 2 to 3 with a check every minute | Two people on the phone. At night from the day drivers rely on it |
| Expiry or sender late | 5 minutes without a success line | Two people on the phone, also at night |
| Urgent notice not delivered | The fifth try failed | The person on duty calls the driver, for jobs of the same night also at night |
| Nightly copy or night check missing | 30 hours without a success line | Two people |
| New kind of error, or more than 10 in 5 minutes | At once | E-mail and phone. At night only if nobody can accept |
| One of the twelve questions is above 0 | Every night | E-mail |
| People register, but nobody confirms (OPS-11) | More than 3 registrations and no confirmation in 24 hours | E-mail |
| An application waits | One working day | Administrator |
| Costs or quota | 50 and 75 percent of the budget, 80 percent of the daily e-mail limit | E-mail |

## 9. Backups and restore (OPS-06)

### 9.1 What must be saved

Today only the code is saved, at GitHub and on the developer's computer. **Proposal:**

- **Database:** the daily backup of the paid plan (7 days), plus an own encrypted copy every night at a second company (30 days).
- **Photos of licences:** the same nightly copy. A database backup never contains the files, also not on the paid plan.
- **Settings and keys:** names in the repository, values in the password manager. Sign-in settings and mail texts as pictures of the screen, every quarter.

**Why a second company?** When a project is deleted, Supabase says, "we permanently remove all associated data, [including any backups](https://supabase.com/docs/guides/platform/backups)". So the daily backup is gone together with the project. **Why only 30 days?** A driver who asks for deletion stays in the copies until they are gone.

### 9.2 The nightly copy

The [file](appendix/12-nightly-copy.yml) copies database and documents, encrypts everything and sends it away. Two small files beside it add [what the official command leaves out](appendix/12-copy-extras.sql) and [control numbers](appendix/12-copy-numbers.sql). First choice: Cloudflare R2 in the EU, [10 GB free](https://github.com/cloudflare/cloudflare-docs/blob/production/src/content/docs/r2/pricing.mdx). The set-up takes about two hours ([steps](appendix/12-SETUP-STEPS.md), part 4). Three points decide:

- **A separate private repository.** Everybody with a GitHub account can read the [run logs](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs) of a public one. And GitHub [stops the timers](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) of public repositories after 60 days without a change (both **Reported**).
- **The private half of the key** lies only in the password manager and on paper. Without it the copies are worthless, also for you.
- **A [lock against deletion](https://developers.cloudflare.com/r2/buckets/bucket-locks/)** for 29 days, so that a stolen key cannot destroy the copies.

**Size and cost** (**Calculation**). With 80, 400 and 1,500 registered drivers one night has 0.5, 2.3 and 8.8 GB. Thirty nights cost 0.07, 1.04 and 4.39 euros a month. This is the upper limit. Photos are deleted 7 days after the decision ([10, chapter 9](10-COMPLIANCE.md)), so the copies stay far smaller. Without deletion the disk of GitHub's computer ([14 GB](https://docs.github.com/en/actions/reference/runners/github-hosted-runners)) is full at about 1,000 drivers.

**During the copy** the documents lie readable for a few minutes on a computer of GitHub, in a country that [it does not name](https://docs.github.com/en/actions/concepts/runners/github-hosted-runners). So GitHub and the storage company belong in your list of companies that process data. Without GitHub: a small own server in the EU, from [5.99 euros](https://www.hetzner.com/cloud/cost-optimized/) a month (**Reported**).

### 9.3 Restore

| Rehearsal in the local copy | Result |
|---|---|
| Full copy into a new database | Copy 0.3 s, restore 0.6 s, 7 accounts with working passwords |
| Into an **empty project** with the official command | 0.7 s, no error. All tables and rows are back. **Four parts are missing** |
| With our [restore program](appendix/12-restore.sh), database part, in four states: today, after the first access rules, with the repair, with the new model | About 1 s each. All 52 control numbers are the same, with the new model all 78 |
| Three faults: a project that is not empty, a copy with a missing part, a wrong extra part | The first two are refused before anything changes. After the third the data is in, and the program names the gap |

With 8.5 million rows (3.1 GB) the copy took 29 seconds and the restore 31 ([08, chapter 13](08-DATABASE-AUDIT.md)).

**What the official command leaves out without a word**

- The trigger (an automatic step) on the sign-in table. New drivers get no profile, old drivers notice nothing.
- 6 rules on the file storage. Licence photos can be neither uploaded nor opened.
- The guard that switches on the access rules for every new table.
- Closed table rights. A new project gives visitors and members rights on every new table by itself. After our first access rules a copy came back with 400 such rights instead of 51.
- According to the [guide](https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore) also timers, stored secrets, sign-in settings, mail sender, keys and the files themselves.

The nightly copy reads the first three from the live database itself, so nobody has to keep a second list. The restore program closes the rights first, brings everything back, counts again and compares with the numbers of the night of the copy.

**Never restore over the damaged project, always into a new, empty one.** You need the old one to compare. The eight steps stand in chapter 8 of the [runbook](appendix/12-RUNBOOK.md), ready to print.

### 9.4 A restored copy must stay silent

A restored copy contains real drivers and the jobs of today. It must not send a single message. One trap: when Supabase restores a backup into a new project, [the timers of the copy start at once and cannot be paused](https://supabase.com/docs/guides/platform/clone-project).

The proposed design is safe for one reason: **the database never sends anything itself.** Only the app sends, and the app of the test copy has no keys for it. Keep this rule: no timer in the database may call an outside address. Notices also expire after 12 hours. Empty the waiting list before you switch over.

### 9.5 When to rehearse

Once before known drivers use the app, then every quarter and after every larger change of the database. Write date, time needed and result into the [runbook](appendix/12-RUNBOOK.md).

## 10. If everything goes wrong: disaster recovery

**How much may be lost?** With a nightly copy up to 24 hours. **How long may it take?** Four hours between 07:00 and 22:00, at night until the next morning. All times are targets, not measurements.

| Case | Way back | Drivers work again after |
|---|---|---|
| Bad new version | `vercel rollback` (6.2). Nothing is lost | 5 to 10 minutes |
| Fault at Vercel | Wait, tell the drivers. A second hosting company is not worth it at this size | Depends on Vercel |
| Fault at Supabase | Wait two hours. No end in sight: restore the own copy in another region | About 4 hours after the decision |
| Data deleted by mistake | New project, copy the rows back (9.3) | 1 to 4 hours |
| Project deleted, account taken over | New project from the own copy, change all keys | 4 to 8 hours |
| A key became public | Change the key (7.3), runbook case 8 | 1 hour, then the investigation |
| Domain expired or stolen | Domain company. Drivers use the `vercel.app` address meanwhile | Hours to days |
| You cannot be reached | The second person uses the closed envelope | The same day |

[Point in time recovery](https://supabase.com/docs/guides/platform/manage-your-usage/point-in-time-recovery) at Supabase reduces the loss to about two minutes. It costs 93.65 euros a month (only in the high column of 14.2). Take it when a lost day costs drivers real money, at the latest with paid passes or hotel bookings.

**During a fault** every agreed job must stay readable on the phone without a connection, with the number of the other driver (FE-04, also QA-08). One channel outside the app is needed, for example a WhatsApp group only for such announcements.

## 11. Domain, secure connection and e-mail

All steps stand in parts 2 and 3 of the [set-up steps](appendix/12-SETUP-STEPS.md).

### 11.1 Domain (OPS-12)

Site and mail need one common domain (details private). Today the `vercel.app` address stands in the code in four places.

**Why before the first driver?** The app icon, the sign-in and the permission for push notices belong to the address. If it changes after 50 drivers have installed the app, 50 drivers must install it again.

**Two points decide.** The domain belongs to the business, not to a private person or a developer. And the **Site URL** in Supabase is set to it ([guide](https://supabase.com/docs/guides/auth/redirect-urls)). The factory setting is `http://localhost:3000`. If nobody changed it, the link in the confirmation mail leads nowhere.

### 11.2 Secure connection (SSL)

Vercel creates the certificate and renews it. The live site already tells browsers to use only the secure connection (header `strict-transport-security`). The other protective headers: [09, chapter 6.11](09-SECURITY-PRIVACY.md).

### 11.3 E-mail (OPS-11)

**The problem.** Only the sign-in service sends mails, for the confirmation and the sign-in link. Without an own sender Supabase [delivers only to members of your project team](https://supabase.com/docs/guides/auth/auth-smtp). A paid plan does not change this. Whether an own sender is set could not be seen (**Needs access**).

**The solution.** An e-mail service with the own domain, entered in Supabase. First choice: Resend, [3,000 mails a month and 100 a day free](https://resend.com/docs/knowledge-base/what-is-resend-pricing), then 18.73 euros a month (**Reported**). Free is enough up to about 350 active drivers (**Calculation**).

**Three entries at the domain company** (SPF, DKIM, DMARC) prove that your mails are real. Without them many land in the spam folder.

**Finished when** a new account at Gmail, Outlook, iCloud and a Cypriot provider gets the mail within one minute, not in the spam folder. Never solve the problem by switching the confirmation off. Then anybody can register with a foreign address.

## 12. Scheduled jobs (BE-09)

### 12.1 Today

Nothing runs by itself. So three old listings are still "open" in production.

Two addresses were made for a timer: `/api/flights/poll` and `/api/handoff/expire-stale`. Both accept only POST calls ("do something"). In the local copy GET ("show me something") got 405, POST with the right secret 200. The "Vercel Cron" that the runbook of the repository recommends sends GET, so it would never have worked. Its successor "Vercel Schedules" [sends POST](https://vercel.com/docs/schedules/migrate-from-cron-jobs) and fits, if both secrets have the value of `CRON_SECRET`.

### 12.2 Proposal

- **Every minute:** the expiry timer ends old listings, frees reservations after 10 minutes and closes trips after 24 hours. The sender sends what stands on the waiting list and repeats what failed. It also starts at once after each action.
- **Every 5 minutes:** reminders "tomorrow" and "in two hours".
- **Every morning:** a notice when a paper ends in 30, 14 or 3 days. After its last day: no new jobs.
- **Every night:** the twelve questions (8.2), clean-up, nightly copy (9.2).

More detail, regular trips and weekly figures: [07, chapter 6.9](07-BACKEND-AUDIT.md).

All run inside the database, except the sender (app, started by Vercel) and the nightly copy (GitHub). The timer in the database is [part of the plan](https://supabase.com/docs/guides/cron), needs no key and works when the site is down. The sender every minute needs the paid Vercel plan, on the free one the [shortest interval is 15 minutes](https://vercel.com/docs/schedules/limits) (**Reported**).

### 12.3 Rules for every timer

1. **Running twice does no harm.** Timers sometimes start twice or late.
2. **One line for each success** in the run log. No line means alarm.
3. **Never two at the same time.** The sender locks the lines it takes for two minutes.
4. **UTC inside, Cyprus time for people.** "Tomorrow" and "last day of the licence" are calculated with `Europe/Nicosia`. On 28 March 2027 the hour from 03:00 to 04:00 is missing, on 31 October it comes twice. No timer may depend on it.

The [timer file](appendix/12-timers.sql) contains the run log, the question "which timer is late?", four timers and a fifth, switched off, for the deletion by age. In the local copy each ran twice without an error, and the question named the late ones. The functions behind them belong to the [new listing model](appendix/07-target-model.sql).

## 13. Limits of the platform

### 13.1 Two sides of the Atlantic (PERF-01)

The program of your site runs in Washington (`iad1`), the database stands in Ireland. Every question of the program crosses the ocean and comes back: 5,462 km, at least 55 milliseconds. Pages ask 2 to 11 questions, one after the other, the list of messages 3 and 4 more for each conversation. **Calculation** with 70 milliseconds: the news feed needs 0.4 seconds, the start page of the administrator 0.9, a list of 21 conversations 6.7 ([11, chapter 7](11-PERFORMANCE.md)). The list of jobs is not affected, it asks the database directly from the phone.

**Correction:** one line, `"regions": ["dub1"]` (4.4), free on [every plan](https://vercel.com/docs/functions/configuring-functions/region). Check afterwards: the answer header `x-vercel-id` names the region. Second correction: ask the questions side by side (PERF-02).

### 13.2 What "serverless" means for this app

The program runs only while somebody asks for a page. No own server to look after, but limits:

- **Nothing runs without a visitor.** Expiry, reminders and repeated sending need timers (chapter 12).
- **No memory between two visits.** A limit such as "five tries an hour" must be stored in the database or set at the firewall.
- **No guarantee for work after the answer:** `after()` "is [not retried on failure](https://vercel.com/docs/functions/functions-api-reference/vercel-functions-package)". So notices need the waiting list.
- **300 seconds for one call** (**Reported**). Enough, but calls to outside services need an own limit (BE-36), or a driver waits minutes for an error. Twilio [waits only 15 seconds](https://www.twilio.com/docs/usage/webhooks/webhooks-connection-overrides) (**Reported**): answer first, work afterwards.
- **[4.5 MB](https://vercel.com/docs/functions/limitations) for an upload through the app.** Photos go directly to the file storage, which is right.
- **Live updates:** [200 phones at once](https://supabase.com/docs/guides/realtime/limits) on the free plan, 500 included in the paid one, up to 10,000. Enough. But today every change goes to every open board, which grows with the square of the number of drivers (PERF-05, also DB-19).

### 13.3 Are the present plans suitable?

- **Vercel Hobby (today): no.** Only "[for your personal or non-commercial use](https://vercel.com/legal/terms)" (OPS-07). After the free amount the site can stand still until [30 days have passed](https://vercel.com/docs/plans/hobby). Both **Reported**.
- **Supabase Free (today): no.** Falls asleep (OPS-05), no backup. A paused project can be [restored for one year](https://supabase.com/docs/guides/platform/free-project-pausing), then only a download is possible.
- **Vercel Pro and Supabase Pro (smallest server): yes.** Business use, every earlier version, timers every minute, never paused, daily backup for seven days, spending limits.

## 14. Running costs

### 14.1 Today

0 euros for hosting and database, both on free plans. No key of a paid service is set in production. Mailbox, web addresses and other subscriptions are not visible to us (**Needs access**).

### 14.2 Monthly costs at low, expected and high use

| Cost line, euros a month | Low: 50 active drivers | Expected: 250 | High: 1,000 | Price behind it |
|---|---:|---:|---:|---|
| Hosting (Vercel Pro) | 18.73 | 18.73 | 56.19 | 20 US dollars for each developer seat ([PRC-008](https://vercel.com/docs/pricing)). High: three seats |
| Database and live updates (Supabase Pro) | 23.41 | 23.41 | 126.43 | 25 US dollars ([PRC-031](https://supabase.com/docs/guides/platform/your-monthly-invoice)). High: next server size ([PRC-034](https://supabase.com/docs/guides/platform/manage-your-usage/compute)), recovery to any minute (93.65 euros, a choice, [PRC-035](https://supabase.com/docs/guides/platform/backups)), more live updates ([PRC-033](https://supabase.com/docs/guides/platform/billing-on-supabase)) |
| Sign-in (authentication) | 0.00 | 0.00 | 0.00 | Inside Supabase Pro up to 100,000 people ([PRC-032](https://supabase.com/docs/guides/platform/billing-on-supabase)) |
| File storage | 0.00 | 0.00 | 0.00 | Inside Supabase Pro up to 100 GB ([PRC-032](https://supabase.com/docs/guides/platform/billing-on-supabase)) |
| Map display | 0.00 | 0.00 | 28.10 | Free plan. High: MapTiler Flex, 30 US dollars ([PRC-077](https://www.maptiler.com/cloud/pricing/)) |
| Address search (geocoding) | 0.00 | 0.00 | 0.00 | 10,000 free at Google ([PRC-084](https://developers.google.com/maps/billing-and-pricing/pricing)) |
| Route calculation | 0.00 | 0.00 | 23.97 | 10,000 free at Google, then 5 US dollars per 1,000 ([PRC-086](https://developers.google.com/maps/billing-and-pricing/pricing)) |
| Flight times | 0.00 | 17.79 | 17.79 | AeroDataBox, 19 US dollars ([PRC-119](https://aerodatabox.com/direct-subscriptions)) |
| SMS | 0.68 | 2.36 | 11.10 | 0.025 euros each, Cyprus gateway ([PRC-149](https://www.websms.com.cy/en/packages)) |
| E-mail | 0.00 | 0.00 | 18.73 | Free up to 3,000 a month and 100 a day ([PRC-178](https://resend.com/docs/knowledge-base/what-is-resend-pricing)), then 20 US dollars ([PRC-179](https://resend.com/docs/knowledge-base/what-is-resend-pricing)) |
| Push notices to the phone | 0.00 | 0.00 | 0.00 | No fee |
| WhatsApp | 0.00 | 17.48 | 344.59 | Meta 0.0077 US dollars ([PRC-167](https://www.gupshup.ai/resources/wp-content/uploads/2026/11/USD_Oct2026.pdf)) plus Twilio 0.005 US dollars ([PRC-171](https://www.twilio.com/en-us/whatsapp/pricing)) per message. 1,000 answers free ([PRC-163](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages)) |
| Monitoring: error reports (Sentry) | 0.00 | 0.00 | 27.16 | Free up to 5,000 a month ([PRC-190](https://sentry.io/pricing/)), then 29 US dollars ([PRC-191](https://sentry.io/pricing/)) |
| Monitoring: is the site up? (UptimeRobot) | 0.00 | 0.00 | 10.00 | Free every 5 minutes ([PRC-193](https://help.uptimerobot.com/en/articles/11604710-who-should-use-uptimerobot-s-free-plan)). High: every minute, 10 euros ([PRC-194, open](https://uptimerobot.com/pricing.md)) |
| Monitoring: usage figures (PostHog) | 0.00 | 0.00 | 0.00 | Free up to 1 million events ([PRC-196](https://posthog.com/pricing)) |
| AI services | 0.00 | 1.00 | 11.16 | Only if a model reads texts or voice messages. Speech 0.006 US dollars a minute ([PRC-254](https://vercel.com/ai-gateway/models)) |
| Mailbox and web addresses | 9.86 | 9.86 | 17.96 | One mailbox ([PRC-204](https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans)), a .com and a Cyprus address ([PRC-207](https://vercel.com/domains), [PRC-208](https://nic.cy/fees/)). High: two mailboxes |
| **Total** | **52.68** | **90.63** | **693.18** | Without VAT, except SMS and the Cyprus address |
| For each active driver | 1.05 | 0.36 | 0.69 |  |
| Payment processing (Stripe) with 10, 100 and 600 payers at 9.99 euros | 4.70 | 46.98 | 281.87 | 1.5% + 0.25 euros ([PRC-217](https://stripe.com/en-cy/pricing)), 0.7% for billing ([PRC-221](https://stripe.com/billing/pricing)). Stripe takes it from each payment |
| **Total with payment processing** | **57.38** | **137.61** | **975.05** |  |

**How to read it**

- The amounts are a **Calculation**: published prices times assumed quantities. The prices of Supabase were read in its own documentation, most others are **Reported** from search results. 1 US dollar = 0.9365 euros.
- **Count with the low column in the first six months.** The first release needs neither WhatsApp notices, nor AI, nor flight times. Without these three even 250 active drivers cost only 54.36 euros.
- **WhatsApp is half of the high column and the least certain price.** If Meta counts Cyprus to the same region as Portugal ([PRC-169, open](https://formbeep.com/whatsapp-api-pricing/)), the high column rises to 911.50 euros. A new price list starts on 1 January 2027 ([PRC-318](https://chatmaxima.com/blog/whatsapp-api-pricing-january-2027/)).
- **Not contained:** VAT, the nightly copies (0.07, 1.04 and 4.39 euros a month), a further developer seat (18.73 euros), bookkeeping, lawyer, support, insurance, developers.

### 14.3 The assumptions behind the table

There are no drivers yet. Every number is an **Assumption**, low / expected / high. Replace them after 30 days of use.

- Active drivers a month: 50 / 250 / 1,000. High is more than half of the 1,893 taxi licences ([MKT-F001](https://www.music.net.cy/i-kypros-proti-stin-ee-sti-chrisi-idiotikon-aftokiniton-eno-afxanetai-i-zitisi-gia-ypiresies-ride-hailing/)).
- Each driver gives 4 / 8 / 12 listings a month. 25 / 35 / 45 percent of them become a job.
- **Drivers with a paid plan:** 20 / 40 / 60 percent. 20 percent is the careful half. [18](18-FINANCIAL-PROJECTIONS.md) gets 5, 38 and 61 percent from its model, so the card fees at low use are about 3.50 euros too high here.

### 14.4 The amounts, item by item

[Costs in detail](appendix/12-COST-DETAILS.md): all assumptions, the formula behind each line, 100 to 5,000 active drivers, card fees for 9.99, 19.99 and 29.99 euros.

### 14.5 How costs can jump

- **New listings announced by SMS or WhatsApp:** 16,200 to 376,200 paid messages a month in the high case. Announce them only by push, which costs nothing.
- **Codes by SMS:** heavy use can cause a large bill in one night (OPS-17). Allow only numbers with +357 at first, set a limit per number and day, buy a prepaid package.
- **Address search that counts every typed letter:** 6 to 10 times as many searches. Own list of places first.
- **The demand map as it is built today:** up to 480,000 calls a month in the high case. Remove it.
- **Flight times asked around the clock:** 5,760 calls a month with zero drivers. Ask only for an agreed job.
- **Live updates sent to everybody:** four times the messages with twice the drivers (PERF-05).
- **Notices kept for ever:** half a GB a month in the high case. Delete read ones after 90 days.
- **A fault that repeats itself:** a month of error reports in hours. Set a daily limit.
- **Disputed card payments** (the payer asks the bank for the money back): at least 20 euros each ([13, chapter 4.2](13-MONETIZATION.md)). Put a clear name on the card statement and pay back quickly.
- **Extras outside the [spending limit](https://supabase.com/docs/guides/platform/cost-control) of Supabase:** larger server, phone codes, point in time recovery. Decide on each one by hand.

A limit can also mean a **stop instead of a bill**: Supabase restricts the project, and Vercel can pause the site when the [budget](https://vercel.com/docs/spend-management) is used up. For the trial this is right. Before the first summer set warnings at 50 and 75 percent, and a pause only at a multiple of the normal bill.

### 14.6 Recommendation: the most reliable choice for the money

**Stay with Vercel and Supabase, on their smallest paid plans, in Ireland. Add free or prepaid services for the rest.** Nothing was bought, this needs your approval. One hour of a developer (60 euros, **Assumption**) costs more than a month of both plans. So the cheapest solution is the one without rebuilding.

Rejected: another hosting company (20 to 40 hours, **Assumption**, for the same result). An own server (60 to 120 hours, then every month, **Assumption**, and you are the operator at night).

**The order** stands in chapter 18. Buy SMS as a prepaid package. WhatsApp, AI, flight data, map and card payments come only when a tested function needs them.

## 15. Dependence on single companies (OPS-19)

### 15.1 How dependent is Dromos?

- **Supabase:** a move of the database is easy. It is normal PostgreSQL and was restored in this audit, accounts included. Files, live updates and access rules are harder, but Supabase is open source and others can run it. Precaution: the own nightly copy.
- **Vercel:** easy to medium, timers and pipeline must be rebuilt.
- **GitHub:** easy. Precaution: a second copy of the code elsewhere.
- **Payment company:** hard, saved cards cannot simply be taken along. Choose well ([13, chapter 4.2](13-MONETIZATION.md)).
- **E-mail, SMS, error tracking, maps:** easy, if each has one file in the code.
- **WhatsApp:** Meta sets rules and prices. Never the only way to reach a driver.

The dependence is acceptable. The real risk is the **access**: one account, one phone, one person.

### 15.2 Dates that will not wait

| Date | What happens | What to do |
|---|---|---|
| Now | Since March 2026 Vercel may use content of the free plan [for AI training](https://vercel.com/changelog/updates-to-terms-of-service-march-2026) (**Reported**). Switching it off works only for the future | Switch it off today, in the team settings ([10, chapter 9](10-COMPLIANCE.md)) |
| Early 2027, no exact day | Supabase removes the old database keys | Chapter 7.2 (OPS-21) |
| 31 January 2027 | End of security updates for Next.js 15, according to a [collaborator of the project](https://github.com/vercel/next.js/discussions/100786). The normal [two years](https://github.com/vercel/next.js/discussions/85289) ended in October 2026 | Newest 15 now, 16.2 or newer by mid February, in the small order after gate 3 (FE-09) |
| 26 February 2027 ([reported](https://developers.openai.com/api/docs/deprecations)) | The speech model `whisper-1` ends (`src/lib/services/ai/transcribe.ts:12`) | Exchange it before the bot is switched on |
| 28 March and 31 October 2027 | The clocks change. Today's code can store a time of these nights one hour wrong (DB-14, also QA-13, QA-14) | In March check the jobs of that night by hand. The repair is planned until 3 July ([17](17-DEVELOPMENT-ROADMAP.md)), test times: [16, chapter 6](16-TESTING-PLAN.md) |

## 16. Documents against reality (OPS-14)

59 statements in five documents and 6 sentences inside the app are wrong or misleading. The numbers are line numbers. **What to do:** delete what does not exist, correct the rest together with the matching change.

**README.md (9)**

- 11: "verified driver". The licence check must be complete first (BE-05, also QA-20, details private).
- 13: "no commission". The code works with 15, 8 and 3 percent (BE-18).
- 13: "no public sign-ups". Everybody can create an account.
- 49, 106: Greek and English. No page uses the language file (FE-14, also UX-40).
- 80 to 83: `supabase db push` stops at file 007, and the present program needs `--remote`.
- 95: no folder `(landing)`. The start page is `src/app/page.tsx`.
- 104: the types stand in `src/types/database.ts`, not in `lib/types/`.
- 108: 17 files, up to 017, not 016.
- 118: `.env.example` is not complete (OPS-16).

**SECURITY.md (6).** New text: [appendix](appendix/09-NEW-SECURITY-POLICY.md).

- 7: version 1.x.x "supported". The version is 0.1.0.
- 18: "private communication" without an address.
- 20, 24: 48 hours and 7 days, but nobody is named for it.
- 32: update alerts reviewed "promptly". The last update was merged on 24 April 2026.
- 43 to 51: nine protections, several not found in the code (details private).
- 19 to 51: broken formatting.

**docs/runbook.md (20)**

- 8: `main` is "safe to deploy". Nothing checks it.
- 32: the prompt cache never works, the text is too short.
- 47 to 48: neither cookie secrets nor NextAuth are used. Missing are `NEXT_PUBLIC_APP_URL` and four Stripe prices (OPS-16).
- 59 to 61: `supabase db push`, as in the README.
- 62 to 64: no settings for previews exist (OPS-04).
- 79 to 81: logs of "24 hours". Hobby keeps one hour.
- 87, 112 to 121: the bot does not understand the example (BE-30, also QA-31).
- 130 to 131: the limit for voice is 5 MB, not 25 (`src/lib/services/whatsapp/media.ts:34`).
- 137 to 141, 170 to 172: no flight suggestion can appear (BE-24, also QA-30).
- 150 to 156: "Vercel Cron" sends GET, not POST (12.1).
- 189 to 191: JCC charges a driver more, gives no plan and refuses a hotel (BE-19, also QA-23).
- 218: `profiles.subscription_tier` does not exist.
- 243: nothing writes the income that the tax page reads (BE-34, also QA-34). Hide it ([10, chapter 14](10-COMPLIANCE.md)).
- 247: no code creates a `ride_payment`.
- 256: two downloads made no line in `tax_exports`.
- 273 to 275: the price limit works only for places the code knows (BE-16, also QA-10). No nightly audit exists.
- 282 to 284: neither the named law nor its price limit was found (LEG-02).
- 290 to 291: only four functions have a switch (6.3).
- 296 to 297: no page uses `i18n.ts`.
- 301 to 304: way back by hand in the dashboard (against 5.3).

**.env.example (4)**

- Missing: `HANDOFF_EXPIRE_CRON_SECRET`. Without it the address answers 503.
- 9: no code reads `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
- 28 to 30: `TWILIO_WEBHOOK_URL` is "optional", the runbook demands it.
- 42 to 44: the plan of AviationStack has another name today.

**docs/cyprus-taxi-technical-spec.md (20)**

- 15: 17 migrations, not 16.
- 24: the table of the airport queue does not exist in production.
- 26: no other file uses `counter-offer.ts`.
- 30: no page uses the language file.
- 31: the list of job states is not used, and there are eight, not nine.
- 35: no page uses the beta switch.
- 63, 363 to 370: the prompt cache does not save 60 percent.
- 65: 170 tests, not 166.
- 324 to 325: the fare is stored only when both places are known.
- 326: a price above the limit is possible for all other places.
- 329 to 331: no receipts exist.
- 332, 341 to 342: two named files do not exist.
- 336 to 337: a promised extra encryption does not exist ([09, chapter 6.15](09-SECURITY-PRIVACY.md)).
- 352: `gpt-4o-mini` was never built in, and it ends on 14 January 2027 ([reported](https://developers.openai.com/api/docs/deprecations)).
- 377: `HEATMAP_WINDOW_DAYS` is a fixed number (`src/app/api/heatmap/[z]/[x]/[y]/route.ts:33`).
- 410 to 411: "fast-check" is not installed. An own random test with 3,000 cases exists.
- 412 to 413: no tests with Greek voice notes.
- 414 to 415: no nightly job, no alarm.
- 416 to 417: no flight suggestions to review.
- 419 to 421: no Grafana dashboard.

**Inside the app (6)**

- `src/app/auth/register/page.tsx:614`: "within 24 hours". No message is ever sent.
- `src/app/app/profile/verification/page.tsx:146`: "1-2 business days" and a notification. The decision creates none.
- `src/app/app/notifications/page.tsx:99`: a new message never creates a notice (BE-13, also QA-21, DB-29).
- `src/app/app/notifications/preferences/page.tsx:149`: the app sends no e-mail summaries.
- `src/app/app/flights/page.tsx:158`: "auto-coordinate". Nothing is coordinated, the times are invented.
- `src/app/concierge/(portal)/new/page.tsx:157`: the booking reaches no driver (UX-58, also QA-33).

## 17. Incident runbook

The complete [runbook](appendix/12-RUNBOOK.md) can be printed and followed without a programmer. It has the steps for twelve cases, the messages to drivers in English and Greek, and the restore.

### 17.1 Three levels

- **Red:** drivers cannot sign in, accept or post. Or somebody sees data of other people. Or a driver stands without a passenger because of a fault in the app. At once, day and night, both people, a message to all drivers within 15 minutes.
- **Orange:** one function is broken, for example confirmation mails. The same day.
- **Yellow:** one driver, one page. Next working day.

### 17.2 The first ten minutes

Write down the time. Open the site on a phone **without** Wi-Fi, then the status pages of Supabase and Vercel. A new version in the last two hours? Go back first (6.2). Switch the broken function off (6.3). Write to the drivers. Only then search for the cause.

### 17.3 What must lie ready

Accounts with recovery codes, the private key of the nightly copy, phone numbers and an encrypted list of the approved drivers, open to two people. As far as we can see none of it exists today (**Needs access**).

## 18. Order of work and findings

### 18.1 What only you can check today

List 0 of [20](20-LAUNCH-CHECKLIST.md).

### 18.2 Order of work, with all findings

Dates and sums without double counting: [17](17-DEVELOPMENT-ROADMAP.md). If you have to pay a developer and choose the small order ([IMPLEMENTATION-PLAN](IMPLEMENTATION-PLAN.md)), only the first group and OPS-13 come before 4 March. The rest waits for gate 3, the decision after the phone trial. All 22 together: 87.5 to 172 hours. Evidence, solution and acceptance test of each: [register](FINDINGS-REGISTER.md). The number at the end of a line is the chapter here.

**Until 10 January 2027: 10.5 to 21 hours**

- **OPS-05** (P0): The production database goes to sleep when nobody uses it. 1 to 2 hours (13.3)
- **OPS-06** (P0, also DB-21): There are no backups, and a restore was never tried. 5 to 9 hours (9)
- **OPS-21** (P1, P0 if the old kind is found): The database provider removes the old kind of access keys. Whether production still uses them must be checked now. 1 to 3 hours (7.2)
- **OPS-07** (P1, also LEG-09): The present hosting plan is for private, non-commercial use. 1 to 2 hours (13.3)
- **PERF-01** (P1, also OPS-08): The server works in the United States, the database in Ireland: a page crosses the ocean two to eleven times, the message list far more often. 0.5 to 1 hour (13.1)
- **OPS-15** (P2): The map uses the free public tile server of OpenStreetMap. 2 to 4 hours (2.3)

**Until 17 January: 29 to 58 hours**

- **OPS-02** (P0, also DB-01): The repository cannot rebuild the production database. 12 to 24 hours (5)
- **OPS-11** (P0): Confirmation e-mails probably reach only the team, not real drivers. 3 to 6 hours (11.3)
- **OPS-04** (P1): There is no place to try a change except production. 6 to 10 hours (3)
- **OPS-12** (P1, details private): Site and mail need one common domain. 2 to 4 hours (11.1)
- **OPS-13** (P1, also SEC-28, FE-08): 13 packages with known weaknesses, two of them rated critical, and no update since April 2026. 4 to 10 hours (4.2)
- **OPS-18** (P2): No rule for keys: who holds them, how they are changed, and private helper files are public. 2 to 4 hours (7.3)

**Until 2 February: 14 to 28 hours**

- **OPS-10** (P1): Nobody is told when something breaks. 8 to 14 hours (8)
- **FE-09** (P1, also OPS-22): The installed main version of the framework receives security updates only until 31 January 2027. 6 to 14 hours (15.2)

**Until 4 March: 18 to 33 hours**

- **OPS-01** (P1): No automatic check before a change goes live. 8 to 14 hours (4)
- **OPS-03** (P2): The code style and error check (lint) has never been set up. 3 to 6 hours (4.3)
- **OPS-14** (P2, also BE-42, SEC-32, CMP-14, MKT-13, LEG-27, AI-08): README, runbook, security policy and settings example contain wrong statements. 5 to 10 hours (16)
- **OPS-16** (P3): Settings are not checked at start, and the lists of settings disagree. 2 to 3 hours (3.3)

**Until 3 April: 6 to 12 hours**

- **BE-09** (P1, also DB-11, OPS-09, QA-17): Nothing runs by itself: listings, reservations and hand-offs never expire. 6 to 12 hours (12)

**Later in 2027: 10 to 20 hours**

- **OPS-17** (P2, details private): No spending limits and no cost alerts for paid services. 3 to 6 hours, before the app opens for all members (14.5)
- **BE-36** (P2, also OPS-20): Calls to outside services have no time limit and no second try, and errors go nowhere. 6 to 12 hours (13.2)
- **OPS-19** (P3): The product depends on two companies for everything, and leaving is not prepared. 1 to 2 hours (15)

## 19. What could not be checked

| Point | What is missing |
|---|---|
| Kind of the database keys, own mail sender, Site URL, second factor, who can enter which account, bills | List 0 of [20](20-LAUNCH-CHECKLIST.md) |
| An outside uptime check, domain and mailboxes | Your answer |
| The three workflow files at GitHub | A test project and real accounts. The files were checked for form and against the documentation, their main parts ran in the local copy |
| Restore of a hosted project, timers, file storage, live updates, a migration that stops in the middle | A second Supabase project |
| Real mails, SMS, push, WhatsApp, card payments, flight data | Accounts at the providers |
| Real waiting time between Washington and Ireland | A measurement on the live site |
| Two limits of Vercel: time for one call, and the plan with Skew Protection | The official pages could not be opened |

## 20. Sources

All pages, by subject: [sources of this document](appendix/12-SOURCES.md).
