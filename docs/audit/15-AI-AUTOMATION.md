# 15 AI and automation: what helps, what does not, and what it costs

*Where do artificial intelligence (AI) and simple automation help Dromos? How good are they today? What do your 17 ideas bring and cost?*

*Basis: code version 4684151, read and run on 24 December 2026 in a local copy, with 164 invented messages and 95 texts of a second AI reviewer. No AI model was called, because no keys exist. Facts about other companies are **Reported**, mostly from search results. A source marked "open" is weak. Unless marked, statements about today are **Verified**, statements about the target **Recommendations**.*

## In short

**What to do first.** Leave the message bot and voice switched off. In January let five drivers dictate jobs into their phone (chapter 6). From the phone trial on (3 February 2027 at the earliest) collect 120 real booking messages, with permission and without names. The first 60 show whether "paste a job" is worth building: the app fills the form from a pasted message.

1. **Nothing in Dromos uses AI today.** The present text reader, a list of rules, understood 12 of 40 test jobs, 7 of them with a wrong route, day or time.
2. **Better rules go a long way, free of charge and inside the phone.** Our proof, a small trial reader, found route, day and time in 14 of 20 fresh jobs, the present reader in 2. But 4 of the 20 had a wrong value, so a person must check every field.
3. **Two mistakes of the proof are dangerous.** It read "tomorrow afternoon 3:30" as 3:30 at night without a question, and 8 of 11 cancellations as jobs. Its version 3 repairs both, but was tried only on invented sentences.
4. **11 of your 17 ideas need no AI,** only dates, sums and clear rules. In the first six months Dromos needs no paid AI service.
5. **Voice moves from P1 to P4.** For an empty way home two taps take 4 to 7 seconds, speaking takes 14 to 21 (**Calculation**).
6. **"Paste a job" waits for two answers:** the test, and whether at least 3 of your first 5 job givers still send text messages eight weeks after the new posting form opens. Then build it in the second half of 2027, first for your own desk. It saves only about 7 seconds a job. It pays only if companies hand over more jobs.
7. **Cost.** Recommended: 46 to 72 developer hours, 2,760 to 4,320 euros, 0 euros a month. The rest waits: 106 to 174 hours, and 1.26, 6.82 and 37.31 euros a month at 50, 250 and 1,000 active drivers. The reasons to wait are wrong facts, personal data and developer time, not the monthly price.
8. **Not known:** how drivers in Cyprus write, and how well a model or speech recognition understands them.

## 1. What exists today

### 1.1 The parts

| Part | What it does | Main fault |
|---|---|---|
| Text reader, `whatsapp/parser.ts` | Rules: text to route, day, time, price | Chapter 2, BE-30 (also QA-31) |
| Speech to text, `ai/transcribe.ts` | **AI** of OpenAI | Always told "this is Greek" (`whatsapp/voice.ts:124`). Russian cannot be stored (`012_ai_extractions.sql:30`) |
| Transcript (the written speech) to fields, `ai/extract.ts` | **AI** of Anthropic | Section 1.3 |
| Flight matching, `flight-match/` | Adds fixed points | Asks for columns that do not exist (BE-24, also QA-30) |
| Flight check, `src/app/api/flights/check` | **Invents an arrival time** | On for signed-in users. Remove it now (BE-14) |
| Demand map, `heatmap/tiles.ts` | Arithmetic | Always an error (BE-26) |

The folders are under `src/lib/services/`. Access keys alone would repair none of this. **What is right and stays:** nothing is published before the driver answers "YES".

### 1.2 Models that end (AI-02)

