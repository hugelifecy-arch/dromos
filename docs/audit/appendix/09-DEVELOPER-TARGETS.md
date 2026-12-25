# Lists and exact values for the developer

*Belongs to [09-SECURITY-PRIVACY.md](../09-SECURITY-PRIVACY.md). State: 24 December 2026, repository commit 4684151. "Tested" means: in a local copy with invented data. Targets are recommendations and not part of the product yet, unless a line says "today". The places of the sensitive findings are only in the private annex.*

| List | Use it for |
|---|---|
| 1. Against whom we protect | Judging whether a new idea opens a door |
| 2. Who may call the server addresses | Checking the groups after every change |
| 3. Rules for every new server address | Writing one |
| 4. What comes in | Input and foreign websites |
| 5. Messages from other companies | Before a payment, message or flight service is switched on |
| 6. Passwords, second factor, sessions, cookies | Settings and the small security release |
| 7. Headers of the browser | The small security release |
| 8. Limits for repeated requests | The limits before strangers join |
| 9. How an access rule must look | Every new table |
| 10. The number for sorting | Checking your calculation against ours |
| 11. What should ring | Alarms for security |
| 12. Logs | What goes in, what never goes in, how long |
| 13. Rights by role | Who may do what, from visitor to administrator |

## 1. Against whom do we protect?

| Who | What they want | What protects | Step ([09, chapter 1](../09-SECURITY-PRIVACY.md)) |
|---|---|---|---|
| Collector of data | Lists of people | Access rules, request limits | Steps 1, 3, 5 and 6 |
| Driver without a licence | Jobs | Check of papers, one number for one person | Steps 1, 3 and 6 |
| Dishonest member | Take a job and not come, take over a customer, invent ratings | History, passenger data only for the partner, reviews only after a job | Step 5 |
| Somebody with a stolen phone or password | Enter as another person | Second factor for administrators, sign out on all devices, notice about a new device | Steps 2 and 6 |
| Former helper | Get in again | One account for each person, keys are changed ([checklist 4](09-CHECKLISTS.md)) | **Needs access**: who has access today |
| Automatic attack programs | Any known weakness | Updates, headers, limits | Steps 2 and 6 |
| We ourselves, by mistake | Nothing. The most likely cause of damage | Backup, test project, check before a release | OPS-01, 04, 06 |

## 2. Who may call the server addresses

All 23 files under `/api` were read and called as six kinds of user.

| Group | Files | Who may call them | Result (Verified) | What remains |
|---|---|---|---|---|
| Drivers | `empty-legs`, `driver-verification`, `trusted-drivers`, `flight-matches`, `flights/check`, `handoff/propose`, `handoff/[proposalId]`, `tax/export`, `heatmap`, `subscription/create-checkout`, `subscription/cancel`, `payments/jcc/checkout` | Signed-in drivers | Visitors are refused. Card payment answers "switched off" to everybody | `heatmap` always fails (BE-26, was DB-13) |
| Administrators | `admin/tenants`, `admin/tenants/[id]/members` | Administrators | Visitors 401, everybody else 403 | Log (SEC-30) |
| Hotels | `concierge/bookings`, `concierge/matching-legs`, `concierge/tenants` | Staff of the hotel | Everybody is refused today, also the staff, because an access rule stops with an error (BE-03). With the first package the staff can read again, others stay out | SEC-08 |
| Everybody | `concierge/quote` | Everybody, on purpose | Gives a calculated price, no data about people | [10](../10-COMPLIANCE.md) recommends to switch it off (LEG-16) |
| Machines | `flights/poll`, `handoff/expire-stale`, `whatsapp/webhook`, `payments/jcc/callback`, `subscription/webhook` | Payment and message companies, timer | Not in use on the live system | Stricter checks before they are switched on (BE-23) |

Pages: 29 of 34 addresses under `/app` and `/admin` were opened, the other five stand behind the same guard. Visitors land on the sign-in page, other people who open `/admin` on the news page. The three hotel pages open as an empty frame, because the server refuses the data. They should send visitors to the sign-in page too.

## 3. Rules for every new server address

