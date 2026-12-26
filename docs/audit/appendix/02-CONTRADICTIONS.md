# All 16 contradictions and confusing words, with file and line

*Belongs to [02-BUSINESS-MODEL.md](../02-BUSINESS-MODEL.md), chapter 3. State: commit 4684151, 24 December 2026. All quotations are **Verified** by reading. The column "Correct version" is a **Recommendation**.*

"Strategy" means `docs/cyprus-taxi-empty-leg-strategy.md`. 32 more statements to correct, mostly numbers about the market and the law, stand in part 3 of [SOURCES-03-COMPETITORS-AND-MARKET.md](SOURCES-03-COMPETITORS-AND-MARKET.md). What the product says against the law stands in [10, chapter 17](../10-COMPLIANCE.md).

## 1. Money

| What is written | Where | Problem | Correct version |
|---|---|---|---|
| "No commission" and "15% commission", 8 and 3 percent for paying members | `src/app/page.tsx:9` against `src/app/pricing/page.tsx:14, 27, 43`, `src/app/app/upgrade/page.tsx:19, 30, 44`, `src/app/app/earnings/EarningsClient.tsx:102-105` | The main promise is broken. A note in the code plans to "activate" commissions after the beta (`src/lib/config/beta.ts:4`) | No commission, also not in settings and plans (BE-18) |
| A fee per job of 0.50 to 1.00 euro. "Position it as a 'listing fee,' not commission" | Strategy 24-27, `docs/unit-economics.md:27-29` | For the driver this is a commission. The advice to give it another name is public | One pass for 30 days, no fee per job (BIZ-03) |
| Four price lists: 4.99 / 14.99, 9.99 / 29.99, 19 / 29, and 9.99 / 19.99 / 29.99 | `src/lib/constants.ts:11-14`, `src/app/api/payments/jcc/checkout/route.ts:34-37`, `docs/unit-economics.md:24-26`, your brief | Nobody can say what Dromos costs | 9.99 euros for 30 days, after two free jobs. Nothing renews by itself |
| "Driver subscriptions aren't where the platform earns" | `docs/unit-economics.md:179-183` | The start page tells drivers that the flat fee is the business. This document says that hotels pay | Drivers pay, late and little. No hotel income is planned |
| "The asking price goes to the seller" | `src/app/app/ride/[id]/page.tsx:209` | Right only when the driver collects the fare. Wrong when the customer already paid, and wrong for an empty car | "You collect 105 euros and give 20 to your colleague, today" (LEG-03) |
| One big price beside "Fare included" | `src/components/ui/LegCard.tsx:86-95` | Which amount? Who pays it? | Two amounts, each with a payer (LEG-03) |
| "Ceiling (90%, legal cap)" and a lower limit | `src/app/app/ride/[id]/page.tsx:186-203`, `src/app/api/empty-legs/route.ts:106-134` | No such law was found (LEG-02). From Larnaca to Paphos the rule refuses the fare of 105 euros, and also 0 to 40 euros between two drivers | No limits. The official fare is information |
| "They keep the passenger; the fare stays with you" | `src/app/app/handoff/[legId]/page.tsx:153-156` | The opposite of the cover rule: whoever drives keeps the fare | "Your colleague drives and keeps the fare, unless you agree something else" (BIZ-04) |

## 2. Words

| What is written | Where | Problem | Correct version |
|---|---|---|---|
| "Sell your empty leg", "buy and sell empty legs", "another verified driver picks them up" | `src/app/page.tsx:6, 35`, `src/lib/constants.ts:2`, `README.md:8-11` | Nobody buys an empty trip. A colleague gives a job | "A paid job on your way home" |
| "Discount voucher" | `src/app/app/ride/[id]/page.tsx:203`, strategy 174-178 | In Cyprus a voucher is the paper for a passenger who is collected by name | Use the word only for that paper (UX-42) |
| "Handoff" | `src/app/app/ride/[id]/page.tsx:359` and `376-397` | One word for "confirm the agreement" and for "pass the job on" | "Agreed" and "Ask a colleague to cover" (UX-42) |
| "Airport Queue", "queue positions" | `src/app/page.tsx:8` | A second line next to the official one makes enemies at the rank | A note without number and price (LEG-07) |

The full list of words, old and new: [05-WORD-LIST.md](05-WORD-LIST.md).

## 3. Promises

| What is written | Where | Problem | Correct version |
|---|---|---|---|
| "Every member is ... verified before activation", and a "Verified profile badge" as a paid function | `src/app/page.tsx:7`, `src/app/pricing/page.tsx:44` | Not true until the licence check is complete (LEG-10). The price page sells the sign of trust (SEC-25) | "We check licence, vehicle and insurance before the first job", once it is true. Trust is never for sale |
| A price for hotel guests, "all fares anchored to the Cyprus Ministry of Transport tariff" | `src/app/concierge/embed/[slug]/page.tsx:158-175` | We ran the code: Larnaca to Paphos costs 56 to 66 euros there, depending on the month. The fare in use is 105 ([02, chapter 4.2](../02-BUSINESS-MODEL.md)) | Switch it off (LEG-16) |
| "currently onboarding partner hotels and travel agencies". "The guest trip is in the driver queue". A planned "passenger booking page" | `src/app/concierge/(portal)/page.tsx:179-180`, `new/page.tsx:157`, `docs/cyprus-taxi-technical-spec.md:100-102` | No hotel is connected, no booking reaches a driver. A page for passengers breaks principle 3 | Switch the hotel area off (UX-58), delete the plan |
| Five free listings a week "to seed scarcity later", and "driver supply lock-in ... makes switching costly" | Strategy 22, 207-209 | Dromos has too few jobs, never too many. Lock-in is the opposite of "no boss" | Posting is free without limit. Drivers can take their data along (BIZ-03) |
