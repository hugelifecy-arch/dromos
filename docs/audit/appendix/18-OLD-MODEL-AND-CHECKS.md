# Income at other prices, every month, and the check of the old model

*Belongs to [18-FINANCIAL-PROJECTIONS.md](../18-FINANCIAL-PROJECTIONS.md), where the words are explained. State: 24 December 2026. Every amount is a **Calculation** in euros. Numbers of drivers, jobs and payers are **Assumptions**. The tables of chapters 1 and 2 come directly from the money model, which was handed over separately. Amounts are rounded, sums may differ by 1 euro.*

| Chapter | Use it for |
|---|---|
| 1. Income and result at the other prices | The question "and if the pass costs more?" |
| 2. The three paths in detail | Comparing the plan with your real numbers after every gate |
| 3. One-off costs | Asking for offers |
| 4. Corrections to docs/unit-economics.md | Knowing why the old numbers were too good |
| 5. Two results by hand | Checking us |
| 6. How the model was tested | Judging how far you can trust it |
| 7. How to use the model | The next calculation |
| 8. All inputs in order | Knowing which number to measure first |

## 1. Income and result at the other prices

A normal month, registered for VAT, with the same costs as in [18, chapter 2.1](../18-FINANCIAL-PROJECTIONS.md). The table for 9.99 euros stands there. New development and your own pay are not included.

