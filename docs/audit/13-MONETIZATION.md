# 13 Monetization

Which price, who pays, from when, and what must work first?

*DROMOS audit, 24 December 2026. Amounts are a **Calculation** with the money model of [18](18-FINANCIAL-PROJECTIONS.md). Prices of other companies and tax rules are **Reported** from search results, no page could be opened. Statements about today's app are **Verified** (commit 4684151, tests in a local copy with invented data). No driver was asked about a price yet.*

## In short

**What to do first.** Take all prices and plans off the pages now and write: "Dromos is not open yet. At the start it is free. We tell you the price 30 days before it begins." Test one price by hand in June 2027. Build no payment software before that.

1. **Nothing can be sold today.** The price page shows one price, the payment page charges another, and a failed payment changes nothing (BE-18, BE-20).
2. **Sell one thing: a pass for 9.99 euros, VAT included. With it a driver can take jobs for 30 days. It starts with a job.** The first two jobs are free. No job, no payment. No commission. Nothing renews by itself.
3. **The value is real, but it comes job by job.** A *filled return* is a paid job on a way home that would have been empty. From Larnaca Airport it leaves a driver on average 51 euros extra: 38 to Limassol, 73 to Paphos. The market study ([03, chapter 2](03-COMPETITOR-ANALYSIS.md)) expects 1.3 such jobs a month for each active driver.
4. **If these jobs come, drivers can carry this price.** On average it is 6.5 passes or 65 euros a year, only 2.2 passes from November to March. A pass takes 9 percent of the gain at expected use, 16 at low use.
5. **The weak point is a pass with only one job.** In February that is every second pass. It takes a quarter of a Limassol driver's gain (1.1).
6. **The passes do not carry Dromos.** Running costs are 700 to 1,000 euros a month. On the expected path (our middle plan, not a forecast) the passes do not cover them in any month before 2030. They do not pay back the development on any of our three paths. With 100 payers (about 250 active drivers) a normal month ends at -446 euros, -309 without VAT registration. The numbers support the phone trial, not yet the whole app ([18](18-FINANCIAL-PROJECTIONS.md)).
7. **Your prices:** free beta yes, 9.99 yes, 19.99 later, 29.99 no, fleets later and per car, enterprise no (chapter 3).
8. **A payment decides, not a survey:** in the test of June 2027 at least 18 of 30 drivers must pay (1.4).
9. **A fee that comes too early can empty the board.** If 40 percent of the drivers leave, about a third of the filled jobs is gone, and more than half if the job givers follow. So everybody pays only when three numbers are reached (chapter 5). That is 1 October 2027 at the earliest, 1 April 2028 on the expected path.
10. **We do not know** whether drivers pay and how many filled returns they get (**Assumptions** until June 2027). Open for the lawyer: is this pass a flat fee (question L16 in [10, section 22](10-COMPLIANCE.md))? Card fees, VAT and tools are fairly sure.

**Words.** *Gain:* what a filled return leaves, compared with driving home empty. *Active driver:* opened Dromos in the last 30 days and posted or took something. *Payment link:* a web address where the driver pays by card.

**Income, result and break-even for 100 to 5,000 payers:** [18, chapters 1 to 4](18-FINANCIAL-PROJECTIONS.md). There too: conversion (who starts to pay), churn (who leaves), all costs, gross margin.

## 1. What Dromos is worth to a driver

### 1.1 Value and price

