# Calculations behind the business model

*Belongs to [02-BUSINESS-MODEL.md](../02-BUSINESS-MODEL.md). State: 24 December 2026. Every result is a **Calculation**. Every input is **Reported** or an **Assumption**, as marked. Nothing was measured with real drivers. When an input changes, the results change.*

## 1. Inputs

| Input | Value | How sure |
|---|---|---|
| Fare Larnaca Airport to Paphos, by day, up to four people | 105 euros | Two private guides ([MKT-F078](https://rentalsincyprus.com/tools/cyprus-route-costs), [MKT-F196](https://realcy.app/guides/airport-transfers-guide/)). The official list shows it for the other direction ([MKT-F068](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) |
| Fare Larnaca Airport to Limassol | 55 euros | Official list ([MKT-F069](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) |
| Fare Paphos Airport to Limassol | 60 euros | Official list ([MKT-F070](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)) |
| Distance, in the same order | 135, 70 and 60 km | To be measured once |
| Diesel | 1.847 euros a litre, 6.2 litres for 100 km. That is 11.45 cents a km | Price of 17 December 2026 ([MKT-F167](https://carbeuro.eu/kafsima/kypros/)). Use: **Assumption** |
| All car costs: diesel, tyres, service, wear | 19.45 cents a km | **Assumption** |
| One hour of the driver | 10 euros | **Assumption**. Every driver can put in their own value |
| Later at home than without the job | 70, 40 and 40 minutes | The first two: [07, chapter 9.5](../07-BACKEND-AUDIT.md). The third: **Assumption** |
| Whole round trip, with 30 minutes at the airport | 3.94, 2.41 and 2.18 hours | **Assumption**, as in [07, chapter 9.3](../07-BACKEND-AUDIT.md): 85 km an hour, plus 8 minutes in town for each way |

**Open:** some websites ask more than 105 euros for this trip, for example 129 ([CMP-F108](https://www.max7taxi.com/?mod=promotions&show=5)) and 140 ([CMP-F107](https://taxicyprus24.com/larnaca-airport-to-paphos)). Whether the fixed fare also binds trips that are booked in advance is an open question (L4, [03, chapter 5](../03-COMPETITOR-ANALYSIS.md)). So a higher price is no proof that somebody breaks a rule. All results here use 105.

## 2. The driver goes home anyway

The way home costs the same with or without a passenger. So only three things count: fare, amount for the job giver, extra time.

- **Paphos:** 105 - 20 - 11.67 (70 minutes) = 73.33 euros more than driving home empty.
- **Limassol:** 55 - 10 - 6.67 (40 minutes) = 38.33 euros more.
- **In the pocket, Paphos:** without the job minus 15.46 euros of diesel. With it 85 - 15.46 = 69.54.

The table for 0 to 40 euros is in [02, chapter 4.3](../02-BUSINESS-MODEL.md). On the short routes 40 euros for the job giver leave the driver only 8 to 13 euros for 40 minutes more.

## 3. The driver comes only for this job

Paphos to Larnaca Airport and back is 270 km. From 85 euros go 52.50 of car costs. About 32 euros stay for 3.94 hours. At 10 euros an hour the time is worth 39.40, so the job is a loss of about 7 euros. For a driver who lives in Larnaca it is the same.

## 4. Drive it yourself, or give it away?

If you drive from Paphos yourself, 74 euros stay after diesel, or 52 after all car costs. You and the car are busy for 3.9 hours.

**Giving away wins when one hour of yours can earn more than this.** First number: you count only diesel. Second number: you count all car costs.

| Amount you get, euros | Larnaca Airport to Paphos | Larnaca Airport to Limassol | Paphos Airport to Limassol |
|---:|---|---|---|
| 0 | 18.80 / 13.30 | 16.10 / 11.50 | 21.20 / 16.80 |
| 10 | 16.30 / 10.80 | 12.00 / 7.40 | 16.60 / 12.20 |
| 20 | 13.70 / 8.20 | 7.90 / 3.20 | 12.10 / 7.60 |
| 30 | 11.20 / 5.70 | 3.70 / always | 7.50 / 3.10 |
| 40 | 8.60 / 3.20 | always / always | 2.90 / always |

To compare: the state prices an hour of a waiting taxi at 17 euros by day ([LEG-F049](https://www.mcw.gov.cy/mcw/rtd/rtd.nsf/rtd71d_gr/278D51D51C13EA09C225777B0020BD0B/$file/Komistra%20%2025.7.22.pdf)). Most drivers count diesel, not tyres and wear (**Assumption**). So they will drive more often than the second number says.

## 5. Both drivers together

If the job giver drives from Paphos, 105 - 52.50 - 39.40 = about 13 euros are left. If the colleague at the airport drives, 105 - 11.67 = 93.33 are left. The difference is about 80 euros. One car drives 270 km less and saves 30.92 euros of diesel.

## 6. How many arrivals the start needs

| Step | Result |
|---|---|
| Taxi trips from Larnaca Airport to Limassol and Paphos in an average month | 130 a day, between 51 and 272 ([03, chapter 2.9](../03-COMPETITOR-ANALYSIS.md)) |
| January has 48 percent of an average month | 62 a day |
| Taxis in the districts Limassol, Paphos and Larnaca (seen once) | 487 + 298 + 283 = 1,068 ([MKT-F008](https://www.ev.gov.cy/mcw/rtd/rtd.nsf/All/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf), [MKT-F011](https://www.ev.gov.cy/mcw/rtd/rtd.nsf/All/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf), [MKT-F009](https://www.ev.gov.cy/mcw/rtd/rtd.nsf/All/4285A3661F007CE5C2258ADF002E8DE7/$file/TAXI%20v.2.0.pdf)) |
| A company with 3.5 cars | One such trip in five days. If its cars live from the airport, about one a day |
| Job givers pass on a third to a half of these trips (**Assumption**) | Five jobs a day need 10 to 15 arrivals a day |
| Share of all such trips in January | 16 to 24 percent |
| Your agency gives two jobs a day in March, half of its arrivals | Four arrivals a day, about 5 percent of 81 trips |

**To compare:** the targets in [02, chapter 12.4](../02-BUSINESS-MODEL.md) need about twice as many jobs as our market study expects. Only the target of 17 February does not ([14, chapter 3.3](../14-GROWTH-STRATEGY.md)).

## 7. When a company has too few cars

Model: four cars, 16 hours a day, ten trips a day in an average month, three hours for each trip, trips at random times.

- **August** (157 percent): 3.1 times a day no car is free.
- **January** (48 percent): once in about 19 days.

So in winter the jobs come from agencies without cars and from double bookings. Ask every company for last January and for last August.

**Can a company fill its own empty ways?** Model: all trips between one town and one airport, 16 hours, a car waits up to 90 minutes. With five trips each way a day a third of the arrivals finds an own car that is there. With 20 trips each way it is two thirds. So even a big company drives empty.

## 8. One list, or five

A driver looks for a new fitting job within two hours of an 18-hour day. The chance is 1 - e^(-jobs x 2 / 18). With five fitting jobs a day it is 43 percent. In a list with a third of them it is 17.

## 9. A few hours instead of the whole day

Model: one airport and the strict base area rule. 36 percent of cars and jobs belong to Paphos, the rest to Limassol. A driver waits up to 90 minutes. The computer played through 40,000 days.

| Five free cars, five jobs a day | Filled | Matches a day |
|---|---:|---:|
| Both spread over 16 hours | 19 percent | About one |
| Both in the same six hours | 35 percent | Almost two |
| Only the jobs in six hours, cars all day | 17 percent | Fewer than one |

## 10. The pass, the ceiling and plan B

- **One pass** of 9.99 euros costs 0.47 of card fee (0.25 euros plus 2.2 percent).
- **40 payers** bring 381 euros a month after card fees, 303 after tools (78). **100 payers** bring 861 after card fees and tools (91). All other costs are not inside. With them it is minus 446 ([18, chapter 2.1](../18-FINANCIAL-PROJECTIONS.md)).
- **Ceiling:** 1,893 licences ([MKT-F001](https://www.music.net.cy/i-kypros-proti-stin-ee-sti-chrisi-idiotikon-aftokiniton-eno-afxanetai-i-zitisi-gia-ypiresies-ride-hailing/)) x 9.99 euros x 12 months = 226,933 euros a year with VAT.
- **Plan B:** ten companies pay 35 euros each. After 19 percent VAT and card fee about 280 euros a month stay, before help and tools.
