# 02 Business model

Who gives a job, who drives it, who pays whom, and does Dromos carry itself?

*DROMOS audit, 24 December 2026. Statements about today's app and documents are **Verified** (code version 4684151, tested in a local copy with invented data). Amounts and forecasts are a **Calculation** on named **Assumptions** ([inputs](appendix/02-CALCULATIONS.md)). Outside facts are **Reported** from search results, no page could be opened. No driver and no company was asked yet. BE-01 is a [finding](FINDINGS-REGISTER.md), MKT-F068 a source.*

## In short

**What Dromos is.** A closed board for licensed taxi drivers in Cyprus. Somebody has a booked passenger and cannot drive. A checked colleague whose empty way home fits takes the job. Dromos sells no rides to passengers, takes no commission and holds no money.

**What blocks it.** No real job starts before the lawyer's written yes to three questions, and to matching jobs and drivers by phone (chapter 7). L1: may a taxi going home empty take a booked passenger from another district? L2: may a driver pass a booked job to another licence holder? L3: is a closed board allowed, or is it forbidden advertising?

**What to do first**

1. Send the first letter to the lawyer by 8 January 2027 (chapter 7).
2. Talk to 15 drivers and 10 job givers (chapter 9).
3. Read the contracts of your travel agency and count its arrivals (chapter 12).
4. Let the lawyer check the house rules and the two pages for companies. Five companies sign by 2 February (chapter 6).
5. Take the contradictions out of the app and the public documents (chapter 3).

**Does it carry itself? No, not before 2030 on the expected path.** 100 paying drivers leave 861 euros a month after card fees and tools. After VAT, support and all other running costs it is minus 446 ([18, chapter 2.1](18-FINANCIAL-PROJECTIONS.md)). On none of our three paths do the passes pay back the development.

**Who earns what.** Larnaca Airport to Paphos: the passenger pays 105 euros, 20 go to the colleague who gave the job, 85 stay with the driver. After the extra time that is about 73 euros more than driving home empty. To Limassol it is about 38 (fare 55, 10 for the colleague). Later Dromos sells a pass: 9.99 euros for 30 days.

**What else matters**

- **Only the way home creates value.** A driver who comes only for the Paphos job keeps about 32 euros for four hours of work. If an hour is worth 10 euros, that is a loss of 7.
- **Jobs are the bottleneck.** They come from people who cannot drive them: agencies without cars, a driver with two bookings at once. In the season also companies with too few cars. Nobody knows how many (MKT-11).
- **The product does not support the model yet.** None of your 12 principles is fully in place. Three of the five situations cannot be entered: cover, a planned way home, company work (BE-11).
- **No expansion pays soon:** each brings 0 to about 400 euros a month. Companies matter for their jobs, not for their fees.

**Words.** *Way home:* the trip back to the own district, often empty. *Filled return:* a finished job on such a trip. *Active driver:* opened Dromos in the last 30 days and posted or took something. *Gate:* a date with numbers that decide about going on. *L1 to L18:* questions to the lawyer ([10, chapter 22](10-COMPLIANCE.md)).

**Find your question.** Principles 1. Listing types, customer, responsibility 2. Failed trips 2.6. One or several lists 2.7. Confusing words 3. Who pays whom 4.2. Assumptions, problems, opportunities 8. Accounts, functions 10. Private portal 11.

## 1. Your 12 principles and the product of today

