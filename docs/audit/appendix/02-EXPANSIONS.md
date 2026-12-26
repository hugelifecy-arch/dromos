# Ten expansions: problem, risk, law, price, hours

*Belongs to [02-BUSINESS-MODEL.md](../02-BUSINESS-MODEL.md), chapters 10 and 11. State: 24 December 2026. Amounts and pay-back times are a **Calculation** on named **Assumptions**. Verdicts and gates are a **Recommendation**. Facts with a link are **Reported** from search results, no page could be opened. What stands under "Law" is our reading and needs the lawyer. Nobody in Cyprus was asked about a price yet.*

## 1. How the numbers are made

- From the price go 19 percent VAT, the card fee (0.25 euros plus 2.2 percent) and help at 12 euros an hour.
- **Help (Assumption):** one hour a month for a company. Two for a hotel, a taxi office and a customer of the interface. Four for white label.
- **Independent drivers** are calculated without VAT, possible up to about 120 payers ([18, chapter 2.1](../18-FINANCIAL-PROJECTIONS.md)). There the tools are taken off.
- **One developer hour** costs 60 euros. Pay-back times are best cases, without selling, help at the start and repairs.
- **Why [13, chapter 2](../13-MONETIZATION.md) shows 95 and 85 euros:** it counts three companies at 39 euros and three fleets at 35 euros, before help. Here we count more customers and take the help off.

