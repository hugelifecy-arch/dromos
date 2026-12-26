# Running costs in detail: quantities, formulas, assumptions

*Belongs to [12-INFRASTRUCTURE.md](../12-INFRASTRUCTURE.md), chapter 14. State: 24 December 2026. The product has no users yet, so every quantity here is an **Assumption** and every amount a **Calculation**. Replace the assumptions with measured numbers after 30 days of use. Every number was recalculated from the formulas by a script, without a difference.*

"High" counts everything that is proposed anywhere in this audit. The first release needs neither WhatsApp notices, nor AI, nor flight checks, nor a map.

## 1. Assumptions

| Assumption | Low | Expected | High | Reason |
|---|---:|---:|---:|---|
| Active drivers a month | 50 | 250 | 1,000 | Low: the goal for day 90 in `docs/90-day-validation-plan.md:24`. Expected: base case of `docs/unit-economics.md`. High: more than half of the 1,893 taxi licences, a ceiling for Cyprus |
| New drivers a month | 15 | 30 | 60 | They cause phone codes, e-mails and photos |
| Registered drivers, active or not | 80 | 400 | 1,500 | All accounts. For the storage we count as if every photo were kept. That is the upper limit: photos are deleted 7 days after the decision ([10, chapter 9](../10-COMPLIANCE.md)) |
| Hotel staff | 0 | 15 | 90 | Three people for each of 0, 5 and 30 hotels. Hotels are not part of the first release |
| Listings per driver and month | 4 | 8 | 12 | About one, two and three a week. High on purpose, because this table is about costs |
| Listings that become a job | 25% | 35% | 45% | Unknown until real drivers use it. Measure this first |
| Visits per driver and month | 12 | 20 | 30 | Unknown until real drivers use it |
| Drivers told about one new listing | 5 | 15 | 30 | Only those whose way and time fit, never more than 30 |
| Listings that come by WhatsApp | 0% | 20% | 40% | The bot stays off in the first phase |
| Drivers who want job notices by WhatsApp | 0% | 30% | 50% | Paid messages |
| WhatsApp notices per job of such a driver | 0 | 2 | 3 | Confirmation, reminder, cancellation |
| Listings made from a pasted text, if the model step is switched on | 0% | 10% | 20% | The recommended version reads the text with rules on the phone and calls no AI ([15, chapter 5](../15-AI-AUTOMATION.md)) |
| Visits that open a map | 10% | 15% | 20% | The board needs no map |
| Drivers with a paid pass | 20% | 40% | 60% | [18](../18-FINANCIAL-PROJECTIONS.md) comes to about 5, 38 and 61 percent, see chapter 14.3 |

**The same in all three columns:** 8 calls of the program and 0.5 MB per visit. 5 notices and 8 chat messages per job. 7 changes per listing. 80 percent of the places stand in an own list of about 60. 70 percent of the jobs have a flight, with 5 checks each. 6 MB of photos per driver.

**Exchange rate:** 1 US dollar = 0.9365 euros. If the dollar rises by 10 percent, the two basic plans cost 46.35 instead of 42.14 euros a month.

## 2. The base

| Basis | Low | Expected | High | Formula |
|---|---:|---:|---:|---|
| Listings | 200 | 2,000 | 12,000 | drivers x listings per driver |
| Agreed jobs | 50 | 700 | 5,400 | listings x share that becomes a job |
| Visits | 600 | 5,000 | 30,000 | drivers x visits |
| Chat messages | 550 | 6,900 | 49,800 | jobs x 8 + other listings x 1 |

## 3. Quantities a month for each cost item of the brief