| Principle | Today (**Verified**) | What must change |
|---|---|---|
| 1. Licensed drivers only | **Half.** No page leads to the full registration (UX-17), nobody can be approved (BE-08) | Complete the licence check before real drivers join (BE-05, details private) |
| 2. Driver-to-driver marketplace | **Not working.** The list does not load, nobody can take a job (BE-01, BE-02) | The new core of the app with two lists, in the full order first the prepared repair |
| 3. No passenger marketplace | **Broken** by a price form for hotel guests (`src/app/concierge/embed/[slug]/page.tsx:7-12`) and rides for company employees (`src/app/app/corporate/page.tsx:34-40`) | Switch both off (UX-58, UX-48) |
| 4. Zero commission | **Broken.** The price page lists 15, 8 and 3 percent | Remove commission everywhere (BE-18) |
| 5. Independent drivers | **Half.** The server refuses amounts outside 40 to 90 percent of a meter value (`src/app/api/empty-legs/route.ts:106-134`) and suggests prices (LEG-02, LEG-14) | No limits, no suggestions |
| 6. Free beta | **Half.** Nobody pays, but the upgrade page sells plans (BE-18) | Hide the plans |
| 7. Later a subscription | **Not ready.** Two ways to pay, different prices | One pass (4.1) |
| 8. Airport coordination | **Wrong form.** A numbered queue with asking prices (`src/app/app/airport/AirportQueueClient.tsx:97-125`) | A note "free near the airport from 14:00", no number, no price (LEG-07). A second line at the rank makes enemies |
| 9. Fleet management | **Missing.** Only a list of own cars (`src/app/app/fleet/FleetClient.tsx:151`), but the start page announces more (`src/app/page.tsx:10`) | Take the announcement down, build after the gate (10.2) |
| 10. Fewer empty kilometres | **Missing.** Nothing compares a way home with the open jobs (BE-12) | Matching. Count filled returns |
| 11. More profit for drivers | **Missing.** The earnings page shows a commission and has no money records (BE-34) | Show the euros of each filled return |
| 12. More cooperation | **Not working.** Chat cannot be read (BE-03), passing a job on is refused (BE-29), colleagues are added by a 36-character number (UX-50) | Add colleagues by phone number. Cover requests |

Numbers 3 to 6 and 8 are cheap to repair: old text or old code. The others need building, 1 and 2 first.

## 2. Five situations, one marketplace

**The job giver has the customer. The driver has the ride. Dromos has neither** (**Recommendation**, the lawyer must confirm it: L2, L7). Until a colleague says yes and the customer agrees, the job giver alone answers to the customer, also when they only ask for cover. From "Agreed" on the driver answers for the ride: in time, with a licensed and insured car. Without the customer's yes the job giver probably stays responsible ([LEG-F201](https://www.cylaw.org/nomoi/enop/non-ind/0_149/division-dd57df7acb-81bd-4429-a78d-b5d6a337e3e2.html), our reading).

| | 2.1 "I'm going back empty". 2.4 "I look for a job on my way home" | 2.2 "I have a job to give" | 2.3 "I cannot do it, please cover" | 2.5 A company gives out work |
|---|---|---|---|---|
| **Example** | A Paphos taxi is empty at Larnaca Airport, today from 14:00 until 15:30, or tomorrow at 10:00 | A transfer company in Paphos has three arrivals at 15:00 and two cars | A Limassol driver falls ill at 06:10. A customer must be at the airport at 08:00 | An office in Limassol has six cars and 14 trips. Two go outside |
| **Who posts, who drives** | The driver with the empty car does both | Whoever has the booking posts: driver, company, later an agency. The colleague who takes it drives | The driver with the booking posts. A colleague from the same district drives | The office posts. Own drivers by order, others by their own yes |
| **Who has the customer** | Nobody yet | The job giver, also for the trip back | The driver who asked | The company. With its own drivers it answers for everything |
| **Who pays whom** | Nobody. No price | Pattern A or B (4.2) | Pattern C: whoever drives normally keeps the whole fare | Inside: company rules, never stored in Dromos. Outside: A or B |

- **2.4 is 2.1, only earlier.** Both are free taxis, a notice and not a promise. The planned one is worth more: it leaves an evening to find a job, not 90 minutes.
- **Cover** needs a yes to L2 and L3, not to L1, because the taxi starts in its base area. It is usually no filled return. Never ask for the reason, illness is private. If the job came through Dromos, its job giver must agree too.
- **The forms:** [05, chapter 7.3](05-UI-UX-AUDIT.md). Today 4 of 13 necessary facts have a clear field (UX-08). Name and phone appear only after "Agreed". A booked airport pick-up also needs the voucher, a paper with the passenger's name ([10, C5.3](10-COMPLIANCE.md)).

### 2.6 When something goes wrong

Start rules (**Recommendation, needs legal advice**), equal to [10, chapter 7](10-COMPLIANCE.md). The driver calls the job giver at once. The job giver tells the customer and looks for another licensed taxi. What the app does: [07, chapter 8.10](07-BACKEND-AUDIT.md). Dromos decides nothing about money.

