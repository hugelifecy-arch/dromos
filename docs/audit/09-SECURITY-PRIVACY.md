# 09 Security, privacy and trust

Who gets in, who may see what, what must be repaired, and what do you do when something goes wrong? State: 24 December 2026. Evidence: the code (version 4684151), the structure of the live database, tests in a local copy with invented data.

**This document may be public.** It says what must be repaired and why, not how a gap could be misused. The exact places, the proofs and the repair scripts are in a private annex for the founder and the developer.

## In short

1. **State.** The foundation is sound. A specialised company handles passwords and sign-in, and no key or password was found in the public history of the code. But the access rules are not finished. An access rule is a sentence inside the database that decides who may read or change what. These rules are the real lock of this product. They must be tightened before the first real driver registers.
2. **What you do now, one to two hours** ([20, list 0](20-LAUNCH-CHECKLIST.md)). Make the repository (the code at GitHub) private. Protect your mailbox, GitHub, Supabase (database) and Vercel (hosting) with a second factor, a code from an app on your phone. It costs nothing. Whoever gets into one of these accounts has everything. At Vercel also switch off the use of your content for training artificial intelligence. Doing it later protects less (reason: [10, chapter 9](10-COMPLIANCE.md)).
3. **What the developer does by 10 January.** Save a copy of the database, then install the first package of access rules (chapter 1). The repair is written and tested, not installed. In our copy 1,638 checks show: nobody can do more than planned. The new listing model passes 346 of 346 steps.
4. **Is somebody harmed today? No.** The live system holds one account, no approved driver, no licence photo, no passenger and no payment (**Verified**). We saw no sign of misuse. But nothing is recorded, so nobody could prove it either.
5. **Strangers come later.** In the full order the repaired version comes in mid February at the earliest, only for 5 to 10 drivers whom you know, later up to 15. All members come from the end of April to mid June, in the small order about the end of July.
6. **"Verified" must mean something.** The start page says that every member is checked. In truth no paper has an end date, nobody can be suspended, and the paid plan switches the badge on (LEG-05, SEC-38, SEC-25).
7. **You cannot react yet.** There is no record of decisions, no alert and no address for reports (SEC-30, SEC-31). A plan for an incident is ready to print (chapter 9).
8. **Reputation starts with counts:** "40 jobs done, 1 cancelled late". No badge for money (chapter 4).
9. **Target: contact data only inside an agreed job.** Phone, car and plate of the other driver stay visible until 14 days after the journey. Name and phone of the passenger disappear 24 hours after it (4.7).
10. **Who must still read this:** a lawyer (papers, periods, reports to the authority), an experienced developer (every database file), a native speaker (the Greek texts).

## Where your brief is answered

- Papers, approval, statuses, end dates, suspension, double accounts, reports, blocking, no-shows, cancellations, disputes: **3.1**
- Badge, job count, percentages, response time, conduct, reviews, appeal: **4.2**
- Unfair reviews, manipulation, discrimination: **4.4, 4.5**
- What is public in the network, what is private: **4.7**
- Sign-in, passwords, account recovery, second factor, sessions, cookies: **6.1 to 6.4**
- Administrators, separate roles, who owns which data: **5, 6.5**
- Server addresses (API), access rules of the database: **6.6, 6.7, 6.19**
- Private documents: **6.8**
- Headers, keys, settings, logs, encryption, packages: **6.11 to 6.16**
- Backup, readiness for an incident, data leak: **6.18, 9**
- OWASP, tests with invented accounts: **2.4, 2.1**
- Privacy law (grounds, notices, cookies, transfers, contracts): [10, chapter 9](10-COMPLIANCE.md)
- Privacy in the product: papers **3.2**, numbers that sort people **4.6**, passenger data and location **4.7**, companies, closing an account, download, periods **7**

## 1. Order of work

Dates and hours: [17](17-DEVELOPMENT-ROADMAP.md). The table shows the full order. In the small order only step 1 and the update of the packages come before gate 3 ([plan, chapter 6](IMPLEMENTATION-PLAN.md)).

| Step | Until | What | Findings |
|---|---|---|---|
| 1 | 10 January 2027 | **You, today:** AI training off at Vercel, repository private, second factor on all accounts. **Developer:** copy of the database and nightly backup, first package of access rules, service addresses refuse by default, badge apart from the plan, check of the keys. By 18 January at the latest: Sign Out | OPS-07, LEG-25, SEC-04, 07, 11, 14, 25, BE-06, BE-23, OPS-06, OPS-21 |
| 2 | 17 January | Updates of the packages (ready-made software parts from other people). Small security release, its patch (a small change of the code) is tested. Protection against published keys | OPS-13, SEC-17, 18, 21, 34, 39, 42, 43, FE-23, OPS-18 |
| 3 | Mid February, before known drivers use the app | The repair with its own access rules (private annex). Licence photos, live updates, alerts, less data for outside companies, no price limits. Next main version of the framework (6.16). **You:** papers for data protection and incident plan, one page each | SEC-01, 03, 15, 16, 27, 37, OPS-10, LEG-02, FE-09, LEG-19 |
| 4 | 4 March | True SECURITY.md. These papers complete and approved | OPS-14, LEG-19 |
| 5 | 3 April | New listing model: passenger data apart, protected jobs, reviews only after a job. Clear error texts | SEC-02, 06, 10, 26 |
| 6 | Before the app opens for all members, end of April to mid June, in the small order about end of July | Papers with end dates, suspension, reports, blocking, log of decisions, lost password, second factor in the app, limits, incident plan | BE-05, FIX-06, SEC-20, 22, 30, 31, 38 |
| 7 | Before the commercial launch | Closing an account, download, deletion by age, hand-over, tax export, sign-up text | LEG-13, SEC-12, 35, 36 |
| 8 | Only before the function is switched on | Hotels, message bot, price offers | SEC-08, 13, 24, 33 |

**What the first package does.** It repairs the most important points at once and needs no new version of the app. Smaller points stay open until step 5. The list is in the private annex, and the new model closes them (tested). They are the reason why only known drivers use the app before.

**Labels:** see the [master report](MASTER-AUDIT-REPORT.md). **Verified** means: we ran it, or read it in the code or in the live structure.

## 2. The overall picture

### 2.1 How it was tested

All tests ran in a local copy with exactly the production structure (406 of 406 objects and 98 of 98 access rules identical). The live site was not tested. **Verified:**

- **Permissions.** 182 attempts to read, add, change or delete something, each as nine kinds of user: visitor, person without a licence, three drivers with different roles in a job, three hotel accounts, administrator. With the repair nobody can do more than planned in 1,638 checks.
- **New listing model.** Nothing is more open than wanted. 346 of 346 steps in the life of a job pass, from publishing to closing the account, and 30 of 30 through the data interface.
- **Two people at once.** 37 kinds of races, 20 rounds each: always the right result, no error.
- **Second look.** Two reviewers tried to misuse the copy. The first found eight gaps, the last one 33 weak points, 15 of them serious. All are closed in the files or stand as a step in the private annex.
- **Server addresses and pages.** 30 methods in 23 files under `/api`, called as six kinds of user, and 29 of 34 pages under `/app` and `/admin`. Every one that needs a person refuses visitors. Every administrator address refuses everybody else.
- **Sign-in and input.** Sign up, sign in, sign out, renewed and invented sessions, 15 kinds of strange values: results in 6.1 to 6.7.
- **Keys** (passwords between programs). 335 file versions in 72 saved states of the code, 18 patterns, and the built files for the browser: none found.