| Cost item | What is counted | Low | Expected | High | Formula |
|---|---|---:|---:|---:|---|
| Hosting | Calls of the program | 94,110 | 130,380 | 340,680 | visits x 8 + 43,200 for the sender (every minute) + 2,880 for flights + 43,200 for the health check + incoming WhatsApp messages + payments x 3 |
|  | Data sent, GB | 0.35 | 3.17 | 20.51 | visits x 0.5 MB + map visits x 1 MB |
| Database | New lines | 3,200 | 54,400 | 520,800 | listings x 7 + chat messages + notices |
|  | Growth in GB, if nothing is deleted | 0.003 | 0.05 | 0.50 | lines x 1 KB |
|  | Phones with live updates at the busiest moment | 4 | 20 | 80 | drivers x 8% |
|  | Messages of the live updates | 5,600 | 280,000 | 6,720,000 | listings x 7 changes x phones with live updates. Today every open board gets every change (PERF-05) |
| Sign-in | People who sign in | 50 | 265 | 1,090 | drivers + hotel staff |
| Storage | Photos in GB | 0.47 | 2.34 | 8.79 | registered drivers x 6 MB |
|  | Nightly copies at the second company, GB | 14 | 70 | 264 | photos x 30 nights. 0.07, 1.04 and 4.39 euros a month, **not** contained in the table of chapter 14.2 |
| Maps | Map visits | 60 | 750 | 6,000 | visits x share with a map |
|  | Map pieces loaded | 2,400 | 30,000 | 240,000 | map visits x 40 |
| Address search | Searches | 80 | 800 | 4,800 | listings x 2 places x 20%. The other 80% are in the own list |
| Route calculation | Routes | 172 | 2,120 | 15,120 | listings x 36% + jobs x 2. The routes between the known places are calculated once and stored: 60 x 59 = 3,540 pairs |
| Flight times | Checks | 175 | 2,450 | 11,520 | jobs x 70% x 5, at most 11,520 (two airports, four times an hour, two pages) |
| SMS | Messages | 27 | 94 | 444 | new drivers x 1.5 + drivers x 2% x 1.5 + jobs x 3% x 2 |
| E-mail | Mails | 170 | 720 | 2,840 | new drivers x 4 + drivers x 2 + payments |
| Push notices | Notices | 1,250 | 33,500 | 387,000 | listings x drivers told + jobs x 5 |
| WhatsApp | Answers inside a conversation | 0 | 1,600 | 19,200 | WhatsApp listings x 4 |
|  | Notices sent by the platform | 0 | 840 | 16,200 | jobs x 2 drivers x share x notices per job |
| Monitoring | Error reports | 300 | 2,500 | 15,000 | visits x 0.5 |
|  | Uptime checks | 129,600 | 129,600 | 129,600 | 3 addresses every minute. With a free service every 5 minutes: 25,920 |
| AI services, only if the model step is switched on | Texts to be understood | 0 | 468 | 5,136 | WhatsApp listings x 70% x 1.1 + other listings x share with a pasted text |
|  | Minutes of speech | 0 | 30 | 360 | WhatsApp listings x 30% x a quarter of a minute |
| Payments | Card payments | 10 | 100 | 600 | drivers x share with a paid pass |

The start page is a finished file and costs no call of the program. The two health addresses cause 17,280 calls a month with a free check every five minutes, so the 43,200 in the first line contain a reserve.

## 4. More drivers than in the table

| Active drivers, use per driver as in the column "expected" | Euros a month |
|---:|---:|
| 100 | 78.13 |
| 250 | 90.63 |
| 500 | 134.54 |
| 1,000 | 238.35 |
| 2,500 | 715.03 |
| 5,000 | 1,409.74 |

For the 2,500 or 5,000 **paying** drivers of the financial plan only the lines that depend on use grow. How much depends on one more assumption:

- **Every active driver pays:** 2.5 or 5 times the column "High". This is the lower limit.
- **40 percent of the active drivers pay:** 6,250 or 12,500 active drivers, so 6.25 or 12.5 times the drivers of the column "High". The financial plan uses this second way, with the use per driver of the column "Expected".

Two lines do not grow in step. The sender and the uptime checks stay the same. The live updates grow much faster, with the square of the number of drivers. Cyprus alone does not have that many licences.

## 5. Fees for card payments

1.5 percent plus 0.25 euros for each payment, and 0.7 percent for the billing service ([PRC-217](https://stripe.com/en-cy/pricing), [PRC-221](https://stripe.com/billing/pricing)). Euros a month:

| Price of the pass | 10 payers | 100 payers | 600 payers |
|---:|---:|---:|---:|
| 9.99 | 4.70 | 46.98 | 281.87 |
| 19.99 | 6.90 | 68.98 | 413.87 |
| 29.99 | 9.10 | 90.98 | 545.87 |

Only the pass of 9.99 euros is recommended ([13](../13-MONETIZATION.md)). The other two lines answer the brief.