**2,500 and 5,000 payers cannot exist in Cyprus** (MKT-08). Bolt speaks of about 4,400 professional drivers ([CMP-F008](https://www.sigmalive.com/news/market-news/1311228/bolt-epanavevaiwnei-ti-desmefsi-tis-sti-stiriksi-ton-adeiodotimenon-odighwn-taksi)). But a job needs a taxi, and two drivers of one taxi share the same empty ways.

| Paying drivers | 100 | 250 | 500 | 1,000 | 2,500 | 5,000 |
|---|---:|---:|---:|---:|---:|---:|
| **19.99:** income a month | 1,999 | 4,998 | 9,995 | 19,990 | 49,975 | 99,950 |
| 19.99: result a month | 372 | 1,603 | 4,026 | 8,644 | 23,346 | 49,217 |
| 19.99: income a year | 23,988 | 59,970 | 119,940 | 239,880 | 599,700 | 1,199,400 |
| 19.99: result a year | 4,466 | 19,232 | 48,310 | 103,731 | 280,156 | 590,599 |
| **29.99:** income a month | 2,999 | 7,498 | 14,995 | 29,990 | 74,975 | 149,950 |
| 29.99: result a month | 1,191 | 3,649 | 8,118 | 16,828 | 43,805 | 90,133 |
| 29.99: income a year | 35,988 | 89,970 | 179,940 | 359,880 | 899,700 | 1,799,400 |
| 29.99: result a year | 14,286 | 43,782 | 97,410 | 201,932 | 525,656 | 1,081,601 |
| **Mix:** income a month | 1,399 | 3,498 | 6,995 | 13,990 | 34,975 | 69,950 |
| Mix: result a month | -119 | 375 | 1,571 | 3,734 | 11,071 | 24,666 |
| Mix: income a year | 16,788 | 41,970 | 83,940 | 167,880 | 419,700 | 839,400 |
| Mix: result a year | -1,426 | 4,502 | 18,850 | 44,811 | 132,855 | 295,998 |

"Mix" means: 70 percent pay 9.99, 20 percent 19.99 and 10 percent 29.99, on average 13.99.

## 2. The three paths in detail

One hired developer at 60 euros an hour from 4 January 2027 (optimistic: two from March). "Result before building" is income minus VAT, card fees and running costs.

The model counts a driver as active until they leave for good. A pause in winter is not leaving. So your own count of the last 30 days can be lower in winter.

### 2.1 By year

| Path, year | Active drivers at the end | Filled returns | Income | Result before building | Building and one-off costs | Money since the start |
|---|---:|---:|---:|---:|---:|---:|
| Cautious, 2027 | 54 | 439 | 0 | -8,646 | 70,500 | -79,146 |
| Cautious, 2028 | 78 | 751 | 0 | -11,283 | 0 | -90,429 |
| Cautious, 2029 | 90 | 923 | 0 | -11,303 | 0 | -101,733 |
| Expected, 2027 | 122 | 1,344 | 0 | -9,809 | 96,680 | -106,489 |
| Expected, 2028 | 191 | 2,037 | 6,356 | -6,418 | 18,933 | -131,839 |
| Expected, 2029 | 233 | 2,590 | 9,955 | -3,052 | 0 | -134,891 |
| Optimistic, 2027 | 217 | 3,407 | 3,135 | -8,811 | 115,613 | -124,424 |
| Optimistic, 2028 | 349 | 6,710 | 19,269 | 3,296 | 1,357 | -122,485 |
| Optimistic, 2029 | 446 | 9,193 | 26,824 | 4,309 | 0 | -118,176 |

- **The first month without a loss** comes in April 2028 on the optimistic path. Until then this path needs 125,000 euros, and only 9,400 of it are running losses. On the cautious path this month never comes, on the expected path not before 2030. The best month of the expected path is August 2029 with -15 euros.
- **The limit for VAT** (15,600 euros of sales in twelve months) is reached only on the optimistic path, in September 2028. On the other two paths the VAT in the bills you pay is lost by our reading, unless Dromos registers earlier (FIN-08).

### 2.2 The expected path by quarter

| Quarter | Active drivers | Filled returns | Income | Result before building | Building and one-off costs | Money since the start |
|---|---:|---:|---:|---:|---:|---:|
| Q1 2027 | 42 | 41 | 0 | -1,999 | 42,476 | -44,475 |
| Q2 2027 | 95 | 332 | 0 | -2,371 | 28,024 | -74,870 |
| Q3 2027 | 103 | 571 | 0 | -2,629 | 13,090 | -90,589 |
| Q4 2027 | 122 | 400 | 0 | -2,810 | 13,090 | -106,489 |
| Q1 2028 | 142 | 278 | 0 | -3,111 | 18,933 | -128,533 |
| Q2 2028 | 161 | 525 | 1,889 | -1,316 | 0 | -129,849 |
| Q3 2028 | 177 | 736 | 2,410 | -824 | 0 | -130,673 |
| Q4 2028 | 191 | 497 | 2,056 | -1,166 | 0 | -131,839 |
| Q1 2029 | 203 | 318 | 1,595 | -1,610 | 0 | -133,449 |
| Q2 2029 | 215 | 710 | 2,638 | -619 | 0 | -134,069 |
| Q3 2029 | 224 | 948 | 3,141 | -143 | 0 | -134,211 |
| Q4 2029 | 233 | 614 | 2,580 | -680 | 0 | -134,891 |

- **Winter.** From January to March 2029 the pass brings 1,595 euros, from July to September 3,141. Nobody has to cancel in winter, because the pass starts only with a job. The model follows the airport passengers of each month ([MKT-F099](https://www.hermesairports.com/corporate/doing-business-with-us/statistics/passenger-traffic)): 0.47 of an average month in February, 1.57 in August.
- **Churn.** 442 drivers join in three years, 209 leave again.

### 2.3 The expected path by month

Write your real numbers next to this table after every gate and every quarter. Income minus running costs and card fees is the result before building.

| Month | Active drivers | Filled returns | Income (passes paid) | Running costs and card fees | Building and one-off costs | Money since the start |
|---|---:|---:|---:|---:|---:|---:|
| January 2027 | 0 | 0 | 0 | 389 | 14,068 | -14,458 |
| February 2027 | 12 | 7 | 0 | 669 | 17,474 | -32,602 |
| March 2027 | 42 | 33 | 0 | 940 | 10,933 | -44,475 |
| April 2027 | 54 | 71 | 0 | 700 | 10,710 | -55,885 |
| May 2027 | 74 | 107 | 0 | 820 | 11,067 | -67,772 |
| June 2027 | 95 | 154 | 0 | 851 | 6,248 | -74,870 |
| July 2027 | 99 | 185 | 0 | 896 | 4,363 | -80,130 |
| August 2027 | 101 | 206 | 0 | 866 | 4,363 | -85,359 |
| September 2027 | 103 | 179 | 0 | 866 | 4,363 | -90,589 |
| October 2027 | 109 | 184 | 0 | 926 | 4,363 | -95,879 |
| November 2027 | 116 | 114 | 0 | 957 | 4,363 | -101,199 |
| December 2027 | 122 | 103 | 0 | 927 | 4,363 | -106,489 |
| January 2028 | 129 | 80 | 0 | 1,036 | 4,363 | -111,888 |
| February 2028 | 136 | 83 | 0 | 1,037 | 9,100 | -122,025 |
| March 2028 | 142 | 115 | 0 | 1,038 | 5,470 | -128,533 |
| April 2028 | 149 | 152 | 559 (56) | 1,065 | 0 | -129,038 |
| May 2028 | 155 | 174 | 631 (63) | 1,069 | 0 | -129,475 |
| June 2028 | 161 | 200 | 699 (70) | 1,072 | 0 | -129,849 |
| July 2028 | 166 | 237 | 774 (77) | 1,076 | 0 | -130,151 |
| August 2028 | 171 | 266 | 831 (83) | 1,080 | 0 | -130,400 |
| September 2028 | 177 | 234 | 806 (81) | 1,079 | 0 | -130,673 |
| October 2028 | 182 | 233 | 817 (82) | 1,080 | 0 | -130,936 |
| November 2028 | 186 | 139 | 642 (64) | 1,072 | 0 | -131,366 |
| December 2028 | 191 | 124 | 598 (60) | 1,071 | 0 | -131,839 |
| January 2029 | 195 | 95 | 500 (50) | 1,066 | 0 | -132,405 |
| February 2029 | 199 | 95 | 496 (50) | 1,067 | 0 | -132,976 |
| March 2029 | 203 | 128 | 598 (60) | 1,072 | 0 | -133,449 |
| April 2029 | 207 | 210 | 808 (81) | 1,082 | 0 | -133,724 |
| May 2029 | 211 | 235 | 881 (88) | 1,086 | 0 | -133,929 |
| June 2029 | 215 | 265 | 949 (95) | 1,089 | 0 | -134,069 |
| July 2029 | 218 | 310 | 1,027 (103) | 1,093 | 0 | -134,135 |
| August 2029 | 221 | 342 | 1,081 (108) | 1,096 | 0 | -134,150 |
| September 2029 | 224 | 296 | 1,033 (103) | 1,094 | 0 | -134,211 |
| October 2029 | 227 | 292 | 1,033 (103) | 1,095 | 0 | -134,273 |
| November 2029 | 230 | 172 | 805 (81) | 1,084 | 0 | -134,552 |
| December 2029 | 233 | 151 | 743 (74) | 1,082 | 0 | -134,891 |

Until April 2028 nobody pays, except the 30 drivers of the payment test in June 2027. They are not in the income (at most 300 euros). With a start of the fee in October 2027 only 2,300 euros more would come in by the end of 2029.

## 3. One-off costs

Without VAT. The stages are those of [18, chapter 6.1](../18-FINANCIAL-PROJECTIONS.md).

| Item | Expected (range) | Stage | Basis |
|---|---:|---|---|
| Lawyer: three letters with 5, 11 and 2 questions, counted with 5, 10 and 3 hours | 6,300 (3,600 to 9,000) | 1, 2, 5 | 200 to 500 euros an hour ([PRC-287](https://www.chambersandco.com/cyprus-legal-fees/)). 18 hours: Assumption |
| Agreement for job givers, privacy notice, terms | 1,500 (600 to 3,000) | 1, 2 | 200 to 1,000 for each text, seen once ([PRC-320](https://www.soneverse.com/lawyer-fees-in-cyprus-a-comprehensive-guide/)) |
| Accountant, first meeting | 500 (300 to 1,000) | 1 | Assumption, no price found |
| Driver diaries and counting at the airport | 800 (400 to 1,200) | 1 | Assumption of the market study |
| New company, only if none can be used | 2,025 (0 to 2,675) | 2 | [LEG-F202](https://www.legal500.com/intelligence/cyprus/corporate-commercial-law/cyprus-company-registration-cost-2026-fees), [LEG-F203](https://www.easycorporate.com.cy/blog/cyprus-company-setup-cost) |
| Two used phones for tests, if you have none | 400 (0 to 600) | 2 | Assumption |
| Web addresses, first SMS pack | 91 | 2 | Price lists in [12](../12-INFRASTRUCTURE.md) |
| Greek and Russian texts read by native speakers | 500 (200 to 900) | 3 | Assumption: about 1,520 words per language, no price found |
| Logo, app icon, share picture | 400 (200 to 800) | 3 | Assumption, no offer seen |
| Trademark in Cyprus, two classes | 223 | 3 | [LEG-F205](https://www.intellectualproperty.gov.cy/en/intellectual-property-rights/trademark/1-lifecycle/1-registering-a-trademark/1-guidance/registering-a-national-trademark/applying-for-national-trademark) |
| Security test by an outside person | 2,000 (1,000 to 3,400) | 5 | Assumption: 20 to 40 hours. Ask two offers |
| **Sum** | **14,739 (6,614 to 22,889)** | | |

## 4. Corrections to docs/unit-economics.md

The document says itself that there is "no right number yet" (line 207). This table leads from its result to the new one: base case, one month with 100 payers. Its cost amounts stand only in the code (`src/lib/services/unit-econ/model.ts:233-241`).

| Step | Lines | Euros |
|---|---|---:|
| Result in docs/unit-economics.md | 104 to 120 | 1,319 |
| No fee per job. That is a small commission, and the promise is: no commission | 27 to 29, 108 | -844 |
| No hotels. There is no product for them, and no hotel was asked | 30 to 31, 109 | -1,185 |
| 100 payers at 9.99 instead of 19 and 29 | 24 to 26 | -1,151 |
| VAT that is inside the price | missing | -160 |
| Card fees: 100 single payments instead of a flat 30 | 45 to 52 | -17 |
| Tools: real prices instead of 330 | 45 to 52 | +239 |
| Bookkeeping, audit and lawyer instead of 200 for legal | 45 to 52 | -215 |
| A developer who keeps the app safe | missing | -240 |
| A helper for 20 hours of support | missing | -243 |
| Marketing 100 and 150 for new drivers instead of 800 | 54 | +550 |
| **New result, with 1,500 euros for you as in the old model** | | **-1,946** |
| New result, your work unpaid | | -446 |

Also wrong:

- **Too many jobs (73 to 127).** It counts 175 and 1,875 a month. The market study expects 11 and 131 (MKT-09).
- **A driver pays back in 2.1 months (118, 124 to 126).** With VAT, card fees and help it is 11 months.
- **"Realistic ceiling" of 180,000 euros income and 100,000 left (151 to 155).** It needs 7,500 jobs a month, 72 percent of all taxi trips on the three airport routes. At best it is about 61,000 and 36,000 ([18, chapter 8](../18-FINANCIAL-PROJECTIONS.md)).
- **A hotel is worth 14 times a Plus driver (168 to 172).** 79 against 19 euros is 4.2 times.

**What is right in it, and stays (163 to 189):** Cyprus alone is no market for investors who want fast growth. The winter valley is real. Income per driver is small. A short payback means nothing before you know how many drivers leave.

**What to do with it (FIN-01):** write "old, not valid, see 18-FINANCIAL-PROJECTIONS.md" at the top, together with the other old documents (BIZ-03). Remove the old calculation from the code with the next clean-up. Two models are two truths.

## 5. Two results by hand

1. **One payment of 9.99.** 9.99 ÷ 1.19 = 8.395, so 1.595 is VAT. Card fee: 9.99 × 2.2% + 0.25 = 0.470. Left: 8.395 - 0.470 = 7.925, rounded **7.93**.
2. **August 2028, expected path.** 171.5 active drivers. 41.3 of them said no to the pass and take no jobs. The other 130.2 × 1.3 × season 1.57 = 266 filled returns, 2.04 for each. Share of time with a pass: 2.04 ÷ (1 + 2.04) = 67.1%. 123.9 drivers have accepted the pass, so 83.15 passes × 9.99 = **830.71** euros. Running costs 1,040.51 and card fees 39.06: result **-248.87**. The model counts with all decimals, so the last digit can differ when you calculate by hand.

## 6. How the model was tested

- The model has 83 checks of its own, and all pass.
- A second reviewer built a separate model from the same inputs, without reading the first one. The review found two mistakes, both corrected here: 3,249 euros of building were booked in the wrong quarter of 2027, and the ceiling of the three districts was twice too high.
- Now both models give the same money to the cent, for all 36 months of all paths.
- Of twelve faults built in on purpose, eleven were noticed. The twelfth changes no result.

This shows that the arithmetic is right. It does not show that the assumptions are right.

## 7. How to use the model

It is a small program with a description. After every gate put in the real numbers, run it and read the new tables. An input can also be tried without saving it. When the inputs change, the numbers in document 18 do not change by themselves: correct them by hand.

## 8. All inputs in order

What one input changes in 2029 on the expected path, when all others stay. The base result is -3,052 euros. The first five stand in [18, chapter 7](../18-FINANCIAL-PROJECTIONS.md), with the reasons why two of them mislead. The values for bookkeeping, audit, tools and card fee rest on **Reported** prices. The price of the pass is our choice. All others are **Assumptions**.

| Input | We count with | Worse value | Result 2029 | Better value | Result 2029 | Difference |
|---|---:|---:|---:|---:|---:|---:|
| New drivers a month | 12 | 6 | -10,103 | 18 | -192 | 9,910 |
| Developer hours a month to keep the app safe | 4 | 10 | -8,193 | 2 | -1,338 | 6,854 |
| Price of the pass | 9.99 | 7.99 | -5,001 | 14.99 | 1,665 | 6,666 |
| Cash for one new driver | 15 | 50 | -8,092 | 5 | -1,612 | 6,480 |
| Filled returns per driver and month | 1.3 | 0.9 | -4,862 | 2.2 | -584 | 4,278 |
| Drivers who leave, a month | 4% | 6% | -5,117 | 2.5% | -1,016 | 4,101 |
| Share who accept the pass | 75% | 60% | -4,949 | 85% | -1,787 | 3,162 |
| Bookkeeping a month | 150 | 300 | -5,194 | 100 | -2,338 | 2,856 |
| Marketing a month | 100 | 300 | -5,452 | 50 | -2,886 | 2,566 |
| Tools a month | 88 | 227 | -5,039 | 55 | -2,583 | 2,456 |
| Price of a developer hour | 60 | 85 | -4,480 | 45 | -2,195 | 2,285 |
| Audit a year | 1,500 | 2,500 | -4,242 | 1,000 | -2,457 | 1,785 |
| Lawyer a year, after the first | 480 | 1,500 | -4,266 | 0 | -2,481 | 1,785 |
| Card fee | 1.5% | 2.8% | -3,181 | 1.5% | -3,052 | 129 |

The line for the price assumes that nobody turns away because of it: 75 percent accept at every price. If only 65 percent accept 14.99, the year ends at -94 euros ([18, chapter 8](../18-FINANCIAL-PROJECTIONS.md)).