| Event | Who pays | Counts against |
|---|---|---|
| Driver cancels more than 24 hours before | Nobody | Nobody |
| Driver cancels later, or does not come | The driver: the proven extra cost of the replacement | The driver. 24 to 3 hours before: half. Under 3 hours: fully. Not coming: three times |
| Job giver cancels | More than 24 hours before: nobody. Later: what both wrote in the job. Nothing written and the driver on the way: as in the next row | The job giver, same hours as above |
| Passenger does not come | The job giver: the waiting time, and the way if the driver came only for this job | Nobody |
| Flight is late. The driver may give the job back | The job giver: waiting as agreed, otherwise the official 17 euros an hour by day, 19 at night ([LEG-F049](https://www.mcw.gov.cy/mcw/rtd/rtd.nsf/rtd71d_gr/278D51D51C13EA09C225777B0020BD0B/$file/Komistra%20%2025.7.22.pdf)) | Nobody |
| Flight cancelled, or customer refuses the other driver | Nobody, if told in time | Nobody |
| Car breaks down. Passengers to a safe place, cover starts there | The driver of the broken car, unless agreed otherwise | Nobody |
| Accident. Call 112 first | The insurance | Nobody. No health data in the app |
| Amount not paid on the due day | The one who owes. Between businesses the law adds interest and 40 euros ([LEG-F229](https://www.legal500.com/intelligence/cyprus/corporate-commercial-law/the-late-payments-in-commercial-transactions-law-law-123i-of-2012), our reading) | The one who owes: after 7 days no new jobs, until it is paid or both were heard |
| Driver takes the customer away | No money rule | Both are heard. Membership can end |

**Most jobs find no driver at first (BIZ-02):** about nine of ten in the phone trial ([14, chapter 3](14-GROWTH-STRATEGY.md)). On 3 April it is still three of four, if the target of 25 percent is reached. So each job needs a line "I need an answer by", planned in [07, chapter 11.2](07-BACKEND-AUDIT.md) and missing today. In the phone trial every company hears "taken" or "not taken" at 20:00 the evening before. Nobody promises a customer a driver before "Agreed".

### 2.7 Decision: one marketplace

**One marketplace, two lists (Free taxis, Jobs), two buttons, five kinds in the database** ([07, chapter 7.3](07-BACKEND-AUDIT.md)). The first button is for 2.1 and 2.4. The second is for 2.2, for 2.3 (marked "urgent") and for jobs that a company gives outside (2.5). Inside a company the office allocates, after the gate of 10.2. Rejected:

- **Five separate lists.** With ten jobs a day, half of them to the own district, the chance of a new fitting job within two hours is 43 percent. In a list with a third of them it is 17.
- **One mixed list, as today.** Nobody sees who pays whom.
- **Separate products for drivers and companies.** Drivers come for the companies' jobs.
- **Only jobs, no free taxis.** Then a job giver does not see who is near.
- **A booking platform with payment.** Dromos would hold money, compete with its members and could count as a transport company ([LEG-F183](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A62015CJ0434), our reading).

**Still to build: an entrance for companies (BIZ-01).** Today only drivers can register. Later a member of an approved company may publish jobs ([07, chapter 8.3](07-BACKEND-AUDIT.md)).

## 3. Contradictions and confusing words

The most important of 16. All, with file and line: [appendix](appendix/02-CONTRADICTIONS.md).

| Written today | Correct version |
|---|---|
| A fee per job: "Position it as a 'listing fee,' not commission" | One pass of 9.99 euros for 30 days, no fee per job (BIZ-03) |
| "Sell your empty leg" | "A paid job on your way home". Nobody buys an empty trip |
| "The asking price goes to the seller" | Two amounts, each with a payer: "You collect 105 euros and give 20 to your colleague, today" (LEG-03) |
| "They keep the passenger; the fare stays with you" | "Your colleague drives and keeps the fare, unless you agree something else" (BIZ-04) |
| "verified before activation", and a "Verified profile badge" in a paid plan | Say it when it is true (LEG-10). Trust is never for sale (SEC-25) |

**One page is valid: chapter 4.1.** Whatever contradicts it is deleted or gets the first line "old, not valid" (BIZ-03). 32 more statements to correct stand in part 3 of [appendix/SOURCES-03-COMPETITORS-AND-MARKET.md](appendix/SOURCES-03-COMPETITORS-AND-MARKET.md).

## 4. The recommended business model

### 4.1 One page

- **Who gives jobs:** 5 to 10 taxi and transfer companies with many arrivals for Limassol and Paphos, and drivers with two bookings at once. After the lawyer's yes also agencies without cars, first your own. Their customer is served and stays theirs, and no car is blocked.
- **Who drives:** licensed drivers from Paphos and Limassol who often go to Larnaca Airport. They get a paid job on the way home.
- **Income:** a pass of 9.99 euros with VAT for 30 days, after two free jobs. Nothing renews by itself. Test by hand in June 2027: 18 of 30 drivers must pay. For everybody from 1 October 2027 at the earliest, expected 1 April 2028 ([13](13-MONETIZATION.md)). Companies pay nothing in the first year.
- **Main work:** win job givers by visit and phone, check papers, match by phone until the app opens. Later a share link in existing groups.
- **Costs:** tools 53 euros a month with 50 active drivers, 91 with 250. Developer, lawyer and your own time cost much more ([18](18-FINANCIAL-PROJECTIONS.md)).
- **Never:** hold money, set or suggest prices, assign drivers, sell to passengers.
- **Hard to copy:** not the code, but signed job givers and a record of kept jobs.

### 4.2 Who pays whom: three patterns

Example: Larnaca Airport to Paphos by day, up to four people, **105 euros**. The official list shows this fare for Paphos Airport to Larnaca ([MKT-F068](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)), two private guides name it for the other direction ([MKT-F078](https://rentalsincyprus.com/tools/cyprus-route-costs), [MKT-F196](https://realcy.app/guides/airport-transfers-guide/)). The driver goes home to Paphos anyway: 135 km, 15.46 euros of fuel. With the job they arrive 70 minutes later. At 10 euros an hour that is 11.67 euros.

| | A. Passenger pays the driver | B. Customer already paid the job giver | C. Cover |
|---|---|---|---|
| Job giver | Gets 20 the same day | Keeps 20, pays 85 within 7 days | Gets 0, keeps the customer |
| Driver, compared with driving home empty | 105 - 20 - 11.67 = **73.33 more** | 85 - 11.67 = **73.33 more** | 105 - 11.67 = **93.33 more** |
| Open between the two | 20, for a few hours | 85, for a week | Nothing |

- **Pattern A is the standard.** Four times less money is at risk.
- **Pattern B needs a signed agreement. The job giver pays on the due day, even if the customer has not paid yet** (BIZ-05).
- **L4 asks: may the two agree this amount freely?** Until it is answered, an agency pays the full official fare, here 105 and not 85, and keeps nothing.
- **Zero commission is not zero cost.** 20 of 105 euros is 19 percent, Bolt takes 15 ([CMP-F001](https://bolt.eu/en-cy/driver/guide/commissions/)). It goes to a colleague, not to Dromos. Say it before drivers do.

### 4.3 What the amount between the two changes

Gain of the driver in euros, after the extra time.

| For the job giver | Larnaca Airport to Paphos, fare 105 | Larnaca Airport to Limassol, fare 55 ([MKT-F069](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) | Paphos Airport to Limassol, fare 60 ([MKT-F070](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) | To Paphos, driver comes only for this job |
|---:|---:|---:|---:|---:|
| 0 | 93.33 | 48.33 | 53.33 | 13.05 |
| 10 | 83.33 | 38.33 | 43.33 | 3.05 |
| 20 | 73.33 | 28.33 | 33.33 | -6.95 |
| 30 | 63.33 | 18.33 | 23.33 | -16.95 |
| 40 | 53.33 | 8.33 | 13.33 | -26.95 |

**The last column matters most:** only a board for the way home gives drivers a reason to join.

### 4.4 Both drivers together

If the job giver drives from Paphos, 13 euros are left after car costs and time. If the colleague at the airport drives, 93 are left. Together the two are **about 80 euros** better off, and 270 km and 31 euros of diesel are saved.

## 5. Why would anybody give a job away?

### 5.1 Drive it yourself, or give it away?

Driving the Paphos job yourself leaves 74 euros after fuel, 52 after all car costs, and takes 3.9 hours. Giving it away for 20 euros wins if your hour earns more than 13.70 euros elsewhere (only fuel counted) or 8.20 (all car costs). So with other work in reach you give it away, with an empty afternoon you drive. Other routes and amounts: [appendix](appendix/02-CALCULATIONS.md).

### 5.2 Who really gives

- **Yes:** a driver with two bookings at the same time, for any amount. Also one who is ill or has a broken car, but this is rare.
- **In the season:** companies with too few cars. Example: four cars, ten trips on an average day. In August a car is missing three times a day, in January once in about three weeks (**Calculation**).
- **Maybe:** agencies without cars. If they pay less than the official fare today, Dromos looks expensive.

**Choose job givers by arrivals, not by cars.** In January about 62 taxi trips a day go from Larnaca Airport to Limassol and Paphos (**Calculation**). An average company, with 3.5 of the 1,068 taxis in the three districts, has one every five days. If companies pass on a third to a half, five jobs a day need 10 to 15 arrivals a day. That is 16 to 24 percent of all.

Six fears of job givers, with answers: [appendix/02-TEST-PLAN.md](appendix/02-TEST-PLAN.md).

## 6. House rules, and the two pages for companies

**Drafts for the lawyer (L7, L12), not valid yet.** Attach them to the first letter: [appendix/02-HOUSE-RULES.md](appendix/02-HOUSE-RULES.md).

**House rules for drivers:** 13 rules on one page, shown before the first job. Besides the money (4.2) and failed trips (2.6) they say:

- Without valid papers you pause.
- The customer stays the customer of the job giver. No direct offer for six months, unless they were already yours or find you in another way.
- The customer agrees first, and hears name, car and plate.
- A pause or an end of membership comes with the reason in writing. You have 14 days to object, and a person decides.

**The two pages for companies (BIZ-05)** add: who may post, a night phone number, the payment day and the waiting price. Also the pause after an unpaid amount, and "my contracts allow me to pass jobs on". One point is a free choice: Dromos may keep the wording of booking messages for a test, without names and numbers ([15, chapter 5.1](15-AI-AUTOMATION.md)).

## 7. The legal gate and plan B

**No job goes through Dromos, by phone or in the app, before the lawyer's written yes to L1, L2 and L3.** Jobs by phone also need the yes to matching by phone.

The first letter has eight questions ([10, chapter 22](10-COMPLIANCE.md)). It costs about 1,000 to 2,500 euros plus VAT (**Calculation**: five hours, [PRC-287](https://www.chambersandco.com/cyprus-legal-fees/)), perhaps 600 to 1,500 more. Ask for one fixed price.

**L1 has three parts.** A Paphos taxi brought passengers to Larnaca Airport. May it take booked passengers (a) from the airport to Paphos, (b) from a hotel in Limassol to Paphos, (c) from the airport to Limassol?

- **L2 or L3 no:** no exchange, no board. Stop, or sell software to single companies.
- **L1 no:** plan B.
- **L1 (a) yes:** start as planned, only with ways home from an airport. Paphos and Limassol drivers gain at Larnaca Airport, Limassol and Larnaca drivers at Paphos Airport.
- **Also (b):** both directions of each route. Larnaca drivers gain too.
- **Also (c):** a Paphos driver may take passengers to Limassol. Ten cars and ten jobs a day give 4.0 instead of 3.1 matches.
- **L4 no** (the amount is not free): jobs pass at zero, whoever drives keeps the official fare. Fewer jobs are given, cover still works.
- **Agencies no:** only licensed companies and drivers give jobs. Your agency is out.

**The second direction,** back to Larnaca, starts at hotels, so it waits for (b). Without (b) on 31 May the replacement is Larnaca Airport to Ayia Napa and Protaras, if agencies promise five jobs a day ([14, chapter 2](14-GROWTH-STRATEGY.md)).

**Larnaca drivers are the political risk (LEG-01), and the first direction gives them nothing (BIZ-07).** In January 2026 they stopped work for four hours, because they want app bookings at their airport only for Larnaca taxis ([MKT-F134](https://dialogos.com.cy/odigoi-taxi-apeiloyn-me-24ori-apergia-an-den-efarmostei-o-nomos-sto-aerodromio/)). Before the first job talk to three of them and to their federation. Promise no way home from a hotel. They may give jobs, and with a yes to (a) take jobs from Paphos Airport to Larnaca.

### Plan B, if no way home is allowed

- **Cover inside one district,** for example a 04:30 trip to Paphos Airport for an ill colleague. A driver needs it a few times a year (**Assumption**), so later the companies pay.
- **Airport pick-ups with the official document,** if allowed. The authority has a notice, its text could not be read ([LEG-F069](https://cla.com.cy/)).
- **Fleets with licences in several districts** send their own car home with their own passenger, for about 10 euros a car. Up to 166 companies hold licences ([MKT-F004](https://fastforward.com.cy/node/44616), [MKT-F005](https://fastforward.com.cy/node/44616)). How many work in several districts is unknown.

Ten companies would bring about 280 euros a month before help and tools. **That does not pay for more development.** Run what exists, build nothing new, decide after three months.

**Safe to build before the answers:** check of papers, cover requests, two separate amounts, records of agreed jobs.

## 8. What we think of the idea

### 8.1 Your assumptions

- **Right:** licensed drivers only. No passenger marketplace, it would compete with your members. Checked papers as selling point: they convince the job giver more than the driver, and only if it is true.
- **Right, at a price:** zero commission. 40 payers bring only 381 euros a month after card fees.
- **Right as a pass:** the flat subscription. It takes about 9 percent of what a driver gains, about 12 until L1 (b) is answered ([13, chapter 1](13-MONETIZATION.md)).
- **Right goal, wrong order:** automatic matching first. Ten cars and ten jobs a day give three matches. A person with a phone can do that. Jobs first.
- **Half right:** all wanted routes at once. Accept every route, recruit for one direction. Six directions give about half of the matches (CMP-08).
- **Half wrong:** the earnings page justifies the fee. The second filled return does. "You took 2 jobs. 170 euros stayed with you" is enough. Whoever goes home anyway saves no fuel.
- **Nearly right:** the biggest challenge is enough drivers and jobs at the same time. Jobs are missing first, then free cars at the airport.
- **Right for the country, wrong for the driver:** fewer empty kilometres as message. The driver wants the job.
- **Unproven:** fleet management (chapter 10). **A start, not a proof:** your agency (chapter 12).

Your eight priorities, line by line: [19, chapter 2](19-FEATURE-BACKLOG.md).

### 8.2 Nine problems you did not name

1. **The income stays small even if it works** (10.1, FIN-02).
2. **Most jobs find no driver at first.** If the company hears it too late, a customer stands at the airport without a car (2.6, BIZ-02).
3. **One legal answer decides about half of the trips:** L1 (b), the way home from a hotel in another district (chapter 7, BIZ-07).
4. **Whoever brings jobs cannot join** (2.7, BIZ-01).
5. **The first unpaid 85 euros will be blamed on Dromos,** although it never holds money (4.2, BIZ-05).
6. **You start in the weakest weeks.** January and February have less than half of the traffic of an average month ([03, chapter 2.5](03-COMPETITOR-ANALYSIS.md)).
7. **You see the jobs of your agency's competitors** as long as you match by phone (12.1, GRO-09).
8. **After a few jobs two people can phone each other without Dromos.** So the value must come from new colleagues, checked papers and quick cover. A fixed price survives this better than a commission.
9. **Your public documents describe another business** (chapter 3, BIZ-03).

### 8.3 Five opportunities you did not name

1. **Choose hours, for cars and for jobs.** Five free cars and five jobs spread over 16 hours fill 19 percent of the jobs. If both fall into the same six hours it is 35 percent, if only the jobs do, 17 (**Calculation**).
2. **Two lists from one job giver.** Arrivals are jobs. Departures tell where a car will be empty.
3. **Cover first.** It needs no yes to L1, and it builds trust.
4. **Jobs from other software.** A British coach exchange reached more than 1,000 operators at once inside the software they already used ([CMP-F155](https://www.distinctive-systems.com/news/chx-major-enhancements-released/), one source).
5. **The planned state platform.** Work outside the own district would have to be declared there ([MKT-F044](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)). A clean record of each trip could then help drivers. Watch it, build nothing.

## 9. Test plan: ask, count, let them act

Talk to **15 drivers,** five each in Paphos, Limassol and Larnaca. Talk to **10 job givers:** seven taxi or transfer companies and three agencies with guests in Cyprus. The questions, and what each reply changes: [appendix/02-TEST-PLAN.md](appendix/02-TEST-PLAN.md). The other tests: [14, chapter 7](14-GROWTH-STRATEGY.md).

**"Good idea" is no proof.** Proof is: they sign, give a real job away, pay on the day, and give the next job without a call.

**Go on when** five have signed by 2 February and together count five jobs a day. By 4 March all five must have given a real job. All gates: [17, chapter 12](17-DEVELOPMENT-ROADMAP.md).

## 10. Ten expansions, ten business cases

**Everything except 10.1 is a separate commercial proposal that needs its own proof from customers.** "Left" is after VAT, card fee and help. Problem, payer, law, risk and sources of each case, and the hours of each function: [appendix/02-EXPANSIONS.md](appendix/02-EXPANSIONS.md).

| Case, customers, price in euros a month (**Assumption**) | Left a month, euros | Developer hours | Verdict, or gate that opens it |
|---|---:|---|---|
| **10.1 Independent drivers:** 100 pay 9.99 | 861 after card fees and tools, -446 after all costs ([18, chapter 2.1](18-FINANCIAL-PROJECTIONS.md)) | 1,011 to 1,793 in the first year | **Now** |
| **10.2 Fleet owners:** 10 companies at 35 (10 a car) | 164 | 36 to 60 | 100 active drivers, and three fleets that gave or took 30 jobs a month for three months ask for it |
| **10.3 Taxi offices (dispatchers):** 5 at 100 | 288 | 72 to 120 | Two offices give 40 jobs a month for three months and sign for a year |
| **10.4 Transfer (transportation) companies:** 10 at 29 to 49 | 115 to 278 | 10 to 18 | **Now, as free job givers.** After the first year a fee for those with more than 30 jobs a month |
| **10.5 Travel agencies:** 10 at 29 to 49 | 115 to 278 | 30 to 52 | **After the lawyer's yes, free** |
| **10.6 Hotels:** 10 at 49 | 158 | 40 to 64 | Not in 2027. 100 active drivers in one direction, 60 percent of jobs filled for eight weeks, five hotels ask on their own |
| **10.7 Tour operators** | 0 | 0 | No. They need buses and fixed capacity |
| **10.8 Destination management companies:** 3 at 39 | 59 | 0, they use 10.4 | **After the lawyer's yes, free** |
| **10.9 Private portal:** 20 companies (or 5) at 39 | 393 (98) | 80 to 132 | 100 active drivers, 60 percent of jobs filled for eight weeks, companies ask (chapter 11) |
| **10.10 White label,** your software under another name: 1 at 149. **Interface** for other programs: 3 at 49 | 74 or 48 | 120 to 250, or 60 to 100 | Only with a signed order that pays the work first |

- **A complete platform for transport management is not worth building now.** No expansion carries a salary. The cases share customers, so do not add them up.
- **10.1 has a low ceiling.** If every one of the 1,893 taxi licences ([MKT-F001](https://www.music.net.cy/i-kypros-proti-stin-ee-sti-chrisi-idiotikon-aftokiniton-eno-afxanetai-i-zitisi-gia-ypiresies-ride-hailing/)) paid all year, it would be about 227,000 euros with VAT. So build in small steps, and only with money that you can lose ([18, chapter 4](18-FINANCIAL-PROJECTIONS.md)).

### 10.11 The 20 functions of your list

- **First app for all members:** external outsourcing (BIZ-01), scheduled transfers, booking references, several cars of one driver, a checklist for the voucher (MKT-07).
- **After it:** private driver networks (UX-50), preferred driver groups, recurring transfers, own trips as calendar, a monthly list of amounts (BE-34), CSV files (simple tables).
- **With the gate of 10.2, 10.3 or 10.9:** multiple drivers and vehicles of one company, driver allocation, internal transfers, staff permissions, dispatcher dashboard, printed vouchers.
- **Signed order only:** interface, white label.
- **No:** customer management, corporate accounts for employees (UX-48), a full booking calendar.

## 11. A private portal without damage to the drivers' board

**Yes, if it is an entrance for jobs and not a second market.**

**Conditions**

1. Every job goes to the same list, with the same words and rules.
2. Guests never book. No price form on hotel pages.
3. The driver gets the official fare, unless L4 allows less.
4. Nobody can pay for a better place.
5. After six months no company gives more than a quarter of all jobs, your agency included.
6. Each company sees only its own jobs and the driver of each one.
7. Who pays late twice in three months gives no new jobs for a month.

**Sequence.** First five to ten companies with a simple account, free. When five of them give 30 jobs a month each: monthly list and vouchers. Staff accounts and files, now with a price, after the gate of 10.9. Hotels last.

**Act when you see one of these signs** ([what to do](appendix/02-EXPANSIONS.md)). More than 70 percent of all jobs come from companies, and drivers' jobs fall two months in a row. More than one in ten amounts is late. Drivers' jobs are filled less often than company jobs. Drivers say "this is an agency app".

## 12. Your own travel agency as first job giver

**An advantage, with one danger.** Its jobs can prove that the model works. They can also hide that nobody else wants it. So its share must fall.

### 12.1 Rules

All eight stand in [10, chapter 16](10-COMPLIANCE.md). These decide:

- **No job before the lawyer's yes** that an agency may give jobs to taxis. Then the full official fare until L4 is answered, so it brings jobs, not income.
- **You do not decide disputes in which it is a party.** Name a second person. During the phone trial somebody from outside the agency keeps the list, because it shows the jobs of its competitors (GRO-09).

### 12.2 Read first (BIZ-06, **Needs access**)

- **Contracts with hotels, tour operators and booking sites:** may transfers be passed on, and under which conditions? If not, these jobs do not exist for Dromos.
- **Your present taxi partner:** exclusive? What is paid today, and when?
- **Agency licence, insurance and customer text:** do they allow outside taxis, and passing on name and phone?

### 12.3 Say it openly

On the company page and in the terms, with its name: "The founder of Dromos also owns a travel agency. It gives jobs here under the same rules as everybody else. Its share of all jobs is published every month." The second sentence only after the lawyer's yes. Each job of the agency carries its name.

### 12.4 How many jobs does it need?

| Until | Target, jobs a day | Agency at most | Others at least | Own arrivals a day to Paphos and Limassol, if it gives away half |
|---|---:|---|---:|---:|
| 17 February | 3 | 1 (under half) | 2 | 2 |
| 3 April | 6 | 2 (one third) | 4 | 4 |
| 31 May | 11 | 3 (one third) | 8 | 6 |
| 31 August | 16 | 4 (one quarter) | 12 | 8 |

**Count your bookings of last January, March and August:** two hours.

### 12.5 If it has too few

Invent no jobs, and give none away at a loss. Sign other companies before you invite drivers. Choose fewer hours, not fewer rules. Offer cover too. If the others give fewer than three jobs a day by 4 March, Dromos is a tool of your agency and not a marketplace.

## 13. Findings

Evidence, solution and acceptance: [register](FINDINGS-REGISTER.md).

| ID | Priority | Finding | Hours | Chapter |
|---|---|---|---|---|
| BIZ-01 | P1 | A job giver without an own taxi has no way in, and the first planned job giver is an agency | 10 to 18 | 2.7 |
| BIZ-02 | P1 | The job giver is not told in time that no driver took the job | 4 to 8 | 2.6 |
| BIZ-03 | P1 | Public documents describe other businesses: a fee per job under another name, lock-in of drivers, hotels as the real income, a booking page for passengers | 2 to 4 (you) | 3 |
| BIZ-05 | P1 | There is no agreement for job givers and no rule for unpaid amounts, waiting time and late cancellation | 4 to 6 (you), and a lawyer | 2.6, 6 |
| BIZ-06 | P1 | Contracts, volume, present prices and conflict of interest of the founder's travel agency are not checked | 4 to 8 (you) | 12 |
| BIZ-07 | P1 | The first direction gives Larnaca drivers nothing, and the second one needs a legal answer of its own | 2 to 4 (you) | 7 |
| BIZ-04 | P2 | The page for passing a job on says that the fare stays with the driver who does not drive | 1 to 2 | 3 |

## 14. What could not be checked

- **How many jobs are given away today, at what amount, and whether also to a stranger.** The talks and tests of chapter 9 will show it.
- **The law.** The lawyer's answers to L1, L2 and L3.
- **Your agency.** Its contracts and last year's bookings.
- **Number of taxi offices, transfer companies and agencies.** Half a day with official lists, map and phone book.
- **What companies would pay.** A price after the free first year.
- **Hour values and car costs of real drivers.** The diaries of 20 drivers.
- **Outside facts from search results.** Open the linked pages, first the fares and the notice about booked pick-ups.