Every package was installed and taken back, with no difference to the state before. The app of today ran on the first package as before: 39 pages, 27 kinds of saving, 30 server addresses. It differs only where a gap was closed on purpose. The author and the second AI reviewer of this audit are AI assistants. So an experienced developer must read every database file before it is installed.

### 2.2 One common cause

The most important findings have one common cause (**Observation**): the access rules were written page by page, not person by person. So they are repaired together, not one by one.

### 2.3 What is good

All **Verified**.

- **Passwords** go straight to the sign-in service. The app stores none.
- **All 40 tables of DROMOS** have access rules switched on.
- **Nobody can become administrator**, change settings, tariff, plan or payment, or open the licence record or licence photo of another person. Tested with all nine kinds of user.
- **15 of 23 server files ask the sign-in service again** who is calling. Two hotel files use a shared helper, the other six are for everybody or for machines.
- **Status and owner of a new listing** are set by the server. What the browser sends is ignored.
- **Messages of payment and message companies carry a signature**, compared in a safe way (`jcc/signature.ts:90`, `whatsapp/twilio-signature.ts:40`).
- **Card numbers never reach the app.** Both payment companies show their own page.
- **The server key** is used in nine server files and in no file for the browser.
- **The app does not follow anybody.** No location, no advertising or counting service, only the cookies of the sign-in.

### 2.4 OWASP Top 10