1. Ask the sign-in service who is calling (`auth.getUser()`), never trust the cookie alone.
2. Check every value: type, length, allowed list, date in the future. Refuse unknown fields.
3. Take owner, status and price rules from the server, never from the browser.
4. Use the rights of the caller. The server key only in functions that work for machines or administrators, and only after they have checked the caller.
5. Look at the error part of every answer, and at the number of changed rows.
6. Answer with a short code, for example `approval_required`. The screen makes the sentence in the language of the driver.
7. Count the requests (list 8).
8. Write one test for "visitor", "wrong person" and "right person".

## 4. What comes in: input and foreign websites

| Subject | State | What we tried (Verified) | What to do |
|---|---|---|---|
| Commands inside text (SQL injection) | Good | Read all 219 database calls: values travel separately from the command. One small correction is open (SEC-39) | Keep. Never build a command out of text |
| Programs inside text (XSS) | Good | HTML code as a place name is stored and shown as text. No function that writes raw HTML is used | Keep. The content policy (list 7) is the second lock |
| Foreign website uses the session of a driver (CSRF) | Acceptable | The cookie mark "SameSite=Lax" stops this in the browser | Second layer: a check of the origin for all addresses that change something. One small helper |
| What the server loads from outside | Needs work before the integrations start | Read in the code | BE-23, details private |
| Inputs of the sign-in flow | One input needs stricter validation | Seven values tried with the ready patch, all handled correctly | SEC-18, patch ready |
| Impossible values | Needs work | Accepted today: departure in the past, 7 passengers with 2 seats, the same place twice. Refused: price of zero or less, wrong date, 99 seats | BE-15, checks ready |
| Small input checks | Small gaps | Read in the code, one point tried in a private copy | SEC-39, details private |
| Error texts | Needs work | Texts of the database reach the screen | SEC-26 |
| Text for artificial intelligence | Good design, not in use | Only listed fields are taken over, the driver confirms | Remove phone numbers before sending ([10, chapter 9](../10-COMPLIANCE.md)) |

## 5. Messages from other companies, message bot (BE-23, SEC-24)

Payments, WhatsApp, voice and flight data are not switched on. Before one of them starts:

- [ ] Without a secret the address answers "refused". This is tested with an automatic test.
- [ ] The signature is checked before anything is read or stored.
- [ ] Every event has a number and works once. The same event a second time changes nothing.
- [ ] Amount, currency and order are compared with our own record before a plan is changed.
- [ ] If the event could not be stored, the answer is an error, so that the company sends it again.
- [ ] Media are loaded only from the hosts of the provider, and only up to 5 MB.
- [ ] A phone number belongs to an account only after a code was sent to it. A new number in the profile ends the old link.
- [ ] The bot asks the same question as the app: may this person work?
- [ ] Before the driver has agreed, nothing is stored. After "delete" everything is deleted.
- [ ] A daily limit per driver and in total, with an alarm (OPS-17).

## 6. Passwords, second factor, sessions, cookies

**Passwords (SEC-20).** At least 10 characters, no rule about special characters. The field accepts the clipboard and password managers, and has an eye button. New passwords are compared with the public list of leaked passwords, a setting of the sign-in service. "Forgot password?" by a link in the e-mail, valid for one hour, once. When e-mail, phone or licence number change: ask for the password again, and send a message to the old e-mail address.

**Sign-in with Google.** People who come in this way must also see the licence form.

**Second factor for administrators (SEC-20), tested.** With the password only, 46 of 46 questions of an administrator to the database got no answer. With the second factor members, licence records, reports, plans and hotels were readable again.

| Point | Today (Verified) | Target |
|---|---|---|
| Sign out | The button leads to an address that does not exist (404). The person stays signed in | Ready and tested in a browser: the session ends, no session cookie is left |
| Sign out on all devices | Missing in the app. The service can do it. Another phone then loses access at the next renewal, with the standard setting after one hour at the latest | Button in the settings. Also after a new password and after a suspension |
| Mark "Secure" (only over encrypted connections) | Missing | Ready and tested |
| Mark "SameSite=Lax" (not sent by foreign websites) | Set | Keep |
| Mark "HttpOnly" (not readable by programs on the page) | Not set. The library needs to read the cookie in the browser | Not possible with this design. So foreign programs must be kept out of the page (list 7) |
| Lifetime | 400 days. The library writes this value, the app cannot change it | Setting at the sign-in service: ends after 30 days without use (**Needs access**: whether the plan contains it). Administrators: the app asks again after 12 hours |
| Check of the session on pages | Exists | Stricter (SEC-17, details private). First part ready |