**Larnaca Airport to Paphos:** the passenger pays 105 euros (named by two private guides, official only from Paphos Airport to Larnaca, [MKT-F068](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)). 20 go to the colleague who had the job, 11.67 are the extra time at 10 euros an hour, **73.33 are left.** **To Limassol:** official fare 55 ([MKT-F069](https://www.mcw.gov.cy/mtcw/mtcw.nsf/All/183EE38CCFA8A7A7C225870200220959?OpenDocument)), 10 for the colleague, 6.67 for the time, **38.33 left.** The amounts for the colleague and for an hour are **Assumptions**.

| Average driver | Gain a month, euros | Gain in one pass, euros | Of it 9.99 takes | 14.99 | 19.99 | 29.99 |
|---|---:|---:|---:|---:|---:|---:|
| Low: 0.2 filled returns a month | 10 | 61 | 16% | 25% | 33% | 49% |
| Expected: 1.3 filled returns | 66 | 117 | 9% | 13% | 17% | 26% |
| High: 3.0 filled returns | 153 | 203 | 5% | 7% | 10% | 15% |

- A pass always starts with a job, so the gain in one pass is higher than the gain of a month.
- At expected use 9.99 takes 11 percent from a Limassol driver and 6 from a Paphos driver, 19.99 takes 23 and 12.
- A fee due every month would take 98 percent of the gain at low use. So the pass must start with a job.
- Ways home from a hotel in another district wait for the lawyer's yes (question L1 (b)). Until then only about half of these jobs are allowed (**Assumption**), and 9.99 takes about 12 percent, more than our rule below allows.
- If colleagues usually keep twice as much (40 and 20 euros), the average gain falls to 37. Nobody has measured the usual amount (MKT-11).
- **The weak point: a pass with only one job.** At expected use that is 28 of 100 passes, in February 54, in August 13. It takes 26 percent of a Limassol driver's gain and 18 percent of the fare, more than Bolt. For a Paphos driver: 14 and 10 percent.

**Rule for the price (Assumption): a pass takes at most a tenth of the gain.** Ten percent plus VAT is what CABCY asked for, the cheaper passenger app in Cyprus ([CMP-F088](https://cab.com.cy/terms-conditions), a page about four years old). Filled returns a month that a member then needs:

| Price of a pass | 9.99 | 14.99 | 19.99 | 29.99 |
|---|---:|---:|---:|---:|
| Average member | 1.0 | 1.9 | 2.9 | 4.9 |
| Limassol driver | 1.6 | 2.9 | 4.2 | 6.8 |

### 1.2 Compared with Bolt

Bolt takes 15 percent of the fare from taxi drivers in Cyprus ([CMP-F001](https://bolt.eu/en-cy/driver/guide/commissions/)). On an average airport trip of 72.90 euros that is 10.94 euros, for **each** trip. A pass costs 9.99 euros for all jobs of 30 days, at expected use 4.34 a job.

**Do not advertise "cheaper than Bolt".** The colleague who gives the job usually keeps something, and 20 of 105 euros is already 19 percent. The true advantage: the way home would have brought nothing.

### 1.3 Will drivers pay? What we know

We found no survey for Cyprus.

| Who | What they ask | What it tells us |
|---|---|---|
| Job board for chauffeurs, London | 8 pounds a month ([CMP-F141](https://londonchauffeurshub.com/registration-form/)) | A small flat fee exists for such a board |
| ChauffeurMap, London | 15 pounds after two free months. Companies that post pay 50 ([CMP-F148](https://chauffeurmap.com/)) | Drivers **and** companies can pay |
| Netivv, France | 0, 15 or 30 euros. The exchange is only in the paid plans ([CMP-F167](https://www.netivv.com/)) | 9.99 is at the lower end |
| FairTaxi, Ireland | 60 euros a month, free until the app brought 1,000 euros, 90 days at most ([CMP-F245](https://fairtaxi.ie/for-drivers)) | "First earn, then pay" exists. But this app brings passengers |
| Taxi club CTI, Paris | 40 euros a month, free in a month with 1,000 euros of exchanged jobs ([CMP-F174](https://app-clic-taxi.com/en/cgv-club-taxis-independants)) | The opposite rule: the active member is rewarded |
| WhatsApp group with 400 chauffeurs, Coach Hire Exchange | Nothing ([CMP-F146](https://www.chauffeurconnectiongroup.co.uk/chauffeurs/), [CMP-F153](http://www.coachhireexchange.com/)) | **Your real competitor costs nothing** |
| Taxiapp, London | Gave up 20 pounds a month, takes a commission now ([CMP-F248](https://www.taxi-point.co.uk/post/app-shake-up-taxiapp-bins-monthly-subscription-fees-for-10-commission-fees)) | A warning: the flat fee did not pay for the app |

Boards like this ask between 8 pounds and 40 euros a month, many ask nothing. 9.99 is small beside the rent of a taxi licence (3,000 to 18,000 euros a year, [MKT-F026](https://en.politis.com.cy/economy/998170/radical-changes-planned-for-taxis-what-the-reform-brings)). That does not mean that drivers pay it.

### 1.4 The payment test

| Point | Rule |
|---|---|
| Before | In the January talks with drivers ask what they pay today and what an empty way home cost them last month. Do not ask "would you pay?" |
| Who | The **first 30** drivers with two filled returns. Everybody knows this rule before, so it is not a choice of friends |
| When | June 2027, announced on 1 May. If there are fewer than 30 such drivers, wait. The test costs you about 15 hours |
| What they do | Pay 9.99 euros within 7 days by bank transfer. The accountant writes the invoice. Their 30 days start with the next job. Their price stays 9.99 for 24 months |
| What a "no" means | No new job for 30 days. Looking, posting and giving stay free. Without this you only measure politeness. If 12 say no, one driver in eight is missing for a month |
| Result | **18 or more pay: go on.** 10 to 17: ask why, change one thing (first idea: 3.2), repeat with the next 30. 9 or fewer: build no payment software |

**Why 18 and not 12.** A first draft said 12 of 30. That is too low. Six of ten drivers would then take no more jobs, and about half of the filled jobs would be gone (5.1). It is also a weak proof: if in truth only 40 percent would pay, a test with 12 still says "go" in 57 of 100 cases, with 18 in 2. Even 18 of 30 only means a true share between 41 and 77 percent.

## 2. The ways to earn money, compared

All lines: 100 active drivers, 130 finished jobs in an average month, price 9.99 euros. "Left" is after VAT and card fee, before all other costs. The growth column and the shares of drivers who accept a fee are **Assumptions**, the law column is our reading. A pass is due only with a job. So 38 of 100 active drivers pay in an average month (5 at low use, 61 at high use).

| Way | Left a month | Fair for the driver? | Effect on growth | Law and tax | Developer hours | Verdict |
|---|---:|---|---|---|---|---|
| Flat plan from the first day | 159 | No. Pays for a promise | Bad, most do not even start | Simple | 14 to 26 | **No** |
| Flat plan after two filled returns, due every month | 373 | Only in summer | Drivers cancel in November and may not come back | Rules for renewal and cancelling | The same, plus the count of jobs | **No** |
| **Pass of 30 days that starts with a job** | **305** | **Yes. No job, no payment** | **Best: nobody has a reason to delete the app** | Flat fee. **Needs legal advice** (L16) | 22 to 40 | **Yes** |
| Companies that give jobs pay | 95 | Yes | Bad at the start: jobs are scarce | Simple invoice | 8 to 16 (Assumption) | **Later**, from about 30 jobs a month |
| Fleet pays per car | 85 | Yes | Small | Contract about the drivers' data | 36 to 60 | **Later**, when asked for |
| Commission of 10 percent | 370 | Yes, it follows the income | Bad. Two drivers who met once phone each other the next time | Pushes Dromos towards an intermediary. Needs every price | Many | **Never.** It breaks the promise |
| Fee of 1 euro a job (2.95 would equal the pass) | 62 | Yes | Small reason to go around Dromos | Looks like a commission (R8.2) | Some | **No** |
| Advertising | 32 | Yes | Costs trust | Rules for consent | Few | **No** |

- **A commission would bring more** than the pass, even when half of the jobs go around Dromos. But "No commission" is the strongest sentence you have. A commission makes drivers hide prices. In our reading it also moves Dromos closer to a transport intermediary with many more duties ([10, section 8](10-COMPLIANCE.md), also for R8.2).
- **The plan due every month** brings more only on paper: if fewer than 41 of 100 drivers accept it, against 75 for the pass, the advantage is gone.
- **The portal for agencies and hotels** is not the rescue. One company that pays 39 euros brings as much as 4 passes. A portal needs 80 to 132 hours and pays only with about 20 companies ([02, chapter 10](02-BUSINESS-MODEL.md)). First give companies a simple free account.
- **Yearly reports to the tax office (DAC7)** probably apply in every model ([10, section 13](10-COMPLIANCE.md)). Tell drivers before they join. A WhatsApp group reports nothing.

## 3. Your price list, line by line

| Your line | Verdict | Why | Instead |
|---|---|---|---|
| Beta, free | **Yes** | Without jobs there is nothing to sell | A start date for the price, announced 30 days before. No card at registration |
| 9.99 a month (Basic) | **Yes, but not for a calendar month** | One job on the way home leaves 38 to 73 euros more, the pass costs ten. A calendar month would charge drivers in February for nothing | 30 days that start with a job |
| 19.99 a month (Professional) | **Later** | Fair only from three filled returns a month, we expect 1.3. Nothing extra to sell: flight times, analytics and "priority" on today's page do not exist | First 14.99 for new members (3.1) |
| 29.99 a month (Premium) | **No** | Needs five filled returns a month. The high case of the market study is three | Take it off the page |
| Fleet, 49 to 149 | **Later, and only per car** | An average company has 3.5 cars, so 49 euros are 14 a car. Five drivers with single passes pay about 27 euros in an average month | Single passes, one invoice for the company. When three companies ask: about 10 euros a car, from five cars on (49 for 5, 99 for 10, 149 for 15) |
| Enterprise | **No** | No customer, no product | An offer only against a signed order |

**Why not 19.99 at once?** On paper it pays better: with 100 payers a normal month ends at -446 euros with 9.99, 372 with 19.99 and 1,191 with 29.99 ([18, chapter 2](18-FINANCIAL-PROJECTIONS.md)). But at expected use 19.99 takes 17 percent of the gain, so fewer drivers will accept it (**Assumption**).

### 3.1 Recommended price list

| What | Price with VAT | From when |
|---|---|---|
| Looking, posting, giving jobs, alerts, safety (4.1) | Free for ever | Now |
| First two jobs of every driver | Free | Now |
| **Dromos pass: 30 days, any number of jobs** | **9.99 euros** | When the numbers of chapter 5 are reached |
| The first 100 paying members | Keep 9.99 for 24 months | From the first payment |
| Pass for members who join later | 14.99 when the average member has two filled returns a month, 19.99 from three | Not in the first twelve months of the fee |
| Companies that give more than about 30 jobs a month | 39 euros (test 29 to 49) | After a free first year, not before 2028 |

**Higher prices by date of joining, not by functions.** No function is worth ten euros more, and safety, papers and equal chances must never cost extra. Nobody loses what they have, and it needs no new software. At 14.99 you earn the same when 66 of 100 payers stay, at 19.99 when 49 stay.

### 3.2 Rules of the pass

1. The pass starts when an agreed job is the third or a later one, and no pass is running. The price stands on the button.
2. It lasts 30 days and holds any number of jobs. Nothing renews by itself. The next pass starts with the next job.
3. If the first job of a pass is cancelled and no other job takes place in the 30 days, the pass is given back.
4. The money between two drivers has nothing to do with the pass. Dromos never touches it.

**First idea if drivers find one job for 9.99 unfair:** the pass lasts 30 days or until its second job is done, whichever is later. That costs about 11 percent of the income from passes. Ask the lawyer in the same letter (L16).

**If the lawyer sees a fee per job in the pass (L16):** take a flat plan of 9.99 from April to October. It is due every month, after two filled returns. With 100 active drivers it leaves 218 euros a month instead of 305.

### 3.3 What the driver reads

All Greek texts here **need review by a native speaker.**

| Place | English | Greek |
|---|---|---|
| Price page, headline | Simple, clear prices | Απλές, ξεκάθαρες τιμές |
| Price page, free time | Dromos is free today. We tell you the price 30 days before it starts. | Το Dromos είναι δωρεάν σήμερα. Σου λέμε την τιμή 30 ημέρες πριν ισχύσει. |
| The price | €9.99 for 30 days. The 30 days start when you take a job. No job, no payment. | 9,99 € για 30 ημέρες. Οι 30 ημέρες αρχίζουν όταν παίρνεις μια δουλειά. Χωρίς δουλειά, δεν πληρώνεις. |
| Below the price | Your first two jobs are free. No commission. The price is final. | Οι πρώτες δύο δουλειές σου είναι δωρεάν. Χωρίς προμήθεια. Η τιμή είναι τελική. |
| What stays free | You always look, post and give jobs for free. | Πάντα βλέπεις, ανεβάζεις και δίνεις δουλειές δωρεάν. |
| Button that starts a pass | Yes, I take it. My 30 days start today (€9.99) | Ναι, την παίρνω. Οι 30 ημέρες μου αρχίζουν σήμερα (9,99 €) |
| Switch in the settings | I take no more paid jobs | Δεν παίρνω άλλες δουλειές με χρέωση |
| Three days before the end | Your 30 days end on 14 May. Nothing renews by itself. | Οι 30 ημέρες σου τελειώνουν στις 14 Μαΐου. Τίποτα δεν ανανεώνεται μόνο του. |
| Money back | We sent your €9.99 back. The credit note is in your e-mail. | Σου επιστρέψαμε τα 9,99 €. Το πιστωτικό είναι στο email σου. |
| Company | The first year is free for companies. | Για εταιρείες ο πρώτος χρόνος είναι δωρεάν. |

## 4. The other points of your brief

| Point | Verdict | Reason |
|---|---|---|
| Free trial by days | **No** | In 14 days a driver has a filled return only with 25 percent chance in February, 61 in August. Two free jobs prove more |
| Founding member discount | **Yes, small** | The first 100 paying members keep 9.99 for 24 months (3.1). Write: "as long as you do not close your account" |
| Annual plan | **Not in the first year** | With passes an average driver pays 65 euros a year. A yearly ticket for 99.90 is worth it only from 5.8 filled returns a month. Later: for drivers with ten passes a year |
| Lifetime discount | **No** | If the price is 19.99 one day, 100 members at 9.99 for life cost 5,342 euros every year |
| Referral credit | **Yes, small** | Before the fee starts: one free pass on credit (kept for later) for both, after the newcomer's first finished job. After that: one free pass for both, after the newcomer paid the first pass. At most three a year, never cash. Costs 15.85 euros |
| Seasonal subscription, pause | **Not needed** | The pass follows the season by itself. Who takes no job pays nothing |
| Recurring billing | **Not at the start** | A payment link, for companies one invoice a month. By hand a payment takes 3 minutes. Automatic payment costs 1,357 euros of work and pays only from about 150 passes a month |
| Renewal reminder | **Yes** | Three days before the end, with what the pass brought (texts: 3.3 and 5.3) |

### 4.1 Free or paid, by function

- **Free for every checked driver:** see both lists, post and give jobs, say "I'm going back empty", usual routes, matching, alerts, "what Dromos brought me". These functions bring the jobs, and jobs are scarce.
- **Only with a pass:** take more than two jobs, because this is the value.
- **Never for sale:** papers check, block, report, emergency numbers. An earlier alert for a job that fits. A better place in the list, which today's page sells. The sign "papers checked", which today changes with the payment (SEC-25, also QA-24).

### 4.2 Payment providers

| Provider | Fee for 9.99 | What speaks for it | Against it, or open | Verdict |
|---|---:|---|---|---|
| Stripe, card | 0.47 | 1.5% + 0.25 ([PRC-217](https://stripe.com/en-cy/pricing)), 0.7% for billing with invoices, reminders and new attempts ([PRC-221](https://stripe.com/billing/pricing), [PRC-251](https://stripe.com/billing/subscriptions/pricing)). Code exists | Open: fee for payment links, charging a stored card at the moment of a job | **Start here** |
| Stripe, SEPA debit (from the bank account) | 0.42 | 0.35 flat ([PRC-225](https://stripe.com/en-cy/pricing/local-payment-methods)), plus billing | Payers can reclaim for eight weeks ([PRC-226](https://stripe.com/resources/more/payments-in-cyprus)) | Later, for companies |
| Revolut Business | 0.30 | 1% + 0.20 ([PRC-231](https://www.revolut.com/en-CY/business/accept-payments-pricing/)) | Plan from 10 euros a month ([PRC-232](https://www.revolut.com/en-CY/business/business-account-plans/)). Open: can it charge by itself? | Second choice for links |
| Viva | 0.46 | Can repeat charges ([PRC-230, open](https://developer.viva.com/payment-tools/subscriptions/)) | Two different fixed fees were seen ([PRC-229](https://www.viva.com/en-cy/pricing)) | Ask for an offer |
| JCC, the Cypriot card company | Not public ([PRC-237](https://www.jcc.com.cy/jcc-online-solutions/jcc-gateway/)) | Local | Today's code gives the payer nothing (BE-19, also QA-23), repair 12 to 20 hours. Open: price, permission for repeated charges ([PRC-239, open](https://gateway.jcc.com.cy/developer/integration/api/binding_types.html)) | Stays off. Only if drivers cannot pay with Stripe, and with a written offer |

**No:** PayPal, the dearest with 0.69 (which fixed fee applies is open, [PRC-234](https://www.paypal.com/cy/business/paypal-business-fees)), and GoCardless with 0.30 ([PRC-235, open](https://gocardless.com/en-ie/pricing)).

Links marked "open" were not confirmed by a second search. For 100 payments a month all fees lie between 30 and 69 euros. Choose by what works, not by the fee. Avoid disputes (the payer asks the bank for the money back): one costs at least 20 euros ([PRC-223](https://stripe.com/en-cy/pricing)), the income of two passes.

### 4.3 When a payment does not arrive

| Day | What happens | English | Greek |
|---|---|---|---|
| 0 | The pass runs all the same. Notice by alert and e-mail with a new link | Your payment did not arrive. Your agreed jobs stay yours. Please pay within 7 days. | Η πληρωμή σου δεν έφτασε. Οι δουλειές που έκλεισες μένουν δικές σου. Πλήρωσε μέσα σε 7 ημέρες. |
| 3 | Second attempt with the card, reminder | Your payment is still open: €9.99. | Η πληρωμή σου εκκρεμεί: 9,99 €. |
| 7 | Third and last attempt | Please pay today. After this you cannot take new jobs. | Πλήρωσε σήμερα. Μετά δεν μπορείς να πάρεις νέες δουλειές. |
| 8 | Only the free functions (4.1). **Nothing is deleted, no agreed job is lost** | You can still look, post and give jobs. To take one, please pay €9.99. | Μπορείς ακόμα να βλέπεις, να ανεβάζεις και να δίνεις δουλειές. Για να πάρεις μία, πλήρωσε 9,99 €. |
| Later | The driver pays and can take jobs at once. The pass keeps its old end | Thank you. You can take jobs again. | Ευχαριστούμε. Μπορείς να παίρνεις πάλι δουλειές. |

After 90 days the amount is written off, without a collection firm. With a payment link nothing is charged by itself, so only the reminders count. Today none of this exists (BE-20).

### 4.4 VAT, invoice, cancellation, refund

- **VAT.** Show the final price, never "plus VAT". The rate is 19 percent ([PRC-240](https://www.avalara.com/us/en/vatlive/country-guides/europe/cyprus/cypriot-vat-rates.html)). From 9.99 euros 9.52 stay after the card fee, 7.93 once you are registered for VAT. Registration is a duty from 15,600 euros of sales in twelve months (reported, [LEG-F080](https://www.mof.gov.cy/mof/tax/taxdep.nsf/0/590dec597adbde3ac225865700256f7a?OpenDocument=&ExpandSection=1,3,4,5)). Services bought abroad count too ([LEG-F082](https://www.gov.cy/media/sites/167/2026/01/15-VAT-ENGL.pdf)), so the limit comes at about 120 payers a month.
- **Ask the accountant now about registering from the start** (FIN-08, [18, chapter 5.4](18-FINANCIAL-PROJECTIONS.md)). It is worth about 15,600 euros until the end of 2029 on the expected path, if the developer adds Cyprus VAT to the bills.
- **Invoice.** Numbered, one for each pass, by e-mail, at once.
- **Cancellation.** Nothing renews, so there is nothing to cancel. A switch "I take no more paid jobs" prevents a pass by mistake.
- **Refund.** First pass: in full within 14 days, no questions. Wrong charge: within five working days, with a credit note (it takes back an invoice). Dromos down for more than 48 hours: 7 days added. All rules: [10, section 10](10-COMPLIANCE.md) and text 8 of the [draft terms](appendix/LEGAL-TEXTS-DRAFT.md).

## 5. When to charge

### 5.1 Does an early fee harm the board? Yes

Our liquidity model counts how many jobs find a car (matches) at Larnaca Airport. A driver waits up to 90 minutes and takes only jobs to the own district (strict base area rule). It is a simulation, so other documents show 4.4 instead of 4.3. Matches a day, in brackets their share of all jobs:

| Drivers who leave | 15 cars, 10 jobs | The same, when job givers leave too (fewer jobs, so the share looks better) | 25 cars, 10 jobs | 40 cars, 40 jobs |
|---|---:|---:|---:|---:|
| 0% | 4.3 (43%) | 4.3 (43%) | 6.2 (62%) | 25.5 (64%) |
| 20% | 3.7 (37%) | 3.0 (38%) | 5.4 (54%) | 21.8 (54%) |
| 40% | 2.9 (29%) | 1.9 (31%) | 4.3 (43%) | 17.3 (43%) |
| 60% | 2.0 (20%) | 0.9 (23%) | 3.1 (31%) | 12.2 (30%) |

- **When 40 percent leave,** a board with 10 jobs a day loses 30 to 34 percent of its matches. When the job givers leave too, 55 to 57 percent.
- **Only a board that fills about 60 percent of its jobs survives this.** It still fills more than 40 afterwards. A board at 43 percent falls to 29, and a job giver who is helped in three of ten cases goes back to the phone.
- **The fee is small against the damage.** With 50 active drivers and 40 percent leaving, drivers lose 2,229 euros of gain a month. Dromos earns 222. So each euro of fee costs drivers 10.
- Who does not pay can still post and give jobs. So the real damage lies between the columns.

### 5.2 The three numbers

| Number | Value | Why |
|---|---|---|
| Jobs that find a driver | **60 percent of at least 10 jobs a day, for four weeks** (180 filled returns a month) | Enough reserve for a loss of 40 percent |
| Drivers who had two filled returns | **100** | The work that only the fee needs costs about 5,800 euros with lawyer, security test and VAT. 100 drivers pay it back in 15 months, 60 in 25 |
| Payment test | **18 of 30** | Chapter 1.4 |

And three conditions: one full summer has passed, the work of chapter 6 is done, the start lies between April and October.

**The calendar.** On the expected path of [18, chapter 5](18-FINANCIAL-PROJECTIONS.md) the first two numbers are reached in October 2027 and the first pass is sold in April 2028. This assumes a passed payment test. Without the lawyer's yes to L1 (b) the jobs may stay at half of what the market study expects. Then 180 filled returns are never reached, and the fee never starts.

**Opening the registration for everybody and starting the fee are two separate steps.** The first can come after the summer of 2027. The second waits for the numbers. A start in October 2027 instead of April 2028 would bring only 2,300 euros more by the end of 2029.

### 5.3 What the drivers hear

| When | English | Greek |
|---|---|---|
| Registration | Dromos is free today. We tell you the price 30 days before it starts. | Το Dromos είναι δωρεάν σήμερα. Σου λέμε την τιμή 30 ημέρες πριν ισχύσει. |
| After the first filled return | You drove home with a paid job. One more is free. | Γύρισες σπίτι με πληρωμένη δουλειά. Ακόμα μία είναι δωρεάν. |
| 30 days before the start | From 1 April: €9.99 for 30 days. They start only when you take a job. You do not have to do anything. | Από 1 Απριλίου: 9,99 € για 30 ημέρες. Αρχίζουν μόνο όταν παίρνεις δουλειά. Δεν χρειάζεται να κάνεις τίποτα. |
| 3 days before the start | Agreed jobs stay free. The next one starts your 30 days. | Οι δουλειές που έκλεισες μένουν δωρεάν. Με την επόμενη αρχίζουν οι 30 ημέρες σου. |
| End of a pass (example) | Your 30 days are over. You took 2 jobs. You kept €170. Nothing renews by itself. | Οι 30 ημέρες σου τελείωσαν. Πήρες 2 δουλειές. Κράτησες 170 €. Τίποτα δεν ανανεώνεται μόνο του. |
| After 60 days without a job | No job, no payment. Tell us when you go back empty. | Χωρίς δουλειά, δεν πληρώνεις. Πες μας όταν γυρίζεις άδειος. |

The message at the end of a pass, with one small page behind it, is the whole "earnings dashboard" you need (BE-34). Do not promise fuel savings: a filled way home burns the same fuel.

### 5.4 Drivers who do not pay

They stay members with the free functions (4.1) and finish what is agreed. Nobody is shown to others as "not paid".

## 6. Before the first euro

| Before | What | Hours | Where |
|---|---|---|---|
| **Now** | No price, plan, "priority" or "verified with Plus" on any page. A payment never changes the sign "papers checked" | In the first week of [17](17-DEVELOPMENT-ROADMAP.md) | BE-18 (also UX-54, CMP-07), SEC-25 |
| **Test by hand, June 2027** | The lawyer has answered L16 and the terms say what the pass is (about 1,050 euros plus VAT). Every finished job is written down with driver and date | Your work | [10, section 21](10-COMPLIANCE.md), lines 25 to 31 |
| **Fee for everybody** | One price table that page, link and invoice read | 4 to 8 | DR-091: BE-18 |
| | Pass: two free jobs, start, end, give back, price on the button | 8 to 14 | DR-106: **FIN-03**, builds on DB-32 and BE-35 |
| | Invoice, credit note, refund, switch "no more paid jobs" | 10 to 18 | DR-092: LEG-18 |
| | Message and page at the end of a pass | 15 to 26 | BE-34 with DB-32, already in [17](17-DEVELOPMENT-ROADMAP.md) |
| | One outside security test | About 2,000 euros plus VAT, with the lawyer 3,050 | [09, chapter 10.5](09-SECURITY-PRIVACY.md) |
| **Automatic payment,** from about 150 passes a month | Each payment message is stored first and handled once. An unknown price never means "free". The seven days of 4.3 work | 14 to 24 | DR-107: BE-20 (also QA-22, DB-30) |

The four packages with a DR number need 36 to 64 hours ([17, chapter 10](17-DEVELOPMENT-ROADMAP.md)). Order them after a passed payment test, when the numbers of 5.2 are close.

**Accepted when** a test member takes a third job, sees the price on the button and pays. A correct invoice comes. The pass ends without a new charge. After a cancelled job the money comes back.

## 7. Findings

| ID | Priority | Finding | Hours | Chapter |
|---|---|---|---|---|
| FIN-03 | P1 | Nothing in the product can count two free jobs or say how long a pass is valid | 8 to 14 | 3.2, 6 |
| FIN-05 | P1 | Nobody knows whether drivers pay, and the present plan only asks them | You, 15 | 1.4 |
| FIN-06 | P1 | No number says when the fee may start | You, 2 | 5 |
| FIN-04 | P2 | The ladder of three plans has nothing to sell above 9.99 euros | None, inside BE-18 | 3 |
| FIN-11 | P3 | Fleet prices are planned without a number of cars | You, 1 | 3 |

Evidence, solution and acceptance: [register](FINDINGS-REGISTER.md). FIN-01, 02 and 07 to 10 are in [18](18-FINANCIAL-PROJECTIONS.md).

## 8. What could not be checked

| Open | What would settle it |
|---|---|
| Whether drivers pay, and how much | The payment test |
| The usual amount for the colleague who gives a job | The driver diaries in January |
| Is this pass a flat fee or a fee per job? | The lawyer: L16, and R8.2 in [10](10-COMPLIANCE.md) |
| All fees of today. JCC: price and permission. Stripe: fee for links, charging a stored card | The price pages on that day, a written offer, a test account |

No driver, lawyer, accountant or human developer has checked this document yet.