OWASP publishes the best-known list of security problems of web applications, here the list of 2025 ([owasp.org](https://owasp.org/Top10/2025/)). The state describes the version of today, before the repair.

| No. | Category | State | What we saw, in neutral words | Findings |
|---|---|---|---|---|
| A01 | Broken access control | **Must be repaired first** | Server addresses and administrator area are guarded. Rules in the database need tightening | SEC-01, 02, 06 to 08, 11 to 15, 33, 36, BE-05, BE-23 |
| A02 | Wrong settings | Needs work | No protective headers except the one for encrypted connections. Default rights of the database need an explicit list (6.11, 6.19) | SEC-11, 21, 43, BE-23 |
| A03 | Weak links in the supply chain | Needs work | 13 packages with known weaknesses, no update since April, no check before a release, a second forgotten list of packages in the repository | SEC-34, OPS-13, FE-23, OPS-01 |
| A04 | Encryption faults | Mostly good | All connections are encrypted. The hosts encrypt their storage, according to their documents. The session cookie misses one mark. A document promises extra encryption that does not exist | SEC-42, OPS-14 |
| A05 | Injection | Good, small gaps | No built-up database commands, texts are escaped (code inside them is shown, not run). A few small checks are missing | SEC-39 |
| A06 | Insecure design | **Must be repaired** | The steps of a job, the marks of trust and the limits for requests need a design that also expects dishonest people | SEC-03, 04, 06, 10, 13, 22, 25, LEG-02, BE-01 |
| A07 | Sign-in faults | Needs work | Password rules, a way back for a forgotten password, a second factor and the sign-out are missing or incomplete | SEC-17, 18, 20, 35, 42, BE-06 |
| A08 | Software and data can be changed unseen | Partly good | Payment messages are signed. The repository cannot rebuild the database, and nothing checks a release | BE-23, OPS-02, OPS-01 |
| A09 | No records, no alerts | **Missing** | No record of decisions, no error tracking, no alert, no plan | SEC-30, 31, QA-18, OPS-10 |
| A10 | Errors are handled badly | Needs work | In 150 of 219 places the code never looks at the error that the database returns ([12, chapter 8](12-INFRASTRUCTURE.md)). Some screens report success although nothing was saved. Others show the raw text of the database | SEC-26, BE-03, FE-03 |

### 2.5 Who decides? Three layers

The browser of a driver talks directly to the database, which is normal for this kind of app. So every rule that matters must stand in the database, not only on a page. The target (**Recommendation**): the **screen** helps and decides nothing. The **server** does contact with outside companies, files, request limits and the work of administrators. The **database** decides who may see, who may change and which step may follow, and writes the history itself.

### 2.6 Against whom do we protect?

Against seven kinds of trouble, from the collector of data to a stolen phone. The most likely cause of damage is a mistake of our own. Table: [appendix, list 1](appendix/09-DEVELOPER-TARGETS.md).

## 3. Trust: who is on the platform?

A driver gives a customer to a colleague whom they may never have met. One wrong person can destroy this trust.

### 3.1 What exists today, point by point

"Tested" means: the database part is written and ran in our copy. The screens are missing. A log is a list that the system writes by itself.

| Point of the brief | Today (Verified) | Target (Recommendation) | Findings |
|---|---|---|---|
| Identity | A name is typed in. The e-mail address is confirmed by a link (6.1). The phone number is not confirmed | Phone confirmed by a code. The administrator compares the name with the licence. No copy of an identity card | OPS-11, UX-17 |
| Taxi driver licence | A table and two forms exist. Nothing links to the form with photos, the other one asks for scans by e-mail. Photos do not arrive | One form for everybody, photos only by the protected upload | UX-17, SEC-16, LEG-08 |
| Professional driving permit | Missing. The form asks for a "licence number" and does not say which one | Number and end date of the professional licence, category T, for every person who drives | LEG-05 |
| Vehicle registration | Missing. The plate is typed in | Shown once to compare the plate, not kept | LEG-05 |
| Taxi papers of the car | Missing | Road use licence (ΑΟΧ), see 3.2 | LEG-05 |
| Insurance | Missing | Company and end date for every car | LEG-05 |
| End dates | Missing | Every paper has one. It must be valid until the end of the trip (3.5) | LEG-05 |
| Approval by an administrator | A page exists. On the live structure approving fails. Nobody sees who decided, and no photo has to be opened first | Decision, badge, message and log entry in one step (3.4). **Tested** | BE-08, UX-55, SEC-30 |
| Second check later | Missing | Before every end date, and after every change of number or car (3.5) | LEG-05 |
| Suspended accounts | Missing. No column, no button | With reason, start, end and a way to object (3.6, 3.9). **Tested** | SEC-38 |
| Double accounts | Possible, and nobody is told | One licence number and one phone number for one person (3.7). Partly **tested** | DB-09 |
| Reporting a member | A table and an administrator page, but no "Report" button | Button on listing, profile, message and job (3.8) | SEC-38, LEG-20 |
| Blocking a member | Missing | Both no longer see each other's listings (3.8). **Tested** | SEC-38 |
| No-shows | Missing | Report, answer of the other side, decision (3.8). **Tested** | QA-18 |
| Cancellations | Only the word "cancelled". Not who, when and why | Every cancellation with the hours before the start. **Tested** | QA-18 |
| Completed transfers | Two counters that no code changes | Counted from finished jobs of the last 24 months. **Tested** | DB-32 |
| Disputes | Only the word "disputed" | Fixed reason, 24 hours to answer, decision with a note (3.8). **Tested** | QA-18, BE-34 |

Three texts of the app must go until this works. The start page says "Every member is a licensed Cyprus taxi driver, verified before activation" (`src/app/page.tsx:7`). The paid plan promises a "Verified badge" (`upgrade/page.tsx:45`) or "Verified profile badge" (`pricing/page.tsx:44`). The page for the licence asks for scans by e-mail (LEG-08).

### 3.2 Which papers, and what we keep

Legal reasons: [10, chapters 1, 7 and 9](10-COMPLIANCE.md). A lawyer must confirm the list (**Needs legal advice**).

| Paper | What the administrator compares | What stays after the decision |
|---|---|---|
| Professional licence, category T, of the person | Name, number, end date. At the start also the person, face to face | Number, end date, result, who checked, when |
| Road use licence of the car (ΑΟΧ) | Number and plate against the public list of the Road Transport Department (urban taxis). Class, base area, holder | Number, class, base area, holder, end date |
| Insurance certificate | Plate, transport of passengers for money, end date | Company, end date |
| Vehicle registration, for a new car | Only the plate | Nothing |

- **The driver is often not the holder of the taxi licence.** Almost half of the licences are rented out (reported, [10, chapter 1](10-COMPLIANCE.md)). So one car can have two drivers, and one driver two cars. If somebody else is the holder, the driver types this name and ticks "I am allowed to use this car and this licence".
- **We do not ask for** a copy of the identity card, a criminal record certificate or a face check. As far as we know the authority checks the record for category T. The other two would bring sensitive data without need.
- **Open:** may we use the public list, and can a category T licence be checked anywhere? Question B7 in [10, chapter 22](10-COMPLIANCE.md).
- **Classes:** the law has three, urban, rural and intercity (reported, [10, chapter 1](10-COMPLIANCE.md)). The form also offers "tourist" and "minibus" (`src/lib/constants/locations.ts:56`, LEG-05).
- **Photos** are deleted 7 days after the decision, at the latest 30 days after the upload.
- **Text of the badge:** "Licence checked on 12 January 2027, valid until 30 September 2029". Never "approved by the Ministry".

### 3.3 The way of a new driver

| State | How you get there | What the person sees and can do |
|---|---|---|
| Registered | Phone confirmed (at first: e-mail) | Own data, own usual routes, an example of the board without real people. Send the application |
| Waiting | Form and photos sent, or licence number or car changed | "We answer within one working day". Correct the application, send a better photo |
| Refused | Administrator, reason from a list | The reason. Apply again or object |
| Approved | Administrator | Everything |
| Paper ended | The last day of a paper is over | Own data, jobs and messages, and which paper is missing. Not publish, accept, take over or start |
| Suspended | Administrator, with a reason | The same, with the reason and the end. Cancel own jobs, report a problem, object |
| Closed | The driver leaves | Nothing. Register again, after the administrator has freed the licence number |

One function in the database answers "may this person work?" for board, form, message bot and administrator area. It gives one of four reasons: not signed in, suspended, licence not approved, paper missing or ended (**Verified** in our copy).

### 3.4 Checking one application

About five minutes when the photos are good. The eight steps and the seven reasons for a refusal are in the [appendix](appendix/09-CHECKLISTS.md).

**What was checked is what counts (tested).** Nobody can be approved before the application was opened. If the driver changes name, number or car while the administrator is reading, the approval is refused until the page is loaded again. After the approval only an administrator corrects the name next to the badge, with a line in the log.

**Own interest.** The founder works in the same trade ([10, chapter 16](10-COMPLIANCE.md)). So a second person reads every refusal of a direct competitor, and decides when your own agency is part of a dispute. The reason is always stored.

### 3.5 End dates and later checks

- **30, 14 and 3 days before the end** the driver gets a message with a button for the new paper.
- **The new paper waits for a check.** The old one counts until its last day, so nobody loses a day by being early (tested).
- **A trip would end after the last day of a paper:** publishing and accepting are refused, with the reason (tested).
- **The last day is over:** the badge goes within 15 minutes, and the driver's open listings leave the board (tested).
- **The state suspends a licence.** According to our sources this can happen from one day to the next since April 2026 ([10, chapter 1](10-COMPLIANCE.md)). The member must report it within 24 hours. The administrator suspends the account and gets the list of the agreed jobs.
- **Once a year** one tap: "Are phone, car and licence still right?" **Every three months** 5 percent of the members, chosen by chance, are compared with the public list again.

The reminders and the checks of the last point are not written yet.

### 3.6 Suspension

| Kind | Examples | Who decides | How long |
|---|---|---|---|
| Pause by the system | A paper has ended | The end date | Until the new paper is checked |
| Suspension at once | Doubt about the licence, danger for passengers, threats, misuse of passenger data, second account to avoid a suspension | Administrator, then both sides are heard | Until the decision, 14 days at most |
| Suspension after hearing | Repeated no-shows, agreed amounts never paid, insults after a warning | Administrator, after the person had 7 days to answer | 7, 30 or 90 days |
| End of the membership | False papers, a severe case, or a second suspension of 90 days | Founder, after a second person has looked | For good. The licence number stays blocked for three years |

**What happens in that moment (tested):** the badge goes, and open listings return to "draft". The administrator gets the list of the agreed jobs and finds a solution for each one. It works at the next tap, because the database asks every time.

**Never a reason:** refusing jobs, few jobs, being a competitor, a complaint without proof, criticism of DROMOS, origin or language.

### 3.7 Double accounts

- **Same number of the professional licence:** the second application is refused, with the address of the support. Spaces, signs, small letters and Greek or Latin letters that look the same do not help (tested).
- **Same confirmed phone number:** one number for one account, as soon as codes by SMS exist.
- **Same car:** normal, two drivers share a taxi. The administrator sees a hint before the decision (tested).
- **Number of a suspended person, or of a former member who did jobs:** it stays reserved for three years, the administrator decides (tested).
- **Same device or network address:** we do not collect it for this purpose. It is weak and hard to explain.

If a stranger types the number of a real driver first, the refusal of this application frees the number again (tested).

### 3.8 Reports, blocking, problems with a job

**Report** (**Recommendation**). The member chooses a reason, writes one sentence and gets "We have your report" with a number at once. In case of danger or doubt about a licence, the administrator pauses the account within hours. The other side has 24 hours to answer for a job, 7 days for everything else. The decision with reasons goes to both within 48 hours after the answer. Either side may object for 14 days. The report is deleted 12 months after it was closed.

**Reasons to choose from:** no valid licence or wrong data, did not come, agreed amount not paid, passenger data misused, insult or threat, discrimination, forbidden content, fault in the app.

**Blocking.** Both members no longer see each other's listings, cannot take each other's jobs and cannot write to each other. Only an agreed job goes on, with its messages, until it is finished. Nobody is told, and it changes no number (tested).

**Problem with a job** ([07, chapter 8.10](07-BACKEND-AUDIT.md)). A no-show can be reported from 15 minutes to 24 hours after the agreed time, every other problem until 7 days after the journey. The other side has 24 hours to answer. The administrator closes with "completed", "cancelled" or "no-show" and a note (tested). DROMOS decides about the record, not about money.

### 3.9 Objection

- Within 14 days, free, with one button, in Greek or English. Answer within 7 days with reasons.
- **A person** reads it again, if possible not the same one who decided. With one administrator only: name one outside person now, who is neither a competitor nor a relative.
- If the decision was wrong, the entry disappears and the person gets a message that says so.
- A suspension at once stays until then. Every other measure waits for the answer.
- Everything is stored in the log. Our reading: this is also a legal duty (LEG-20, **Needs legal advice**).

### 3.10 Texts for the driver

Five messages in English and Greek, from "application arrived" to "suspended": [appendix](appendix/09-DRIVER-TEXTS.md).

### 3.11 How much time does it take?

**Assumption:** a new driver takes 15 minutes with questions, a renewed paper 5, a problem with a job 30. Later questions take 3 minutes for each driver a month. Each driver renews 1.4 papers a year (insurance every year, two licences every five years). One in 100 agreed jobs has a problem. Drivers and jobs: shared assumptions of the audit ([12, chapter 14](12-INFRASTRUCTURE.md)).

| Hours per month | 50 active drivers | 250 | 1,000 |
|---|---:|---:|---:|
| New applications (15, 30, 60) | 3.8 | 7.5 | 15.0 |
| Renewed papers (6, 29, 117) | 0.5 | 2.4 | 9.7 |
| Problems with a job (0.5, 7, 54) | 0.3 | 3.5 | 27.0 |
| Weekly and monthly look | 1.2 | 1.2 | 1.2 |
| Questions by phone and message | 2.5 | 12.5 | 50.0 |
| **Together** (from the unrounded values) | **8.2** | **27.2** | **102.9** |

So one person can do it next to other work up to about 250 active drivers. With 1,000 a second person is needed, role "support" (6.5).

## 4. Reputation: fair numbers instead of stars alone

### 4.1 Four principles

1. **Facts before opinions.** "40 jobs done, 1 cancelled late" says more than "4.8 stars" when 50 colleagues know each other.
2. **Small numbers stay counts.** One cancellation in three jobs is not "33 percent unreliable".
3. **No number decides alone** about a person. A machine may sort, a person decides about refusal and suspension.
4. **Everybody sees their own record,** with the jobs behind every number, and can object to each entry.

### 4.2 The parts of the brief

"Tested" means: the calculation is written and ran with invented members in our copy. Counts cover the last 24 months.

| Part | What other members see | How it is calculated | From when |
|---|---|---|---|
| Verified badge | "Licence checked on ..., valid until ..." | Follows the licence and the papers. Never a plan or a payment (SEC-25). Tested | First day |
| Completed jobs | "40 jobs done, with 8 colleagues" | Finished jobs as driver or as job giver. Jobs that the system closed do not count. Tested | First job |
| Reliability percentage | "98 % of agreed jobs kept" | Kept jobs / all jobs that this person kept, cancelled within 24 hours, or missed. Tested, switched off | 10 agreed jobs with 5 different partners, and only after the owner switched it on (4.6) |
| Cancellation percentage | "2 % cancelled within the last 24 hours" | Same base. Cancellations 24 hours or more before the start are only a count, no mark. Tested, switched off | Same |
| Response time | "Answers usually within 4 minutes" | The middle value of all answers to requests, so one night does not spoil it. Tested | Fifth answer |
| Professional conduct | "On time: 12 of 12. As agreed: 11 of 12. Polite: 12 of 12" | Three yes or no questions after a job. **Recommendation**, today only stars exist | Five different partners |
| Reviews | Stars and one sentence | Only after a finished job between the two. One per side and job, within 14 days. Hidden until both have written or the 14 days are over. Tested | Average from five different reviewers |
| Appeal | "This entry is under review" | Button "This is wrong" at every entry, 14 days, a person decides, always with a note. Tested | First day |

**At the start counts are enough.** In a small network everybody guesses who wrote a review. Let members write from the first job, and show stars later, for example after six months.

### 4.3 One number for sorting

The order of the list uses one internal number, from [07, chapter 8.11](07-BACKEND-AUDIT.md):

`reliability = (kept + 3.5) / (kept + late + 3 x no-shows + 5)`

- **Kept:** finished jobs. **Late:** cancelled less than 3 hours before the start. A cancellation 3 to 24 hours before counts half. 24 hours or more: no mark.
- **New members start at 0.70,** so nobody is shut out for being new. Good jobs with fewer than three different partners do not lift the number above 0.70.
- **A no-show counts only** after a decision of the administrator, or after 14 days without an objection.

Calculated by the database (**Verified**, invented members): 40 jobs and 1 cancelled 5 hours before the start give 0.96. 10 jobs and 1 no-show without objection give 0.75. Eight examples: [appendix, list 10](appendix/09-DEVELOPER-TARGETS.md).

**Never a mark:** refused or ignored requests, a reservation that ran out, a job handed on correctly, a job the system closed. Nor is a mistake that was corrected within 10 minutes and more than 2 hours before the start. For the job giver also a cancelled flight and a customer who did not agree, three times in 90 days. After that a person decides. A decision of the administrator always wins, for example after a breakdown with proof.

### 4.4 Protection against tricks

In bold the trick, after it the protection.

- **Two friends exchange invented jobs.** Three partners are needed for a good number, five for percentages. The administrator sees a list of unusual pairs: many jobs together, accepted very fast, or the same car or phone. The exact limits are only in the private annex. Tested.
- **A second account of the same person.** One licence number (tested), one phone. Nobody can take their own listing (tested).
- **"You give me five stars, I give you five".** Both reviews are hidden until both are written. Tested.
- **Threat with a bad review.** Stars appear only from five different people. A review can be reported. Tested, the button is missing.
- **A false no-show report.** The other side answers, a person decides (tested). A proven false report goes into the record of its writer.
- **Cancel in the app, drive outside it.** Pairs who often cancel after they have exchanged phone numbers come on the list too.
- **Take jobs only to read phone numbers.** After three agreed jobs given back within 24 hours no new job for a while. Tested.
- **Get approved with one name, then use another.** Only an administrator changes the name of a checked member. Tested.
- **Several people against one competitor.** Only a real, finished job gives the right to write. One review per job. Tested.
- **The administrator helps friends or their own company.** Every decision is in the log with a reason (tested). A second person looks at decisions about direct competitors. Jobs of the founder's own company carry a mark.

Not marked as tested means **Recommendation**. A pair on the list is a reason to look, never an automatic punishment.

### 4.5 Protection against unfairness and discrimination

In bold the risk, after it the rule.

- **New members get nothing, or people who refuse are punished.** Start value 0.70, new members are shown like everybody else. Refusing never counts, also not for a wheelchair car that is asked more often.
- **Origin, religion, age, gender or language influence who gets a job.** These things are never shown. The birth date is stored only if the yearly tax report needs it, the rest is not asked. Languages are a skill ("speaks English, Greek, Russian"), shown only if the driver wants it. No filter "without language X".
- **A photo invites prejudice.** It is optional. Without it the app draws the initials.
- **Free text about people.** Reasons for a refusal come from a list: car, time or area does not fit, other. No field for remarks about the person.
- **Personal circles shut others out.** "My colleagues first" for ten minutes at most, then the listing opens for everybody. Never for jobs within three hours ([19](19-FEATURE-BACKLOG.md)).
- **The administrator decides unequally.** Every three months: approvals, refusals and suspensions by base area and by language of the app. A large difference needs an explanation.
- **A review insults.** Fixed reasons to hide it: insult, threat, discrimination, personal data, not about this job. **A bad review is not a reason.** The reviewed person may answer once, 300 characters.

### 4.6 One switch, three positions

The owner changes this in the administrator area. In our copy the setting is ready and stands on the first position.

- **`counts`** (start). Members see counts, badge and answer time. Everybody has 0.70 for sorting. Needed before: a short impact assessment, a written check of the risks for the people ([10, chapter 9](10-COMPLIANCE.md)).
- **`shown`**. Percentages appear for members with enough jobs. Needed before: three months of data, a look at ten real records together with these drivers, text in the privacy notice.
- **`matching`**. The number also sorts jobs and alerts. Needed before: a full impact assessment, an explanation for the driver, a way to a person. Until then the rule "below 0.40 no alerts" of 07 stays off.

### 4.7 Public, for members, private

**Target:** nothing about a person is on the internet or visible to somebody whose papers were not checked. In the network:

| Information | Who sees it |
|---|---|
| Name, licence class, base area, "licence checked, valid until" | Checked members. The list of drivers shows only those who agreed (BE-32) |
| Photo, languages, type of car, seats, child seat, ramp for a wheelchair | Checked members, as far as the driver wants to show it |
| Finished jobs, different partners, cancellations, no-shows, answer time | Checked members, as counts |
| Reviews and stars | Checked members, when both have written |
| Open listing: areas, time, seats, amount | Checked members. A shared link shows only route, day, hour and "still free" or "taken", no amount |
| Phone number. Car and plate of the driver who does the job | The partner of an agreed job until 14 days after the journey, and the administrator |
| Passenger: name, phone, exact address, flight | The driver who does the job, from the agreement until 24 hours after the journey. Longer only if a problem was reported within these 24 hours. The job giver sees their own entry, the administrator only while a problem is open |
| History and amount of an agreed job | Both partners, administrator |
| Messages | The two partners. The administrator only what a member adds to a report |
| The number for sorting (4.3) | The person, administrator |
| E-mail address, birth date, tax number, reason for a refusal or suspension | The person and one administrator. Others only see that the badge is gone |
| Photos of papers | The person and one administrator, each view recorded |
| A report about a member | One administrator. The person learns the content, not who wrote it, unless the job makes it clear |
| Who blocked whom | Only the person who blocks |

These periods belong to the new listing model. There passenger data is hidden after 24 hours and deleted after 30 days. In the version for known drivers the passenger data disappear already when the job is finished.

Not in the tested package yet: a short display name ("first name and first letter"), the licence number for the partner of a job, a log line for every single photo.

**Never stored:** position or contacts of the phone, copies of identity cards, criminal records, card numbers, health data.

## 5. Who owns what, and who may do what

**Recommendation.** The repair and the new model were tested against this list. "Later" is not in them yet, nor are the two administrator roles (6.5). Who reads what: 4.7. The same by role, from visitor to administrator: [appendix, list 13](appendix/09-DEVELOPER-TARGETS.md).

| Record | Belongs to | Who may change it, or do something with it |
|---|---|---|
| Profile, contact data | The person | The person. The e-mail address follows the sign-in service |
| Application, papers | The person sends, the operator decides | Person: a new paper, then the check starts again. Administrator: the decision, with a log entry, and a reason for every refusal and suspension. Nobody: an old decision |
| Open listing | The driver who published it | Checked drivers publish and accept, unless a paper has ended. Only the driver who published it changes it |
| Agreed job | Both partners | Nobody alone. Each change is one step that the database checks. The administrator only closes a reported problem |
| Passenger data | The job giver, in the name of the customer | The job giver |
| Message, review | The writer | Nobody after it is visible. Later: an administrator hides a review for a fixed reason |
| History, log | The operator | Nobody, not even the administrator |
| Hotel order, guest data | The hotel | Staff of this hotel. New staff: only the owner of this hotel or an administrator |
| Tariff, rules, plans, roles | The operator | Role "owner" |

## 6. Review point by point

Exact values and lists for the developer are in the [appendix](appendix/09-DEVELOPER-TARGETS.md).

### 6.1 Sign-in: the design

- **E-mail and password** work, handled by Supabase (**Verified**). Keep.
- **Confirmation of the e-mail address** is switched on. The mails probably reach only the team until our own sender exists (OPS-11). Own sender first, then invite drivers.
- **Google:** a button exists (`auth/login/page.tsx:39-43`). Whether it is configured could not be seen. Hide it until it was tested live.
- **Code by SMS** is missing. Use it to confirm the number once, not for every sign-in. A lost phone or a sold number must not open an account.

### 6.2 Passwords and a lost password (SEC-20, SEC-35)

Today (**Verified**) there is no "Forgot password?" and no page to change the password or the e-mail address (UX-20). A driver who forgets the password is locked out for good. The password rules need to be stricter.

**Target.** At least 10 characters. No rule about special characters, it leads to weak patterns. New passwords are compared with the public list of leaked ones, a setting of the sign-in service. "Forgot password?" sends a link that works once, for one hour. Then all other phones are signed out, and an e-mail says so. A change of e-mail, phone or licence number needs the password again. The sign-up form gives one neutral answer in every case.

### 6.3 Second factor (SEC-20)

Not in the app yet (**Verified**).

- **Administrators: must.** An app on the phone creates the code, not an SMS. The database checks it too: without it the account has no administrator rights at all (tested). Build the two pages first: add the app, type the code. Switch the rule in the database on last, otherwise nobody is administrator any more.
- **Drivers: may.** One tap for urgent jobs matters more.
- **All accounts of the team** at GitHub, Vercel, Supabase, domain and mailbox: must, today. Recovery codes on paper.

### 6.4 Sessions and cookies (SEC-17, SEC-18, SEC-42, BE-06)

A session is the state "this phone is signed in". The browser keeps it in a small text file, the cookie.

- **Today (Verified):** Sign Out leads to an address that does not exist, and the person stays signed in. The cookie lives 400 days and misses the mark "Secure" (only over encrypted connections). The mark against foreign websites ("SameSite=Lax") is set.
- **Ready and tested in a browser:** a Sign Out that ends the session, and the mark "Secure".
- **To do:** "Sign out on all devices". An end after 30 days without use. Administrators sign in again after 12 hours. Stricter checks of the session (SEC-17, details private). Values: [appendix, list 6](appendix/09-DEVELOPER-TARGETS.md).

### 6.5 Administrators and roles (SEC-30, SEC-33)

Today (**Verified**): two role names without any difference in the code, no page to add or remove an administrator, no record of what they do. Target:

- **Both roles, "owner" and "support":** read members, jobs and reports, close a problem, check papers. Every view of a photo is recorded.
- **Suspend:** "owner". In case of danger "support" may do it at once, and "owner" confirms within a day.
- **Only "owner":** change rules, tariff, plans and texts, export lists, add or remove administrators. All of it is recorded. The other administrator gets a message about a new or removed one.
- **One account for each person.** A developer has none on the live system. The founder uses two accounts, one as administrator and one as driver.
- **The log** says who, when, what, about whom, before, after, why. Nobody can change it through the app (tested). If the line cannot be written, the action does not happen.
- **New staff of a hotel** come in by an invitation that they confirm themselves (SEC-33).

### 6.6 Server addresses and pages

All addresses: [07, chapter 6.2](07-BACKEND-AUDIT.md). Who may call which group, the result of the test, and eight rules for every new address: [appendix, lists 2 and 3](appendix/09-DEVELOPER-TARGETS.md). The addresses for payment and message companies and for the timer are not in use on the live system. They need stricter checks before they are switched on (BE-23).

### 6.7 What comes in from outside

Commands inside text (SQL injection) and programs inside text (XSS): good. Values travel separately from the command, and HTML code is stored and shown as text (**Verified**). Still to do: impossible values (BE-15, checks ready), error texts (SEC-26), small checks (SEC-39), one input of the sign-in flow (SEC-18, patch ready). Also one setting (SEC-43, patch ready) and safe start values of the service addresses (BE-23). Dates: chapter 1. Table: [appendix, list 4](appendix/09-DEVELOPER-TARGETS.md).

### 6.8 Files (SEC-15, SEC-16)

Two folders exist, a private one for licence photos and a public one for the community part, for pictures up to 5 MB. Both are empty.

Target:

- **Who may upload:** Everybody only into the own folder, pictures only, 5 MB. The type is checked by the storage, not only by the page.
- **Who may open a licence photo:** Its owner and the administrator. The address works for one hour at most, the page shows it inside, not as a link to copy.
- **What is stored in the database:** The file name, never a full address.
- **Hidden data in pictures:** The phone shrinks the picture before the upload. That removes place and time of the photo.
- **Deletion:** 7 days after the decision, 30 days after the upload at the latest. The driver can delete a photo that is not used. A photo of an application is kept unchanged until then.
- **Record:** Who opened which photo, and when.
- **Viruses:** Pictures are drawn new by the phone, PDF files are not accepted. A scanner is not needed at the start (**Assumption**).

The present rules need correction before the first real photo. Details are private.

### 6.9 Messages from other companies, message bot (BE-23, SEC-24)

Payments, WhatsApp, voice and flight data are not switched on. Ten points must be ticked before one of them starts. Examples: without a secret the address answers "refused". Every event works once. A phone number belongs to an account only after a code was sent to it. [Appendix, list 5](appendix/09-DEVELOPER-TARGETS.md).

### 6.10 Hotels and companies side by side (SEC-08, SEC-21)

- The separation between hotels needs correction before the first hotel joins. With the first package, two hotels saw only their own data in every tested case, the owner and an employee of one of them included.
- The hotel widget, a price form for the website of a hotel, needs a list of allowed websites, empty at the start. Ready and tested: a foreign page shows nothing.
- [10](10-COMPLIANCE.md) recommends to switch the hotel part off until agencies are planned (LEG-16). Then both points can wait.
- Companies and fleets use the same pattern: the member sees only jobs of the own company. A fleet that wants to follow its cars does this under its own responsibility ([10, chapter 9](10-COMPLIANCE.md)).

### 6.11 Headers of the browser (SEC-21)

A header is a hidden line that the server sends with every page. Some tell the browser what it must not do. Today only the one for encrypted connections is set (**Verified**). The patch adds: programs, pictures and connections only from our own site, our own database and the map. No foreign page may show our pages inside itself. No camera, microphone or position for others. Tested with 19 pages in a browser, nothing was refused. Values: [appendix, list 7](appendix/09-DEVELOPER-TARGETS.md).

### 6.12 Keys and settings (SEC-34, OPS-18, OPS-21)

- No key was found in the history (2.1), but nothing prevents a future mistake. GitHub can stop a key before it is stored. This is off, and free only for a public repository. In a private one a free program in the checks does this work, for example gitleaks ([12, chapter 4](12-INFRASTRUCTURE.md)).
- The code reads 28 settings. Secret are the database server key, the keys of Stripe, Twilio, OpenAI, Anthropic, flight data and JCC, and two timer secrets. Everything that begins with `NEXT_PUBLIC_` is visible for everybody, which is correct for these. The example file misses one of them (OPS-16).
- The old kind of database keys ends early in 2027 (reported). Look now whether you still use it (OPS-21). Use the change to give each environment its own keys. Rules and order of a change: [12, chapter 7](12-INFRASTRUCTURE.md).

### 6.13 Logs (SEC-26, SEC-30, SEC-31)

Today (**Verified**): 16 lines in the code write to the console, a technical window. 8 of them do so in the browser of the driver, where nobody looks. Target: four logs, each with a fixed period ([appendix, list 12](appendix/09-DEVELOPER-TARGETS.md)). **Never in a log:** names, phone numbers, e-mail addresses, texts of messages, passwords, keys, whole requests. The log of the tax export needs correction too (SEC-36, details private).

### 6.14 Limits for repeated requests (SEC-22)

**Recommendation.** Every action that costs money or can disturb others gets a limit: sign-in, codes, publishing, accepting, messages, paid services. The counter is written and tested. All eleven limits: [appendix, list 8](appendix/09-DEVELOPER-TARGETS.md).

### 6.15 Encryption

- **On the way** between phone, server and database: encrypted (HTTPS). The host tells browsers to use nothing else (**Verified**, live headers).
- **On the disks** of Supabase and Vercel: encrypted, according to their documents. Not checked by us.
- **Passwords:** only as a value that cannot be calculated back, at the sign-in service.
- **Passenger data, field by field: does not exist,** although `docs/cyprus-taxi-technical-spec.md:336` promises it (OPS-14). We do not recommend it now. It helps only when somebody copies the raw database, and it makes search and restore harder. Own tables, short storage times and a tested restore bring more. Look again above 1,000 drivers.

### 6.16 Packages (OPS-13, FE-23)

13 packages have known weaknesses: 2 critical, 6 high, 4 moderate, 1 low. All can be closed by updates inside the present main versions (**Verified** with the public list, 24 December 2026).

- Update now, together with the ready patch, and repeat all tests.
- Four automatic update proposals were closed at GitHub on 25 December without a merge. That was right: they did not close everything, and one was a new main version. The updates are still missing.
- From then on: high and critical within 7 days, everything else once a month.
- The installed main version of the framework (Next.js 15) gets security updates only until 31 January 2027 (reported, FE-09). Change to version 16.2 or newer by then, at the latest by mid February, in the small order as the first work after gate 3 ([12, chapter 15](12-INFRASTRUCTURE.md)).
- Delete the second list of packages (`package-lock-9.json`) and the helper files (FE-23).

### 6.17 Live updates (SEC-37)

The board and the chat get changes live from the database. Our copy has no such service, so we could not test whether these messages follow the new access rules (**Needs access**: a test project). Until then publish only messages, notices and a small signal "something changed" without content.

### 6.18 Backup and restore

There are no backups, and a restore was never tried (OPS-06, P0). After a mistake or an attack nothing could be brought back. Nightly encrypted copy and rehearsal: [12, chapter 9](12-INFRASTRUCTURE.md). A restored copy must not send messages to real drivers, and it brings back data that was deleted in the meantime. So repeat all deletions after a restore.

### 6.19 How an access rule must look

Nobody gets anything by default (SEC-11). Private data has its own table. Reading goes by rule, changing by a function that checks person, state and papers and writes the history. Every new table brings its rows for the permission test, which runs before every release. All eight rules: [appendix, list 9](appendix/09-DEVELOPER-TARGETS.md).

## 7. Other companies, leaving, download, storage

### 7.1 Who receives personal data

Contracts, places and legal questions: [10, chapter 9](10-COMPLIANCE.md).

| Company | What it receives | What to do |
|---|---|---|
| Supabase, in Ireland | Everything in the database, files, sign-in | Paid plan with copies (OPS-06), second factor, two people with access |
| Vercel | Every request with the network address. The server code runs in the United States | Server code next to the database (PERF-01), AI training off today, paid plan before the first real driver (OPS-07), second factor |
| GitHub | Code only today. **With the nightly backup its computers hold a copy of all driver data for a few minutes** | Private repository, contract. If you do not want this: your own small server for the backup ([12, chapter 9](12-INFRASTRUCTURE.md)) |
| Storage company for the backup, not chosen yet. First choice: Cloudflare R2 | The encrypted copies of 30 nights | Place in the EU, contract, private key never at this company |
| DiceBear, pictures for people without a photo. OpenStreetMap, on one page | The name of the driver, in the address of the picture. The part of the map that is shown | Draw the initials in the app (SEC-27). The map is not needed at the start (OPS-15) |
| Google, sign-in. A button exists, **needs access** for the rest | That this person uses DROMOS. We receive name, e-mail address and a link to a photo | Test it or hide it. Do not load the photo from Google |
| Later: e-mail service (OPS-11), Twilio and WhatsApp, OpenAI, Anthropic, Stripe, JCC, flight data | Addresses, phone numbers, messages, voice, payment data, flight numbers | One after the other, each after the six questions below. No passenger data in mails |

Before a new company receives data, answer the six questions of [checklist 5](appendix/09-CHECKLISTS.md).

### 7.2 Closing an account (LEG-13)

**Today (Verified)** the settings page only opens an e-mail. Deleting a person by hand damages the jobs of others or is refused by the database. So never do that. Until the button exists, a wish to leave is written down. When the agreed jobs are done, the developer closes the account within one month, on your word. In the new listing model they start the function below, delete the stored photos and empty the sign-in record by hand. There is no screen for it yet. The trial version does not have this function. There the developer does it by hand: block the sign-in, empty name, phone, car and papers, keep the jobs and the record.

**Ready and tested.** One function does this in one step, except two things that the developer does by hand: delete the stored photos, and empty the sign-in record with the e-mail address:

- **Open or agreed job as driver or job giver:** Closing is refused until it is finished, cancelled or handed on. The screen shows the list.
- **Own open listings, their passenger data:** They end, the data is deleted.
- **Name, photo, text about the person:** "Former member", no photo, no text.
- **Phone, e-mail address, birth date:** Deleted at once, [10, chapter 9](10-COMPLIANCE.md) allows 30 days. What a yearly tax report needs would stay longer (chapter 13 there, **Needs legal advice**).
- **Papers and photos:** Deleted. Number, class and date of the licence check stay for three years if the person has done a job or was suspended.
- **Car:** Deleted. If a job points to it, an empty entry without the plate stays.
- **Agreed jobs of the past:** They stay for the other driver, with "Former member". Their history stays too, without the name.
- **Messages, texts of reviews:** Text removed. The stars stay.
- **Notices, settings, saved routes, trusted colleagues, blocks, posts, data of the bot:** Deleted.

**Still missing:** the screen, the deletion of the files, and emptying the sign-in record. This last part must run on the server.

**In the app:** one button in the settings, a page that says what goes and what stays, the password once more. A confirmation goes to the old e-mail address.

### 7.3 A driver downloads their data (LEG-13)

Button "Download my data", once a day, after typing the password: one file that a program can read, and one page to print.

- **In it:** profile, cars, papers with their dates, own listings, jobs and messages, reviews given and received. Also their own record with the reason for every number, settings, and decisions about the person.
- **Not in it:** phone numbers of colleagues, passenger data, the name of a person who reported something.

This is not written yet. Until then you answer by hand within one month (reported, [10, chapter 9](10-COMPLIANCE.md)).

### 7.4 How long data stays

Periods and reasons: [10, chapter 9](10-COMPLIANCE.md). The function that deletes what is due: [08, chapter 14](08-DATABASE-AUDIT.md). It was tested on both listing models. Until it runs every night, nothing is ever deleted by age.

## 8. SECURITY.md

**The present file** names nine protections. We compared each one with the code: three are true, two are partly true, four do not match the code. The version table does not fit, and there is no address for a report. Nobody stands behind the promise "answer in 48 hours, repair in 7 days". Replace the whole file (OPS-14).

**The new text** is ready: [appendix](appendix/09-NEW-SECURITY-POLICY.md). Put it online when the contact address in it works and somebody reads it, and when the first package of access rules is installed.

## 9. When something goes wrong: the incident plan

**Today (Verified)** there is no plan, no alert and no address for reports (SEC-31). **The plan is ready, as one file to print: [incident plan](appendix/09-INCIDENT-PLAN.md).** It is for danger to data, accounts or people: who does what, how to stop a leak, which evidence to save, who must be told. It has six cases step by step and three messages in English and Greek. If only the app does not work, use [12, chapter 17](12-INFRASTRUCTURE.md).

**Five rules to know by heart**

1. **Danger for a person: call 112 first.** The app comes later.
2. **You have 72 hours from the moment you notice a data leak** (reported, [10, chapter 9](10-COMPLIANCE.md)). If a report to the Commissioner for Personal Data Protection is needed, it must arrive within this time, even with gaps. The lawyer decides who must be told (**Needs legal advice**).
3. **The first hour.** Write down what you saw (10 minutes). Stop it with the smallest switch that works (10). Save the evidence (20). Make a first estimate and call the lawyer (20). Delete nothing.
4. **The page with the agreed jobs is the last thing to switch off.** A driver who cannot read the pick-up point leaves a passenger on the street.
5. **The founder decides and speaks,** the developer stops and repairs, a second person writes everything down. Find a deputy for the first two before the first real driver joins.

**What should ring.** Eight signals, for example a new administrator, a published key, or more than 20 licence photos opened in one day: [appendix, list 11](appendix/09-DEVELOPER-TARGETS.md).

**One rehearsal before the app opens for all members.** Two hours, with invented data on the test copy. The case: a driver calls, because they can see the phone number of a passenger of somebody else. After 5 minutes you have found the plan and the phone numbers, after 10 the page is off. After 45 you know who could see it, and since when. After 2 hours the texts for the Commissioner and the members are written. Repeat it every six months.

## 10. Checklists

**10.1 Before real drivers.** [20](20-LAUNCH-CHECKLIST.md): list 0 for today, list 1 before the phone trial, list 2 before known drivers use the app, list 3 before the app opens for all members.

**10.2 to 10.4** Before every release, every week to every year, and when somebody leaves: [appendix](appendix/09-CHECKLISTS.md).

### 10.5 An outside test

Before paid passes start, let an outside person or company test the product with a written order, on the test copy, with invented data. Ask two companies for an offer. This audit does not replace it: nobody tried to break into the live system.

## 11. All findings

42 findings: 8 P0 (blocks safe operation), 22 P1 (needed before the commercial launch), 6 P2 (high value), 6 P3 (useful). Evidence, solution and acceptance: [register](FINDINGS-REGISTER.md). Hours are estimates (**Assumption**), together 141 to 268, mostly for screens, texts and tests. In brackets: the old number. A star: details only in the private annex.

**Related findings in other documents, with their own hours:** LEG-12 (passenger data), BE-29, was DB-34 (handing a job on), FE-17 (chat), UX-21 (papers), FE-06, FE-20 and PERF-06 (sign-in). QA-25 (changed phone number), FE-19 (missing addresses), OPS-17 (cost limits), LEG-21 (consent text of the bot), BE-20 (payments). UX-51 (error pages), PERF-05 (live updates), BE-16 (places), OPS-04 (test project).

| ID | Priority | Finding | Hours | Chapter |
|---|---|---|---|---|
| SEC-01 | P0 | Personal contact data of drivers needs tighter access rules * | 3-5 | 4.7 |
| SEC-02 | P0 | Passenger data in listings needs tighter access rules * | 2-4 | 4.7 |
| SEC-03 | P0 | Licence approval needs stronger protection in the database * | 3-5 | 3.4 |
| SEC-04 | P0 | Trust marks on profiles need stronger protection in the database * | 1-2 | 4.2 |
| SEC-06 | P0 | Agreed jobs must be protected against one-sided changes * | 6-12 | 5 |
| SEC-07 | P0 | Conversation membership needs tighter rules * | 2-3 | 5 |
| BE-05 (SEC-05) | P0 | The licence check and the suspension of a driver must be complete before real drivers join * | 10-18 | 3.3 |
| LEG-02 (SEC-41) | P0 | The product cites a law that was not found and calls its own price band "legal" | 6-10 | [10, chapter 17](10-COMPLIANCE.md) |
| SEC-08 | P1 | Separation between hotels must be corrected before the first hotel joins * | 4-8 | 6.10 |
| SEC-10 | P1 | Ratings need a link to a completed job * | 4-8 | 4.2 |
| SEC-11 | P1 | Table privileges are wider than needed * | 2-4 | 6.19 |
| SEC-12 | P1 | The hand-off function needs tighter rules * | 3-6 | 5 |
| SEC-13 | P1 | Price offers and system messages need server-side control * | 3-5 | 5 |
| SEC-14 | P1 | Driver activity data needs tighter access rules * | 1-2 | 4.7 |
| SEC-15 | P1 | File storage rules need correction * | 2-4 | 6.8 |
| SEC-16 | P1 | Handling of licence documents needs correction before real documents are uploaded * | 4-8 | 6.8 |
| SEC-20 | P1 | Sign-in protection needs to be stronger (password rules, reset, second factor) * | 8-14 | 6.2, 6.3 |
| SEC-21 | P1 | No protective headers | 2-4 | 6.11 |
| SEC-22 | P1 | Protection against too many requests must be set up * | 4-8 | 6.14 |
| SEC-24 | P1 | The message bot needs a confirmed phone number and a retention limit * | 8-16 | 6.9 |
| SEC-25 | P1 | The paid plan switches the verified badge on | 1-2 | 4.2 |
| SEC-30 | P1 | No record of what administrators do | 3-6 | 6.5 |
| SEC-31 | P1 | No incident plan, no monitoring, no contact address | 6-12 | 9 |
| SEC-33 | P1 | Adding hotel staff needs a confirmed address * | 2-3 | 6.5 |
| SEC-38 | P1 | No suspension, blocking or useful reporting | 10-20 | 3.6 to 3.8 |
| SEC-43 | P1 | One technical setting needs correction * | 0.5-1 | 6.7 |
| BE-06 (SEC-19) | P1 | Sign Out leads to an address that does not exist, and the driver stays signed in | 1-2 | 6.4 |
| BE-23 (SEC-09, SEC-23) | P1 | Service entry points must refuse by default * | 2-4 | 6.9 |
| LEG-13 (SEC-29) | P1 | Nothing is deleted by age. No download, no self-service deletion. Deletion by hand damages the records of the other driver | 14-26 | 7.2 |
| OPS-13 (SEC-28) | P1 | 13 packages with known weaknesses, two of them rated critical, and no update since April 2026 | 4-10 | 6.16 |
| SEC-17 | P2 | Session checks need a second layer * | 2-3 | 6.4 |
| SEC-18 | P2 | One input of the sign-in flow needs stricter validation * | 0.5-1 | 6.7 |
| SEC-27 | P2 | Names and personal data go to outside services without need or notice | 3-5 | 7.1 |
| SEC-37 | P2 | Live updates were not testable: check that they follow the access rules | 2-4 | 6.17 |
| SEC-42 | P2 | Session cookie without "Secure", valid for 400 days | 0.5-1 | 6.4 |
| OPS-14 (SEC-32) | P2 | README, runbook, security policy and settings example contain wrong statements | 5-10 | 8 |
| SEC-26 | P3 | Raw database messages are shown to users and API callers | 2-4 | 6.7 |
| SEC-34 | P3 | No secret found in the public history, but nothing prevents a future mistake | 1-2 | 6.12 |
| SEC-35 | P3 | One text of the sign-up form needs correction * | 1-2 | 6.2 |
| SEC-36 | P3 | The tax export log is unreliable * | 0.5-1 | 6.13 |
| SEC-39 | P3 | Small input checks need to be added * | 1-2 | 6.7 |
| FE-23 (SEC-40) | P3 | Files that do not belong into a public code repository | 0.5-1 | 6.16 |

## 12. What could not be checked, and what is missing for it

- **Settings of the live sign-in service** (limits, length of a session, allowed return addresses, Google): the dashboard, ten minutes.
- **Real storage for photos, live updates:** a free test project. We tested the rules for files inside the database.
- **Copies made by the provider, firewall of the host, who can enter which account and with a second factor:** access to the accounts.
- **JCC, Stripe, Twilio and flight data with real answers:** test accounts. So far only the code was read and tried in our copy.
- **The app with updated packages,** and whether the published weaknesses of the framework apply at this host: the update (OPS-13), then all tests again.
- **The exact version of the live database** (17.6, our copy runs on 16): one run of the scripts in a test project.
- **The new listing model with screens:** only the database part exists.
- **List of papers, periods, who must be told after a leak:** a lawyer.
- **OWASP list of 2025, official guidelines for passwords:** a look at the pages, which we could not open. The names come from a search result of owasp.org, the values in 6.2 are our own recommendation.
- **The Greek texts:** a native speaker.

No lawyer, no driver and no human developer has checked this document yet.