## 7. Headers of the browser (SEC-21)

| Header | Today | Target, tested with 19 pages in a browser, nothing was refused |
|---|---|---|
| `Strict-Transport-Security` (only encrypted connections) | Set by the host | Keep |
| `Content-Security-Policy` (which programs, pictures and connections a page may use) | Missing | Own site, own database, map tiles. No foreign program. Inline scripts of the framework are still allowed, a stricter version is a later step |
| `frame-ancestors`, `X-Frame-Options` (may another page show this page inside itself?) | Missing | Nobody. For the widget: the list of hotels |
| `X-Content-Type-Options: nosniff` | Missing | Set |
| `Referrer-Policy: strict-origin-when-cross-origin` | Missing | Set, so that addresses inside the app do not travel to other sites |
| `Permissions-Policy` (camera, microphone, position) | Missing | Only our own site, everything else off |
| `X-Powered-By` | Names the framework | Off |

After the change open every page once on the test copy, with the live settings. Map tiles and live updates could not be tested in our copy.

## 8. Limits for repeated requests (SEC-22)

**Recommendation.** The counter is written and tested: 40 requests at the same moment with a limit of 10 let exactly 10 through, and 10,000 counts take 0.16 seconds. Two limits work in the database itself, because the app writes messages and listings there directly: in our copy message 31 in one minute and listing 31 in one hour are refused.

| Action | Limit | Where |
|---|---|---|
| Sign in | 10 wrong tries in 15 minutes for one account, then wait 15 minutes. A picture puzzle (captcha) after 5 | Sign-in service |
| Lost password, confirmation mail | 3 per hour and address | Sign-in service |
| Code by SMS | 3 per number and hour, at the start only numbers of Cyprus, 200 per day in total | Server |
| Publish | 30 per driver and hour. **Written and tested** for today's table, for the new model on the server | Database, server |
| Accept | 20 per driver and minute | Database |
| Give back an agreed job | 3 in 24 hours, then no new job until the oldest one is a day old. **Written and tested** | Database |
| Messages | 30 per person and minute. **Written and tested** | Database |
| Price question of the widget | 30 per network address and 10 minutes | Firewall of the host, or server |
| Flight question | 10 per driver and hour | Server |
| Voice and artificial intelligence | 20 per driver and day, and a daily sum for all | Server |
| Reports | 10 per member and day | Database |

Visitors who only want to disturb are better stopped by the firewall of the host than by our own code.

## 9. How an access rule must look

These are the rules behind the repair. Keep them for everything new.

1. Nobody gets anything by default. Rights are given by name: this table, this column, this kind of user.
2. Visitors get no table with people in it.
3. Private data has its own table. Then one simple sentence protects it.
4. Reading by rule, changing by function. The function checks person, state and papers, locks the row, writes the history and reports what it did.
5. A rule never asks its own table. It calls a small helper that nobody outside can call.
6. A rule for writing says what the row may look like before **and** after the change.
7. A rule names whom it is for. "Everybody" is written only for the three public lists.
8. Every new table brings its rows for the permission test. The test runs before every release. The 1,638 questions take less than a second (measured in our copy).

## 10. The number for sorting: eight examples

`reliability = (kept + 3.5) / (kept + late + 3 x no-shows + 5)`

Calculated by the database (**Verified**, invented members). The rules are in [09, section 4.3](../09-SECURITY-PRIVACY.md).

| History | Kept | Within 24 hours cancelled | Number |
|---|---|---|---|
| 40 jobs, 1 cancelled 5 hours before the start | 98 % | 2 % | 0.96 |
| 18 jobs, 2 cancelled 1 hour before the start, 1 no-show | 86 % | 10 % | 0.77 |
| 3 jobs with 3 colleagues | Too few | Too few | 0.81 |
| 30 jobs, all with the same partner | Too few partners | Too few partners | 0.70 |
| 12 jobs, 1 late cancellation, excused by the administrator (breakdown with proof) | 100 % | 0 % | 0.91 |
| 10 jobs, 1 no-show, nobody objected for 14 days | 91 % | 0 % | 0.75 |
| 10 jobs, 1 cancelled by mistake 4 minutes after the agreement | 100 % | 0 % | 0.90 |
| Job giver with 12 jobs, 4 cancelled because the flight was cancelled. Three do not count, the fourth does | 92 % | 8 % | 0.86 |