- **Speech, `whisper-1`** (`ai/transcribe.ts:12`): 26 February 2027, day 54 of your calendar ([PRC-270](https://developers.openai.com/api/docs/deprecations)).
- **Reserve language model, `gpt-4o-mini`:** 14 January 2027, day 11 ([PRC-271](https://developers.openai.com/api/docs/deprecations)). It stands only in the plan (`cyprus-taxi-technical-spec.md:352`).
- **Language model, `claude-haiku-4-5-20251001`** (`ai/extract.ts:27`): no end date known on 10 December 2026, but no longer the newest generation.

### 1.3 Faults in the AI step (AI-03)

- **Wrong clock.** The model is told "current time (Europe/Nicosia)", but gets world time (`whatsapp/handler.ts:163`, `ai/extract.ts:63`). "In 40 minutes" comes out 2 to 3 hours too early. Shortly after midnight "Friday" and "15/1" land a day late (**Calculation**).
- **Mixed-up airport.** LCA, the code of Larnaca, also stands under Paphos (`extract.ts:128`).
- **Lost facts.** Airport, seats, child seat, flight and kind of job have no field.
- **Guessing.** No day becomes "today" (`extract.ts:151`), a missing certainty becomes 0.7 (`:214`), a day 400 days ahead is accepted (`:204`).
- **No question.** A text without a time is thrown away (`:153`).
- **Wrong check sentence.** The bot asks "tomorrow 18:30?" also for a trip in five days (`whatsapp/replies.ts:109-110`).

### 1.4 Savings and tests that exist only on paper (OPS-14)

Three things in `cyprus-taxi-technical-spec.md` do not exist:

- **"Measured savings" of about 60 percent** (lines 363-369). The model stores a repeated instruction only from 4,096 tokens on (a token is a piece of a word). This one has roughly 600 to 1,000.
- **One payment for a route that is sent daily** (line 361). The store compares recordings, and two are never identical (`whatsapp/voice.ts:98`).
- **Tests with "50 real Greek voice notes"** (line 412). All tests of this step use made-up answers.

## 2. How well does the present text reader work? (AI-01)

### 2.1 The test

48 messages, 12 each in Greek, Greeklish (Greek in Latin letters), English and Russian: short, without accents, with airport codes, flight numbers and corrections. 40 are jobs. 8 are not: news, questions, talk about prices. The right answers were written by hand and sealed before any reader ran.

**Missing** means: the app can ask, no harm. **Wrong** means: the reader states something false and sends a car to the wrong place.

### 2.2 The result

- **28 of 40 jobs:** "I did not understand."
- **12 understood** (true share probably 18 to 45 percent): 7 with a wrong route, day or time, 1 without a time, 4 right. For 10 of them the bot asks for the price or the time and forgets the rest.
- **0 of 40 read completely, no Russian job understood.** On short sentences like its own tests it reads 21 of 33 completely.
- **2 of 8 messages that are no job become a listing:** warnings about a police check and an accident. In a second set also a **cancellation**.

### 2.3 Sentences it reads wrongly with full certainty (1.0)

- Λάρνακα Λεμεσός αύριο στις 6 το απόγευμα €35 (tomorrow at 6 in the evening): **06:00 in the morning**
- To Limassol from Larnaca tomorrow 18:30 €35: **from Limassol to Larnaca**
- Larnaca Limassol tomorrow 2 American tourists 15:30 €35: **02:00 at night**

So the number for certainty is worthless. More: [test results](appendix/15-TEST-RESULTS.md).

### 2.4 The sentence of your brief

"Tomorrow 15:30 from Paphos to Larnaca Airport, returning empty, Mercedes V-Class, six seats." Day and time are read correctly today, the rest is not:

| Fact | Today | What should come out |
|---|---|---|
| Kind | Not read | Empty car |
| From, to | Paphos, Larnaca. **The airport is lost** | Paphos, Larnaca Airport |
| Seats | Not read, the bot would store 4 | 6 |
| Mercedes V-Class | Ignored | Taken from the registered car |
| Next step | "What price?", then everything is forgotten | "Which way is your car empty?" |

The question is needed: either the car drives empty to the airport, or it brings a passenger there and returns empty. An empty car has no price, so today's question is wrong. Our proof gives the right column, without the car ([as data](appendix/15-PASTE-A-JOB.md)).

## 3. How far do simple rules go? (AI-06)

### 3.1 The proof

We wrote a small reader: about 320 lines and 41 places in Greek, Latin and Cyrillic letters. It marks every value as "read" or "please check" and asks when something is open. It adds 15 kilobytes to the app and needs 1 to 3 milliseconds per message on our computer.

[The reader](appendix/15-reader.ts) and [its places](appendix/15-places.ts): proof, version 3, tested only on invented messages, not part of the product.

### 3.2 The result

Right / missing / wrong, all languages. "Set F" is 24 fresh messages. The two columns are different messages, so compare only roughly.

| Field | Present reader, 48 messages | New reader, version 2, set F |
|---|---|---|
| Job or no job | 18/28/2 | 24/0/0 |
| From and to | 11/28/1 | 15/3/2 |
| Day | 4/25/5 | 16/3/0 |
| Time | 9/29/2 | 15/2/2 |
| Kind of job | 0/33/0 | 18/1/1 |
| People or seats | 0/24/0 | 10/3/1 |
| Suitcases, child seat, flight | 0/19/0 | 7/1/0 |
| Sum of money | 2/14/0 | 3/3/0 |
| Whose money it is, second trip | 0/5/0 | 0/6/0 |

**The honest number is set F,** because the rules were not changed after its run. Of its 20 jobs:

- **Route, day and time right: 14** (70 percent, probably 48 to 85). Present reader: 2.
- **Everything right: 9** (45 percent, probably 26 to 66), except whose money it is, which the app always asks. Present reader: 0.
- **At least one wrong value: 4** (20 percent). Present reader: 2.

Route, day and time right by language, of 5 each: Greek 2, Greeklish 5, English 4, Russian 3. Of the 6 wrong values 4 looked certain: "tonight 11:30" read as morning, Limassol instead of Limassol Marina, 2 people instead of 3, a call for cover read as a normal job. Version 3 still has the last three.

This holds only for messages like these. In 12 messages of the second AI reviewer version 2 had route, day and time right in all 9 jobs, and everything in 5. But it read **1 cancellation as a job**. All sets: [test results](appendix/15-TEST-RESULTS.md).

### 3.3 The dangerous mistakes, and the lesson

**A wrong time is worse than no time.** So the second AI reviewer wrote 59 short sentences aimed at such mistakes, and then repaired the rules. Version 2, before the repair, handled 19 properly. Version 3 handles 58.

| What the sentences test | Version 2 | What it did wrong | Version 3 |
|---|---|---|---|
| Part of the day before the time: "αύριο απόγευμα 3:30", "tomorrow afternoon 3:30" | **0 of 14** | 3:30 at night, looking certain | 14 of 14 |
| No part of the day: "tomorrow 3:30" | 1 of 5 | The same | 5 of 5, it asks |
| Cancellation: "ακυρώθηκε το αυριανό", "отменяется" | **3 of 11** | 8 read as a job without a warning | 11 of 11 |
| Day: sent after midnight, "next Friday", time has passed | 2 of 9 | One of two possible days, looking certain | 9 of 9, it asks |
| Airport or town | 2 of 5 | Town instead of airport | 4 of 5 |
| Money: "1.200 euro", "12.50€", two sums | 4 of 8 | 200, 50, one sum forgotten | 8 of 8 |
| Other ways to write a time | 7 of 7 | | 7 of 7 |

24 more sentences were all handled properly. **But the same reviewer wrote them and the repair. So version 3 has no honest number yet.**

**A test by the person who writes the rules proves almost nothing.** On our own second set the reader scored 100 percent, on sentences of others 42. So chapter 7 asks for real messages by other people.

### 3.4 What rules miss, and when a language model would help

Rules miss places that are not on the list (Pyla, Kourion, hotels) and times in words ("in two hours", "через два дня"). They also miss dialect and several jobs in one text. The cure: a longer list, new words from real corrections, or a question.

A language model could try the texts that rules read only in part, 11 of 20 in set F. **Its accuracy is not measured.**

**Saved time alone does not pay for it.** At 250 active drivers ([18](18-FINANCIAL-PROJECTIONS.md) expects 233 at the end of 2029) about 110 texts a month would go to a model. At 10 seconds saved each (**Assumption**) that is 3 euros a month, at 1,000 drivers 37. Building it costs 960 to 1,560 euros.

**Its gate** (a condition that must be true before we build): after 8 weeks of use, users give up more than 1 in 10 pasted jobs because the rules did not understand them. And the model passes chapter 7 on the same locked messages.

## 4. Your 17 ideas

AI means here a trained model that reads, listens or writes. A fixed calculation is a rule. **No AI, 11 ideas:** 1, 4, 7, 8 and 11 to 17. **Rules first, a model perhaps later:** 2 and 5. **AI would do the main work:** 3, 6, 9 and 10. For 9 and 10 a version without AI comes first.

### 4.1 Advice, cost, priority

One developer at 60 euros an hour (**Assumption**). A number like BE-12: that finding already counts these hours. Do not add them twice. Monthly cost: at 50 / 250 / 1,000 active drivers.

| Idea | Our advice | Hours | Euros once | Euros a month | Priority |
|---|---|---|---|---|---|
| 1 Transfer matching | Rules | 40 to 64 (BE-12) | 2,400 to 3,840 | 0 | P1 |
| 2 A job in one sentence | Rules in the phone, after a test | 26 to 40 (AI-06). Model: 16 to 26 | 1,560 to 2,400. Model: 960 to 1,560 | 0. Model: 0.00 / 0.04 / 0.49 | P2. Model: P4 |
| 3 Voice while parked | Microphone key of the phone. Own service later | 1 to 2. Service: 24 to 40 (AI-07) | 60 to 120. Service: 1,440 to 2,400 | 0. Service: 0.07 / 0.71 / 4.27 | P3. Service: P4 |
| 4 Address recognition | Fixed list, no paid address search | 8 to 16 (BE-16, also DB-12) | 480 to 960 | 0 | P1 |
| 5 Booking messages | Same tool as 2 | In 2. Forwarded e-mails: 12 to 20 | In 2. E-mails: 720 to 1,200 | 0 | P2. E-mails: P4 |
| 6 Uploaded vouchers | First ask three agencies how bookings arrive | PDF 8 to 14, pictures 12 to 18 more | 1,200 to 1,920 | 0.08 / 0.84 / 5.06 | P4 |
| 7 Flight delays | Buy a data feed | 20 to 36 (BE-24) | 1,200 to 2,160 | 17.79 at any size ([PRC-119](https://aerodatabox.com/direct-subscriptions)), a test month 7.02 ([PRC-133](https://aerodatabox.com/pricing)) | P2 |
| 8 Booking reminders | A timer | 40 to 64 for all messages (BE-13) | 2,400 to 3,840 | SMS as safety net: 1.18 / 5.90 / 23.60 | P1 |
| 9 Languages | Ready phrases. Machine translation later | 8 to 12. Translation: 10 to 16 | 480 to 720. Translation: 600 to 960 | 0. Translation: 0 / 0 / 6.82 ([PRC-276](https://cloud.google.com/translate/pricing?authuser=0)) | P2. Translation: P4 |
| 10 Support assistant | Help page. Assistant later | 6 to 10. Assistant: 24 to 40 | 360 to 600. Assistant: 1,440 to 2,400 | 0. Assistant: 1.03 / 5.15 / 20.60 | P2. Assistant: P4 |
| 11 Expiry of papers | A date rule, before real drivers | 16 to 28 (LEG-05, also QA-19, DB-07) | 960 to 1,680 | 0 | P0 |
| 12 Administrator support | A work list, no AI verdicts | 6 to 10, inside BE-17 (40 to 70) | 360 to 600 | 0 | P1 |
| 13 Demand forecast | Statistics, after 12 months. Until then counted arrivals and official passenger numbers | Part of BE-43 (40 to 80 for three functions) | Up to 4,800 | 0 | P4 |
| 14 Route recommendations | Part of 1 | In 1 | In 1 | 0 | P1 |
| 15 Earnings analysis | Simple sums | 12 to 20 (BE-34) | 720 to 1,200 | 0 | P2 |
| 16 Fuel savings | Change the message | 3 to 6, inside BE-34 | 180 to 360 | 0 | P3 |
| 17 Business reports | Sums and a weekly mail | 16 to 28 (BE-35), mail 4 to 6 more | 1,200 to 2,040 | 0 | P2 |

### 4.2 Benefit, complexity, data

| Idea | Benefit for the business | Benefit for the user | Complexity | Required data |
|---|---|---|---|---|
| 1 Matching | More filled returns | Only jobs on the way home, each with a reason | Medium to high | Way home, free time, base area, seats |
| 2 One sentence | Companies may hand over more jobs | Paste one text, check, publish | Medium | Places, word lists, 120 real messages |
| 3 Voice | Perhaps more posts, not proven | Speaks instead of typing | Key low, service high | 100 recordings from parked cars |
| 4 Addresses | Matching needs fixed places. "LCA" and "Larnaca Airport" are two places today | Three letters and a tap | Low | About 60 places in three spellings |
| 5 Booking messages | Agencies give jobs without retyping | Fewer copying mistakes | Low once 2 exists | Real messages, with permission |
| 6 Vouchers | Only for agencies with PDF files. Nobody has counted them | Upload instead of typing | Medium, photos high | 50 real vouchers from 5 agencies |
| 7 Flights | Fewer failed pick-ups | Sees "lands 14:50 instead of 14:05" | Medium | Flight number, arrival boards |
| 8 Reminders | Fewer forgotten jobs and no-shows | A message 24 and 2 hours before | Medium | Agreed job, time, quiet hours |
| 9 Languages | Greek, English and Russian speakers work together | Taps "I am at the exit", the colleague reads it in their language | Low | 20 to 30 phrases, checked by native speakers |
| 10 Support | Fewer repeated questions | An answer at night | Page low, assistant medium | 20 to 30 written answers |
| 11 Papers | No expired papers on the board. For a ride without a valid licence an app can be fined too (our reading, [10, chapter 1](10-COMPLIANCE.md)) | A message 30, 14 and 3 days before | Low | End dates of the papers |
| 12 Administrator | One list shows what waits for you | Faster approval | Low to medium | Status and dates |
| 13 Forecast | Where to look for new drivers | Knows the busy hours | High | 12 months of own jobs (`cyprus-taxi-technical-spec.md:431`) |
| 14 Routes | More filled returns | "Free at Larnaca Airport at 14:00: these jobs lie on your way home" | Medium, a tested function exists ([08, section 10.6](08-DATABASE-AUDIT.md)) | Place, free time, home |
| 15 Earnings | Drivers see the value before they pay | "2 filled returns, 170 euros kept, before fuel" (example, no promise) | Low | Finished jobs, amount confirmed by both |
| 16 Fuel | An honest message | "270 km not driven empty" | Very low | Distances, consumption, fuel price |
| 17 Reports | The weekly figures for going on or stopping | None directly | Low | Events of the jobs |

### 4.3 Privacy, accuracy, who confirms

| Idea | Privacy | Expected accuracy | Who confirms |
|---|---|---|---|
| 1 Matching | Only the driver sees their plan. No live position | Exact arithmetic, 17 test cases ([07, section 9.6](07-BACKEND-AUDIT.md)). Unknown: do drivers like the order? | The driver taps. Software assigns nobody |
| 2 One sentence | The text stays in the phone | On invented messages route, day and time right in 70 percent, a wrong value in 20 | The user checks every field |
| 3 Voice | Voice and names go to an outside company. Consent needed | Unknown for Greek Cypriots in a car | The user checks every field |
| 4 Addresses | None for places. A house address goes to the hidden block (5.2) | 15 of 20 routes right with 41 places | The app asks "town or airport?" |
| 5 Booking messages | The most sensitive text. "Authorized" means: job givers paste only their own bookings | 7 of 8 invented bookings complete, too few to trust | The user checks every field and ticks "My customer agrees" |
| 6 Vouchers | High: names in a picture cannot be removed before sending | Unknown | The user checks every field |
| 7 Flights | Only the flight number is sent | As good as the source. Paphos is not confirmed ([PRC-124, open](https://aerodatabox.com/airports/LCLK)) | The app informs, a person changes the time |
| 8 Reminders | No passenger name or phone on a locked screen | Exact if the timer runs | The driver taps "I'm coming". No answer: a person calls |
| 9 Languages | Phrases: none. Translation sends the chat to an outside company | Phrases exact. Translation not tested | The sender sees the phrase first |
| 10 Support | Personal data in the questions | Unknown. Danger: invented answers about law or fares | It quotes only the help page, changes nothing and hands over to a person |
| 11 Papers | Names only the kind of paper | Exact if the date is right | The administrator compares date and photo |
| 12 Administrator | Every look at a paper is logged | Exact | A person decides, with a reason |
| 13 Forecast | Only totals, from five drivers on | Unknown. It must beat "same as last week" | You read it, it triggers nothing |
| 14 Routes | One tap "I am at Larnaca Airport", no tracking | Straight-line distances: good to sort, not to promise a time | The driver decides |
| 15 Earnings | Only the driver sees it | Exact for jobs in Dromos, not the whole income, no tax figure | The driver can object to an amount |
| 16 Fuel | None | Kilometres good, euros an estimate | The driver can change the inputs |
| 17 Reports | Totals without names | Exact, if a test month gives the known results | You read it |

### 4.4 Points that decide

- **1 and 14.** Until the lawyer has answered, a driver sees only trips that start in the base area of their own taxi. One exception: trips from an airport that end in this area.
- **8.** Alerts on the phone cost nothing. The SMS numbers count all critical messages, as in [07, section 11.6](07-BACKEND-AUDIT.md). [12, section 14.2](12-INFRASTRUCTURE.md) counts only codes and urgent cases: 0.68 / 2.36 / 11.10.
- **9.** Fields like place, time and seats need no translation. The chat has 8 ready sentences, only in English. Two bargain about the price and should go (`src/lib/types/messaging.ts:81-90`).
- **10.** If an assistant answers half of all questions (**Assumption**), it pays back within a year only from about 410 to 690 active drivers on. So it is not in this plan. Inside WhatsApp it also needs a written yes from Meta or Twilio ([PRC-183](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers.md)).
- **16.** The driver goes home anyway. **A filled return saves the driver no fuel. It turns empty kilometres into paid ones.** Never write "fuel saved". Only the job giver can save fuel, by not driving there and back.

## 5. "Write or paste a job": the recommended first version (AI-06)

### 5.1 Who gets it, and when

1. **Collect, from the phone trial on.** At five jobs a day the first 60 messages take about two weeks, all 120 longer. Put the permission into the two pages that each company signs. For drivers: [text 3](appendix/LEGAL-TEXTS-DRAFT.md).
2. **Test before you build.** Run the proof on the first 60, 2 to 3 hours. If fewer than half of the jobs come out with the right route, day and time, stop here. The other 60 stay locked for chapter 7.
3. **First at your desk,** in the second half of 2027 ([17](17-DEVELOPMENT-ROADMAP.md)). Gate 3 (4 March), the new posting form and the place list (UX-08, BE-16) come first. You check every draft.
4. **Then for drivers and agencies,** when the marks of chapter 7 are met.

An empty way home stays with two taps. Pasting is for "I have a job to give".

### 5.2 The flow

1. The car is parked. The user pastes or types a text. The phone reads it with rules. Nothing is sent.
2. No job in the text: the empty form opens.
3. The form is filled. Every field is marked: read, please check, or empty. Name, phone, flight and exact address go to the **hidden block**: only the job giver sees it and, from the agreement until 24 hours after the trip, the driver of the job.
4. Open points come one at a time. The answers are buttons.
5. One sentence shows everything: "Thursday 14 January, 18:15 in the evening, Larnaca Airport to Paphos, 3 passengers, 3 suitcases. The passenger pays the driver 105 euros. The driver gives you 20 euros on the same day."
6. The user taps "Publish". The server checks papers, base area, values and repeated jobs. Only the fields are stored, the text is thrown away.

### 5.3 Fixed rules

- **Never publish without a tap.** The button works only when every field marked "please check" was touched and every question is answered.
- **Route, and day with time, each need their own tap, also when the reader is sure,** until the marks of 7.2 are met. The time always shows its part of the day: "15:30 in the afternoon".
- **Never guess money.** The reader may find "20 euros". It must ask who pays it to whom.
- **"Only when parked" stands above the field** ([05, section 9.2](05-UI-UX-AUDIT.md)). At the start nothing measures the speed, so do not promise that it cannot be used at the wheel.
- **The original text stays visible, and the form always works without the reader.**

### 5.4 Errors and unclear texts

The four that matter most:

- "At 6" or "3:30" without a part of the day: "3:30 at night or 3:30 in the afternoon?"
- "Cancelled" in any word form: "Is this job cancelled?"
- "Paphos" and a flight number: "Town or airport?"
- Two sums: who pays which one to whom?

All 13 cases: [for the developer](appendix/15-PASTE-A-JOB.md).

### 5.5 Limits against misuse

- At most 1,000 characters. One text makes one job, one job needs one tap.
- A line under the field: "Only your own bookings. No messages of other people."
- No reading of mailboxes, contacts or chat groups.

### 5.6 Personal data (AI-04)

**Rules cannot remove names reliably.** In our test all phone numbers and e-mail addresses were removed, but 6 of 10 names in the middle of a sentence stayed. A stricter rule left 3 and spoiled the reading. So the text is read in the phone, and only the checked fields are sent. Texts for a later model stay personal data, also without the names.

The pasted text stays in the phone, at most 24 hours. Everything else: [10, chapter 9](10-COMPLIANCE.md).

### 5.7 The data structure

A schema is a fixed form that software checks: [15-draft.schema.json](appendix/15-draft.schema.json), part of the same proof. It has five kinds: `empty_vehicle`, `return_wanted`, `passenger_job`, `cover_request` and `fleet_job`. For the first two it refuses any price. 176 drafts pass, 10 wrong examples are refused. What each kind needs before publishing, and how it fits the database: [for the developer](appendix/15-PASTE-A-JOB.md).

### 5.8 Work and honest value

- **Your own desk, 14 to 22 hours** (840 to 1,320 euros): test on real messages, reader in the form, word lists, automatic tests, switch.
- **Drivers, 12 to 18 hours** (720 to 1,080 euros): screen with marks, questions and three languages.
- **Together 26 to 40 hours, 1,560 to 2,400 euros.** [17](17-DEVELOPMENT-ROADMAP.md) and [19](19-FEATURE-BACKLOG.md) say 28 to 44 hours, because the bot gets the same reader (AI-01, 2 to 4 hours).
- **Your time: 6 to 10 hours** for the 120 messages (**Assumption**).

**It saves little time** (**Calculation** with the tap times of [05, sections 3.3 and 3.4](05-UI-UX-AUDIT.md)). The new form takes 21 to 42 seconds, pasting and checking 17 to 32, in the middle 7 less. With the passenger's name and phone number 16 less. To earn back 1,560 euros at 10 euros an hour takes 36,000 to 77,000 jobs.

**So do not build it to save time.** Look eight weeks after the new form opens. Build it if at least 3 of your first 5 job givers still send you their jobs as text messages. If agencies send Excel lists, an import of the list is better than any reader.

## 6. Voice (AI-07)

**The daily case is faster without voice** (**Calculation**). An empty way home, about 15 spoken words: 14 to 21 seconds by voice, 4 to 7 seconds with 2 taps. A new job with people, flight and money, about 28 words: 24 to 40 seconds by voice, 21 to 42 with the form.

**Languages.** Drivers speak Greek, Cypriot Greek, English and Russian, and mix them (**Assumption**). We found no independent test for Greek, only one research paper: about 26 wrong words in 100 on noisy recordings ([PRC-275, open](https://arxiv.org/pdf/2609.13498)). That is about 4 in a sentence of 15 words. Places, times and numbers matter most.

**Only when parked,** until the police or a lawyer has said in writing what is allowed (**Needs legal advice**). Speaking to a phone also takes attention.

**Free first step.** The keyboards of iPhone and Android have a microphone key. The phone writes what the driver says into our text field. The maker of the phone gets the voice, Dromos never does. **Test it in your January interviews, without any code:** five drivers dictate ten jobs each into a note on their own phone.

**The gate for your own voice service.** All six must be true:

1. Pasting has been in use for 8 weeks and passes chapter 7.
2. At least 10 of 50 active drivers use the microphone key or ask for voice.
3. 100 recordings from at least 10 drivers, with written consent, pass the same marks as text.
4. A written answer about use in the car exists.
5. Contract, processing in the EU, deletion and a short impact assessment (privacy risks) are done.
6. A new speech model is chosen.

**Your list has voice as P1. We advise against it:** it does not help the first 90 days, and none of the six conditions is met today.

## 7. Test plan before any reader or model goes live (AI-05)

### 7.1 The test set

- **At least 120 real messages** from at least 10 people, about 30 each in Greek, Greeklish, English and Russian. At least 30 are no job: news, questions, cancellations. Not one is written by the developer.
- **About 30 hard cases on top,** made up. The 83 sentences of the second AI reviewer are a start ([list](appendix/15-TEST-RESULTS.md)).
- **With permission.** Names, phone numbers and plates are replaced by hand before the text is stored.
- **Two people who speak the language** write the right answers. If they disagree, the right result is a question.
- **60 messages are locked away.** The bot (BE-30) is tested with the same 60. The developer sees only the marks, never the texts. Each version runs once. After three versions 60 fresh messages replace them.

### 7.2 Pass marks, measured on the 60 locked messages

| Field | Right, at least | Wrong and looking certain |
|---|---|---|
| Job or no job | 95% | 0 |
| From and to | 85% | **0** |
| Day, time | 90% each | **0** |
| Passengers or seats | 85% | 1 at most |
| Sum of money | 80% | **0** |
| Whose money it is | Is always asked | **0** |
| Kind, suitcases, child seat, flight | 80% | 1 at most each |

These marks open it to drivers. The proof does not pass today: in set F 15 of 20 routes were right, and 4 wrong values looked certain. At your own desk it may run earlier, because you check each draft.

**How sure is a zero?** About 45 of the 60 are jobs. No error in 45 still allows a true share of up to 6.4 percent, no error in 300 about 1 percent. So your desk also checks the first 300 drafts in real use. At 50 active drivers that takes many months.

**Also a reason to stop the launch:** a cancellation, a question or a news item that could be published without a warning. A personal detail on the board, in a log or in a test file. Publishing without a tap. No off-switch, or no budget limit for a paid step.

### 7.3 After the launch

- **At every change** the 60 open messages and the hard cases run by themselves. Every month 30 fresh messages are checked by hand.
- **Alarm:** in one week at least 3 drafts, and more than 5 percent, had a route, day or time that looked certain and was corrected. Then switch off, look, repair.
- **Log without personal data:** state of each field, corrected, published. Never the text, a name or a number.
- **Off-switch:** one each for reader, model and voice, working within a minute.
- **Budget limit:** 5 euros a month for the model, enough for about 13,000 texts. E-mail at 80 percent, switch-off at 100.

## 8. Which model, and what it costs

1,000 messages cost **0.16 to 0.67 euros** with a small model, or 0.33 to 1.59 if it "thinks" before it answers ([PRC-261 to PRC-269](https://vercel.com/ai-gateway/models)). With the model in the code they cost 1.78 ([price page](https://platform.claude.com/docs/en/about-claude/pricing)). 1,000 spoken notes of 20 seconds cost 3.65 euros with the models in the code, 1.78 with newer ones ([PRC-254, PRC-255](https://vercel.com/ai-gateway/models)). Amounts of text (**Assumption**) and all classes: [appendix](appendix/15-TEST-RESULTS.md).

**Our choice, if the gate opens:** a small model, processing in the EU, answers checked by the schema of 5.7.

**A newer model is more than a new name.** The room for the answer in the code (512 tokens, `ai/extract.ts:75`) is too small for models that think first. So chapter 7 runs again at each change.

## 9. Privacy and law

Research, not legal advice. Rules and sources: [10, points C9.1 to C9.15 and C11.8](10-COMPLIANCE.md).

### 9.1 Which data goes where

Today nothing goes to an AI company, because all switches are off. The first version keeps it so (5.6). For later steps:

- **Small model:** the text, names removed as far as possible, to a model provider, usually in the United States, in the EU on request. Example: deleted within 30 days, EU standard clauses ([LEG-F154](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)).
- **Own voice service:** the recording with everything said. Example: 30 days, no training by default ([LEG-F152](https://developers.openai.com/api/docs/guides/your-data.md)), EU on request ([LEG-F153](https://developers.openai.com/api/docs/guides/data-residency)).
- **Message bot:** phone number, text and voice to Twilio and WhatsApp. WhatsApp decides itself about its data ([LEG-F155, open](https://www.twilio.com/en-us/legal/privacy)).

**Two faults to repair before bot or voice is ever used (AI-04, LEG-13).** Message and transcript are stored, and nothing deletes them (`whatsapp/handler.ts:647-656`, `012_ai_extractions.sql`). The target is 7 days. And nothing removes names before a text leaves.

### 9.2 What the rules mean here (our reading)

- Route, time and seats are enough for a match. Before a model reads a text, names are removed as far as possible.
- A contract with each company that gets data, before the first text is sent. The privacy notice names it.
- Passengers must be informed. A draft message for the lawyer: [text 1](appendix/LEGAL-TEXTS-DRAFT.md).
- Store what the car needs ("accessible car"), not the condition of the person. Send no text about health to a model.
- With a model, people must know it, since 2 August 2026: "This draft was made by software, please check it" ([LEG-F191](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202601744)).
- AI that gives out work or judges people at work is high-risk ([LEG-F192](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3)). We build none.

### 9.3 Automatic decisions about drivers: none

- Approval, refusal, suspension and disputes: a person, with a reason that the driver can read.
- The job goes to the first approved colleague who taps, or to the one the job giver chooses. The order of the list is a formula that every driver can read.
- An expired paper blocks publishing. That is a date, not a judgement, and a person can correct a wrong one.
- Fares and amounts: no suggestion, no "usual price" (LEG-14).

## 10. What not to do, and the total cost

### 10.1 What not to do with AI

- No AI in the headline. Say "a paid job on your way home". "AI-powered" would be untrue today and explains nothing.
- No self-trained model. There is no data for it, and nothing to save at these prices.
- No chatbot for the first 50 drivers. Talk to them.
- No AI that reads licence photos. It would save minutes and add risk.
- No model without the test of chapter 7, also when a demonstration looks good.

### 10.2 Total cost

| Recommended, all without paid AI | When | Hours | Euros |
|---|---|---|---|
| Write or paste a job | Second half of 2027, after a passed test | 26 to 40 | 1,560 to 2,400 |
| Hint to the microphone key | Together with it | 1 to 2 | 60 to 120 |
| Ready phrases in three languages | With the language files of the app | 8 to 12 | 480 to 720 |
| Help page | Before the app opens for all members | 6 to 10 | 360 to 600 |
| Weekly report by e-mail, on top of BE-35 | When the figures exist | 4 to 6 | 240 to 360 |
| Correct the statements of 1.4 (part of OPS-14) | Until 4 March, in the small order after gate 3 | 1 to 2 | 60 to 120 |
| **Together, 0 euros a month** | | **46 to 72** | **2,760 to 4,320** |

The four lines in the middle, 19 to 30 hours, are not yet in the sums of [17](17-DEVELOPMENT-ROADMAP.md).

**Only behind a gate:** small model, own voice service, vouchers, forwarded e-mails, support assistant, machine translation. Together 106 to 174 hours, 6,360 to 10,440 euros. With all of them, and a model that writes the weekly report (0.07 euros): 1.26 / 6.82 / 37.31 euros a month ([assumed volumes](appendix/15-TEST-RESULTS.md)). [12, chapter 14](12-INFRASTRUCTURE.md) shows 0 / 1.00 / 11.16 euros for AI, because it counts the message bot and the model in the code.

## 11. Findings

Evidence, solution and acceptance: [FINDINGS-REGISTER](FINDINGS-REGISTER.md).

| ID | Priority | Finding | Hours | Chapter |
|---|---|---|---|---|
| AI-01 | P2 | The text reader states wrong facts with full certainty | 2 to 4, after AI-06 | 2 |
| AI-02 | P2 | The speech model in the code ends on 26 February 2027, the planned reserve model on 14 January 2027 | 1 to 2 | 1.2 |
| AI-03 | P2 | The AI step gets the wrong clock, a wrong airport and no way to ask a question | 4 to 8 | 1.3 |
| AI-04 | P2 | Texts and voice would go to outside companies with all names and numbers, and transcripts stay for ever | 4 to 8 | 5.6, 9.1 |
| AI-05 | P2 | The AI parts have no quality test, no pass mark, no cost limit and no record of use | 6 to 10 | 7 |
| AI-06 | P2 | Nobody can write or paste a booking, although simple rules inside the phone can read much of it | 26 to 40 | 3, 5 |
| AI-07 | P4 | Voice posting is planned as P1, but it is slower than two taps, and six conditions are missing | 24 to 40 | 6 |
| OPS-14 (also AI-08) | P2 | README, runbook, security policy and settings example contain wrong statements | 5 to 10 | 1.4 |

AI-01 to AI-05 are P2 only because everything is switched off. **Repair them before somebody switches the bot, voice or a model on.** The hours of AI-03 to AI-05 are part of the model step and the voice service in 10.2. Other findings on the same code: BE-36, DB-14 (also QA-13), LEG-21.

## 12. What could not be checked, and what is missing for it

| Not checked | What is missing |
|---|---|
| Accuracy of any language or speech model | Keys, and the test of chapter 7. One run with 120 messages costs less than 1 euro |
| The readers on real messages | The first 60 messages of the phone trial |
| Word lists for Greek, Cypriot dialect and Russian | A native speaker of each |
| The microphone key in Greek and Russian | The test with five drivers in chapter 6 |
| The form in which bookings arrive (chat, e-mail, PDF, Excel) | One hour with your own travel agency |
| Pages of the providers. Most could not be opened | A look at each page before you buy |