| Case | Possible customers in Cyprus | Counted here, price in euros a month | Left a month, euros | Developer hours | Paid back after |
|---|---|---|---:|---|---|
| 10.1 Independent drivers | 1,893 licences ([MKT-F001](https://www.music.net.cy/i-kypros-proti-stin-ee-sti-chrisi-idiotikon-aftokiniton-eno-afxanetai-i-zitisi-gia-ypiresies-ride-hailing/)), 1,068 of them in the three districts | 100 pay 9.99, with 250 active (40 pay, with 100 active) | 861 (303) | 1,011 to 1,793 in the first year ([17](../17-DEVELOPMENT-ROADMAP.md)) | Never on our three paths |
| 10.2 Fleet owners | Up to 166 companies with 584 licences ([MKT-F004](https://fastforward.com.cy/node/44616), [MKT-F005](https://fastforward.com.cy/node/44616)) | 10 companies at 35 | 164 | 36 to 60 | 13 to 22 months |
| 10.3 Taxi offices | No list found | 5 offices at 100 | 288 | 72 to 120 | 15 to 25 months |
| 10.4 Transfer companies | No list found | 10 companies at 29 to 49 | 115 to 278 | 10 to 18 | 2 to 9 months |
| 10.5 Travel agencies | 352 licensed ([MKT-F174](https://www.gov.cy/media/sites/26/2024/05/TRAVEL_AGENCIES_JUNE2025_EN.pdf)) | 10 agencies at 29 to 49 | 115 to 278 | 30 to 52 | 6 to 27 months |
| 10.6 Hotels | About 274 ([MKT-F176](https://dom.com.cy/en/live/digest/there-are-37-5-star-hotels-in-cyprus-/), one weak source) | 10 hotels at 49 | 158 | 40 to 64 | 15 to 24 months |
| 10.7 Tour operators | No number, most sit abroad | None | 0 | 0 | Never |
| 10.8 Destination management companies | Official list, number not readable ([MKT-F175](https://www.visitcyprus.com/wp-content/uploads/files/CCB/DMC_and_PCO_Agents_EN_1_3_22.pdf)) | 3 companies at 39 | 59 | 0, they use 10.4 | At once |
| 10.9 Private portal | The companies of 10.4, 10.5, 10.6 and 10.8 | 20 companies (or 5) at 39 | 393 (98) | 80 to 132 | 12 to 20 months (4 years or more) |
| 10.10 White label, interface | Three software makers advertise here ([CMP-F252](https://taxicyprus.online/)) | 1 customer at 149, or 3 at 49 | 74 or 48 | 120 to 250, or 60 to 100 | 6 years or more |

Your older plan says that hotels carry the profit (`docs/unit-economics.md:168-183`). Nothing we found supports that.

**Where the hours come from.** A function that serves several cases is paid only once.

| Case | Parts |
|---|---|
| Fleets | Several drivers under one company 24 to 40, staff rights 12 to 20 |
| Taxi offices | Dispatcher screen 60 to 100, staff rights 12 to 20 |
| Travel agencies | Simple account for job givers 10 to 18, monthly list 12 to 20, vouchers 8 to 14 |
| Portal | Functions for hotels 40 to 64, monthly list 12 to 20, vouchers 8 to 14, staff rights 12 to 20, files 8 to 14 |

If you keep today's hotel pages, their repair costs 20 to 35 hours more ([19, chapter 4.3](../19-FEATURE-BACKLOG.md)).

## 2. Each case

### 10.1 Independent drivers: now

- **Problem and payer.** The empty way home. The driver pays, after two free jobs.
- **Price basis.** A London group asks 8 pounds a month ([CMP-F141](https://londonchauffeurshub.com/registration-form/)), a French one 0, 15 or 30 euros ([CMP-F167](https://www.netivv.com/)). Test by hand in June 2027: 18 of 30 drivers must pay.
- **Running cost.** Tools 78 euros a month with 100 active drivers, 91 with 250.
- **Law and gate.** L1 to L3, then gates 1 to 5 of [17, chapter 12](../17-DEVELOPMENT-ROADMAP.md).
- **Our view.** With VAT, a helper, bookkeeping, marketing and care of the software 100 payers mean a loss of 446 euros a month ([18, chapter 2.1](../18-FINANCIAL-PROJECTIONS.md)).

### 10.2 Fleet owners: after the gate

- **Problem and payer.** The company's own trips rarely fit together ([02-CALCULATIONS.md](02-CALCULATIONS.md), chapter 7). It pays about 10 euros a car, like a single driver. The average company has 3.5 cars, so the 49 euros of your brief would be 14 a car. An own price for companies makes sense from five cars on ([13, chapter 3](../13-MONETIZATION.md)).
- **Risk for the board.** The company keeps the good jobs and posts the bad ones.
- **Law.** The base area counts for each car. About half of all licences are rented out ([MKT-F025](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)), so it must be clear who answers for the car.
- **Gate.** 100 active drivers, and three fleets that gave or took 30 jobs a month for three months and ask for it. Until then their drivers join one by one.

### 10.3 Taxi offices (dispatchers): after the gate

- **Problem and payer.** More calls than cars, or trips outside the district. The office pays per car.
- **Risk for the board.** It wants to decide who drives. Then Dromos becomes dispatch software, and three makers already advertise that here ([CMP-F252](https://taxicyprus.online/)).
- **Law.** The Ministry names taxi offices as intermediaries. By the law of 2024 an intermediary pays 1,500 euros for an unlicensed ride ([LEG-F237](https://www.mof.gov.cy/mof/gpo/gazette.nsf/096D2FB84213BC99C2258B04001D8A3C/$file/4993%2019%204%202024%20PARARTHMA%201o%20MEROS%20I.pdf)).
- **Gate.** Two offices that give 40 jobs a month for three months and sign for a year. Until then they give jobs like any company.

### 10.4 Transfer companies: now, as free job givers

- **Problem and payer.** Bookings without a car. Two companies look for drivers in public ([MKT-F156](https://partner.welcomepickups.com/driver-partners/), [MKT-F157](https://transfer.com.cy/), the second from one source). Free in the first year. Later those with more than 30 jobs a month pay.
- **Price basis.** A London board asks companies that post jobs for 50 pounds ([CMP-F148](https://chauffeurmap.com/)).
- **Risk for the board.** One big company fills it and presses the amounts. One here advertises more than 50 vehicles ([MKT-F179](https://goairporttransfers.com/), one source).
- **Law.** Only licensed taxis drive. For a company without own taxis the rules of 10.5 count.
- **Gate for a fee.** Ten companies with 30 jobs a month for three months, not before 2028. The payment function for companies needs 8 to 16 hours more (**Assumption**, [13, chapter 2](../13-MONETIZATION.md)). The 10 to 18 hours above are only the simple account.

### 10.5 Travel agencies: after the lawyer's yes, free, five to ten

- **Problem and payer.** The agency has the guest and no car. How many of the 352 receive guests in Cyprus is unknown. A fee comes later, as in 10.4.
- **Risk for the board.** Late payment. Drivers forgive it once.
- **Law.** May an agency give jobs to taxis at all? Until L4 is answered it pays the full official fare. Also: agency licence ([LEG-F208](https://businessincyprus.gov.cy/wp-content/uploads/2023/03/General-information-about-the-establishment-and-operation-of-a-Tourist-Travel-Agency-in-Cyprus-04.09.2024-1.pdf)) and responsibility for package trips ([LEG-F234](https://www.consumer.gov.cy/meci/cyco/cyconsumer.nsf/All/6AEC98A8DEDD8DCEC2257FD50035D956)).
- **Gate to join.** The lawyer's yes and the signed [two pages](02-HOUSE-RULES.md).

### 10.6 Hotels: not in 2027

- **Problem and payer.** The reception needs a car in ten minutes and has a phone number for that. Dromos is made for booked trips. The hotel would pay. Your documents name 49 to 99 euros, no hotel was asked.
- **Risk for the board.** The highest of all. A guest who waits blames Dromos, and drivers see a tool for hotels.
- **Law.** Hotels are named as intermediaries ([LEG-F008](https://www.mcw.gov.cy/mcw/RTD/rtd.nsf/0/EA1666A842AB5FF5C2258B400038A9DB/$file/%CE%91%CE%9D%CE%91%CE%9A%CE%9F%CE%99%CE%9D%CE%A9%CE%A3%CE%97%20%CF%88%CE%B7%CF%86%CE%B9%CF%83%CE%B7%20%CE%9D%CE%BF%CE%BC%CE%BF%CF%83%CF%87%CE%B5%CE%B4%CE%AF%CE%BF%CF%85%20final%2018.6.2024.pdf)). When guests book themselves, consumer law starts.
- **Gate.** 100 active drivers in one direction, 60 percent of jobs filled for eight weeks, and five hotels that ask on their own.

### 10.7 Tour operators: no

They need buses and fixed capacity for a season, and work through an agent in Cyprus ([MKT-F181](https://summertimes.com.cy/about-us/), one source). Nobody would pay Dromos, and package law makes every failure expensive. Single transfers can come through 10.8.

### 10.8 Destination management companies: after the lawyer's yes, free, two or three

- **Problem and payer.** Such a company organises groups in the country and needs cars for single guests around them (**Assumption**). A fee comes later, as in 10.4.
- **Risk for the board.** Twenty jobs in one hour, then nothing for weeks.
- **Law and gate.** The same as for agencies.

### 10.9 Private portal: after the gate

- **Problem and payer.** One entrance for companies, with staff accounts, monthly list, vouchers and files. The company pays.
- **Price basis.** 39 euros is the middle of an idea (29 to 49), not a tested price.
- **Risk, conditions and gate:** [02, chapter 11](../02-BUSINESS-MODEL.md) and chapter 3 below.

### 10.10 White label or interface: only with a signed order

- **Problem and payer.** White label is your software under another company's name. An interface (API) lets another program send jobs. Makers of taxi software or one large company would pay.
- **Price basis.** None in Cyprus. Abroad one network takes 1.50 US dollars for a job between two companies ([CMP-F187](https://connect.grdd.net/pricing)). A fee per job does not fit your promise.
- **Risk for the board.** A second board splits a market that is too small already.
- **Law and gate.** An own contract for data and licence checks. The order pays the work in advance: 3,600 to 15,000 euros.

## 3. The portal: warnings from abroad, and signs to watch

- **London, two single sources.** A taxi app asked for a licence to serve private hire cars too ([CMP-F211](https://techcrunch.com/?p=1007464)). A blog says that its cab drivers then left in large numbers ([CMP-F212](https://afit.co/london-taxi-wars)).
- **London.** Another app of cab drivers gave up its flat fee of 20 pounds a month and now takes a commission ([CMP-F248](https://www.taxi-point.co.uk/post/app-shake-up-taxiapp-bins-monthly-subscription-fees-for-10-commission-fees)). So a flat fee is no guarantee either.
- **Britain.** An exchange for coaches allows no brokers at all ([CMP-F153](http://www.coachhireexchange.com/)).

| Sign | What to do |
|---|---|
| More than 70 percent of all jobs come from companies, and jobs from drivers fall two months in a row | No new companies until drivers give more again |
| More than one in ten amounts is paid after the due day | Call the companies. Who pays late twice in three months gives no new jobs for a month |
| Drivers' own jobs are filled less often than company jobs | Check the order of the list and the alerts |
| Companies ask for prices below the official fare | Refuse in writing |
| Drivers say "this is an agency app" | Stop the work on the portal and talk to ten of them |

## 4. The 20 functions of your list

"First app" is the version for all members. It comes between the end of April and mid June 2027. If you order only the first week before 4 March, it is about the end of July. "Gate" means the gate of 10.2, 10.3 or 10.9.

| Function | When | Hours | Reason |
|---|---|---|---|
| Multiple drivers under one company | Gate | 24 to 40 for this package | 10.2 |
| Multiple vehicles | One driver with two cars: first app. Companies: gate | In the package | Papers are checked for each car (LEG-05) |
| Dispatcher dashboard | Gate | 60 to 100 * | The phone does it in the first year |
| Driver allocation | Gate | In the package | The company allocates, never Dromos |
| Staff permissions | First company with two office people | 12 to 20 * | Three roles, invitation, log |
| Internal transfer management | Gate | In the package | Same list, only inside the company |
| External transfer outsourcing | **First app** | 10 to 18 * | The core: a company gives a job (BIZ-01). Until then it calls |
| Private driver networks | Soon after the first app | 8 to 12 | Own colleagues, added by phone number (UX-50) |
| Preferred driver groups | After the summer | 4 to 8 * | "My colleagues see it first for 10 minutes", as a choice |
| Booking calendar | Own trips: with matching. Full calendar: no | In BE-12 | Own trips feed the alerts. The rest is office software |
| Scheduled transfers | **First app** | In the core | Every job has a date and a time |
| Recurring transfers | With matching | 8 to 14 | "Every Tuesday at 09:00" |
| Customer management | No | 40 to 80 * | Stores passengers without need |
| Corporate accounts | No | 0, hide the page | Rides for employees are a passenger product (UX-48) |
| Transfer vouchers | Checklist: first app. Printed paper: when the authority's text is known | 2 to 4 (MKT-07), 8 to 14 * | May be needed for each booked airport pick-up |
| Booking references | **First app** | In the job form (UX-08) | The job giver finds the trip again. Not required |
| Financial reporting | Before the first paying company | 12 to 20 (BE-34) | Monthly list: who owes whom, paid or open. No tax calculation |
| CSV import and export | Export after the summer. Import when three companies ask | 8 to 14 * | A CSV file is a simple table, but each company has its own format |
| API integrations | Signed order | 60 to 100 * | 10.10 |
| White label | Signed order | 120 to 250 * | 10.10 |

\* Own estimate for one experienced developer, with tests and two languages. The other hours: [04-FEATURE-INVENTORY.md](../04-FEATURE-INVENTORY.md), [05-UI-UX-AUDIT.md](../05-UI-UX-AUDIT.md) and [07-BACKEND-AUDIT.md](../07-BACKEND-AUDIT.md).