**Two points for the screens.** The average of the stars comes from this new calculation, not from the old field in the profile. The calculation gives the answer time from the first answer on, the screen hides it until the fifth.

## 11. What should ring

**Recommendation,** in addition to the alerts of [12, chapter 8](../12-INFRASTRUCTURE.md).

| Signal | Limit | What to do |
|---|---|---|
| New administrator, or a role changed | Every time | Message to the other administrator. Nobody knows of it: case B of the [incident plan](09-INCIDENT-PLAN.md) |
| Administrator signs in from a new device | Every time | Message to this administrator |
| Wrong passwords | 20 in 10 minutes in total | Look at the log, raise the protection |
| Refused requests of one account | 50 in one hour | Look at the account |
| Licence photos opened | More than 20 in one day | Ask the administrator |
| Export of a list | Every time | Compare with the log |
| Known weakness, high or critical | Every time | Update within 7 days |
| Key found in the code by the automatic search | Every time | [Runbook, case 8](12-RUNBOOK.md) |

## 12. Logs (SEC-26, SEC-30, SEC-31)

Today (**Verified**): 16 lines in the code write to the console, 8 of them in the browser of the driver, where nobody looks.

| Log | What goes in | What never goes in | How long |
|---|---|---|---|
| Technical log | Time, address, code of the error, duration, number of the request, id of the account | Names, phone numbers, e-mail addresses, texts of messages, passwords, keys, whole requests | 30 days, 90 at most |
| Security log | Failed and successful sign-ins of administrators, new second factor, refused requests, changed keys | Same | 90 days |
| Log of decisions | Everything from [09, section 6.5](../09-SECURITY-PRIVACY.md) | Copies of papers | 3 years, like the proof of the licence check. The function that deletes by age knows it (tested) |
| History of jobs | Who did which step, when | Passenger data | As long as the job. Free texts 12 months ([08, chapter 14](../08-DATABASE-AUDIT.md)) |

**One detail from our tests.** When a rule of a table is broken, the database adds the complete row to its error message, but only for the server key. A normal account gets no values (**Verified**). So the server must log the code of an error and its short text, never the field `details`. Otherwise licence numbers and phone numbers end up in the log.

## 13. Rights by role (target)

The repair and the new model were tested against this table. Cells with "later" are not in them yet. The two administrator roles do not exist yet either ([09, section 6.5](../09-SECURITY-PRIVACY.md)). In the tests nobody could change tariff, rules, plans or administrators through the app.

| Action | Visitor | Signed in, not checked | Checked driver | Hotel staff | Administrator |
|---|---|---|---|---|---|
| Read the start page, prices, list of places | Yes | Yes | Yes | Yes | Yes |
| Read the board | No | No | Yes | Routes, times and amounts, without people. In the new model: later | Yes |
| Send an application | No | Yes | Only changes, then it is checked again | No | No |
| Decide about a licence, a paper, a suspension | No | No | No | No | Yes, with a log entry, and a reason for every refusal and suspension |
| Publish, accept | No | No | Yes, unless a paper has ended | Order for their own hotel | No |
| Change an agreed job alone | No | No | No | No | No. Only close a reported problem |
| Read passenger data | No | No | The job giver, and the driver who does the job until 24 hours after the journey | Guests of their own hotel | Only while a problem is open |
| Read a conversation | No | No | Only the two partners | No | No. Later: what a member adds to a report |
| Write a review | No | No | Only after a finished job together | No | No. Later: hide one for a fixed reason |
| Read contact data of a member | No | No | Only the partner of an agreed job | Later: the driver of their own order | Yes |
| Add staff to a hotel | No | No | No | Only the owner of this hotel | Yes |
| Change tariff, rules, plans, administrators | No | No | No | No | Only the role "owner" |

Who owns which record: [09, chapter 5](../09-SECURITY-PRIVACY.md). Orders and guest data of a hotel end with the contract of this hotel.
