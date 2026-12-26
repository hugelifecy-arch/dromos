# 08 Database audit

*Can the database hold everything Dromos needs? Is it safe against mistakes and loss? Does it stay fast with many drivers? How do we get from today's tables to better ones?*

*Evidence basis: the code (commit 4684151) and the structure of the live database, read on 24 December 2026. All tests ran in a local copy with invented data. Nothing was changed on the live system.*

## 1. In short

**The base is good, but the database is not ready for real drivers.** First make it safe, then repair the core, then build the better model.

**What to do first** (hours and dates: [17](17-DEVELOPMENT-ROADMAP.md))

1. **By 10 January:** a paid plan, because the free one falls asleep (OPS-05). A copy every night, one restore that worked (OPS-06). Then the first package of tighter access rules. It needs no new app (details private).
2. **By 17 January, in the small order after gate 3:** one file from which the database can be built again (12.2). Then a test project, a second system for trying changes (OPS-04).
3. **By mid February, if you order it:** the prepared repair, for 5 to 10 drivers whom you know (BE-01, BE-02, BE-03).
4. **After your yes at gate 3 on 4 March:** the new model for listings (jobs, free taxis, wishes for a way home), fixed places, and timers that end old listings.
5. **Later:** papers with end dates, before the app opens for all members (LEG-05). Deletion by age, before the commercial launch (LEG-13). The old tables leave last (16).

**The ten facts**

1. **The technical base is good.** Every row has a unique key, times carry their zone, amounts are exact. Access rules are switched on for all 40 own tables.
2. **The list of jobs stays empty** (BE-02). Two marketplaces lie side by side: an old one for seat bookings, a new one for empty cars (DB-02).
3. **There is no backup** (OPS-06). One wrong click can end the project.
4. **Nobody can build the database a second time** from the code at GitHub (OPS-02). So no change can be tried before it goes live. The repair is written and proven: 0 differences.
5. **Chat, price offers, hotels and companies stop with an error,** because their access rules call themselves in a circle (BE-03).
6. **No driver can take a job today, and the simple repair would give one job to several drivers** (BE-01). A protected function gave one winner in 100 of 100 rounds (6.2).
7. **Speed is not the problem.** With 50,000 invented drivers, the new model answers every main question of a driver in less than 0.02 seconds (20 milliseconds). What breaks first is the way the screens ask (10.5).
8. **Dromos needs a new listing model.** Five situations, two amounts and protected passenger details do not fit into the old table. The new one passes all 346 steps in our copy. Almost nothing has to move: three old listings.
9. **Places must come from a fixed list** in Greek, English and Russian (BE-16). Without it there is no distance and no "way home".
10. **Nothing is deleted by age** (LEG-13). The function is written. A lawyer must confirm the periods.

**Words used here**

- **Structure:** tables, columns, links, rules and functions, without the data.
- **Link (foreign key):** a column that points to a row in another table, for example from a listing to its driver.
- **Access rule:** a sentence in the database that decides who may read or change which row.
- **Function:** a small program in the database. Its steps happen together or not at all.
- **Trigger:** a function that starts by itself when a row changes.
- **Index:** a sorted extra list that makes searching fast, like the index of a book.
- **Migration:** a numbered file that changes the structure.
- **Repository:** the folder with the code and its history, at GitHub.
- **Production:** the live system.
- **Data interface:** the door through which the app reads and writes.
- **UTC:** world time. The database stores all times in it.

**Verified** means tested, or read in code or structure. **Reported** means from a named source. The other labels say what they mean. Code paths without `src/` start below `src/app`, `lib/...` below `src`.

**Today in numbers (Verified).** 41 tables, 66 links between them, 98 access rules, 23 MB. The complete count: [appendix](appendix/08-ALL-TABLES.md). Rows: 1 profile, 1 administrator, 3 open listings of April and May 2026, 4 old rides, 18 tariff rows with placeholder values, 3 settings. No approved driver, no message, no payment, no file.

**Your brief and its chapters.** The 19 topics from users to administrative actions: 2. Tables and relationships: 3, 4. Keys, constraints, integrity, duplicates, transactions: 5. Life of a job: 6. Money: 7. Time: 8. Geography: 9, 10.6. Speed, indexes, 100 to 50,000 drivers: 10. Backup: 13. Retention: 14. Proposed diagram: 15. Migration plan: 12, 15, 16. Access, separation of tenants, papers, history, audit trail: 17.

## 2. Does the database support what Dromos needs?

**Not yet.** Of 19 topics one works, five work partly, five are broken and six are missing. Reviews are unused, payments exist twice.

| Topic | Today (**Verified**) | In the recommended model |
|---|---|---|
| Users | **Works.** `profiles`, one row per account | Contact data in its own table. The partner of a job sees the phone until 14 days after the trip |
| Drivers | **Partly.** `driver_verification`: one licence per person, no end dates (LEG-05) | Plus `driver_documents` and `driver_suspensions`. An expired paper stops new jobs by itself |
| Companies | **Broken.** Nothing creates a company, the rules stop with an error (BE-03) | Same tables plus an approval. A company sees only its own jobs (BIZ-01) |
| Fleets | **Missing.** The page "Fleet" lists the cars of one driver | Kind `fleet_job`: own drivers first, then all. Not solved: which driver uses which car |
| Vehicles | **Partly.** Car data in three tables that can contradict each other (QA-12) | `vehicles` only |
| Professional documents | **Missing.** Two photo fields for one licence (LEG-05) | One row per paper, with end date and decision |
| Transfers | **Partly.** Same table as empty legs, with a yes/no field (BE-11) | Own kinds. Passenger details in a separate, stricter table |
| Empty legs | **Broken.** `empty_legs` exists, but the list cannot show it (BE-02) | `listings`, kind `empty_vehicle` |
| Availability | **Missing** (BE-12) | `saved_routes`, `regular_trips`, `own_bookings` and the agreed jobs |
| Matching | **Missing.** Only flight numbers are compared (BE-24) | "What fits my way home?" (10.6). Order of the answers: [07, chapter 9](07-BACKEND-AUDIT.md) |
| Offers | **Broken.** `counter_offers` (BE-28) | Not at the start: one amount per job |
| Bookings | **Broken.** Status and buyer are two columns of the listing (BE-01) | `assignments`, one row for each driver who had the job. No overlaps (QA-16) |
| Notifications | **Partly.** Only inside the app, in English (BE-13) | Plus a waiting list for phone alerts, with new tries |
| Conversations | **Broken** (BE-03). The page shows the first 50 messages, not the last 50 (FE-17) | Same tables, linked to the new listing |
| Reviews | **Unused.** Tied to old seat bookings (DB-32) | Tied to a finished job, hidden until both have written or 14 days are over |
| Disputes | **Missing.** Only the word "disputed" (QA-18) | Report, answer of the other side, decision with a note |
| Subscriptions | **Partly.** Only the latest state (BE-20) | `subscription_periods`, one row per pass of 30 days |
| Payments | **Twice:** `transactions` and `jcc_transactions`. Nothing writes the first one (BE-34) | One table, once a payment company is chosen |
| Administrative actions | **Missing** (SEC-30) | `admin_audit_log` |

## 3. The tables in pictures

The core of today. Each line links one row of the first table with none, one or many rows of the second. In brackets: what happens to them when the first row is deleted. "Deleted": they go too. "Emptied": only the link goes. "Blocks": the deletion is refused. `auth_users` is the sign-in table of Supabase. All seven pictures: [appendix, all tables](appendix/08-ALL-TABLES.md).

```mermaid
erDiagram
  auth_users ||--o| profiles : "id (deleted)"
  auth_users ||--o| driver_verification : "user_id (deleted)"
  auth_users |o--o{ empty_legs : "buyer_id (emptied)"
  auth_users |o--o{ empty_legs : "handed_off_from (blocks)"
  auth_users ||--o{ empty_legs : "seller_id (deleted)"
  auth_users ||--o{ handoff_proposals : "proposer_id (deleted)"
  auth_users ||--o{ handoff_proposals : "recipient_id (deleted)"
  profiles ||--o{ vehicles : "owner_id (deleted)"
  profiles ||--o{ counter_offers : "proposer_id (deleted)"
  profiles ||--o{ conversation_participants : "user_id (deleted)"
  profiles ||--o{ messages : "sender_id (deleted)"
  profiles ||--o{ notifications : "user_id (deleted)"
  empty_legs ||--o{ handoff_proposals : "leg_id (deleted)"
  empty_legs ||--o{ counter_offers : "empty_leg_id (deleted)"
  empty_legs |o--o{ conversations : "empty_leg_id (emptied)"
  conversations ||--o{ counter_offers : "conversation_id (deleted)"
  conversations ||--o{ conversation_participants : "conversation_id (deleted)"
  conversations ||--o{ messages : "conversation_id (deleted)"
  messages |o--o{ counter_offers : "message_id (emptied)"
  profiles {
    uuid id PK, FK
    text full_name
    text phone
    boolean is_verified
  }
  empty_legs {
    uuid seller_id FK
    uuid buyer_id FK
    text origin
    text destination
    timestamptz departure_datetime
    numeric_8_2 asking_price
    boolean has_passenger
    leg_status status
  }
```

The pages look for the name of the driver in `profiles`, but the listing points to `auth_users`. This one missing link keeps the list of jobs empty. Behind it waits a second fault: the job page asks for a column that does not exist (BE-02).

## 4. Table by table

**Recommendation,** what happens to the 40 own tables:

- **Keep, 14:** `profiles`, `admin_users`, `driver_verification`, `vehicles`, `trusted_driver_links`, `notifications`, `notification_preferences`, `conversations`, `conversation_participants`, `messages`, `reviews`, `corporate_accounts`, `corporate_members`, `reported_content`.
- **Replace, 3:** `empty_legs` by `listings`, `handoff_proposals` by `reassign_offers`, `counter_offers` by one amount per job.
- **Switch off and keep, 16.** Hotels: `tenants`, `tenant_members`, `concierge_bookings`. Community: `feed_posts`, `feed_comments`, `feed_likes`, `follows`. Message bot: `whatsapp_sessions`, `whatsapp_messages`, `whatsapp_draft_legs`, `ai_extractions`. Flights: `tracked_flights`, `flight_leg_matches`, `flight_watches`. Card payment: `subscriptions`, `jcc_transactions`.
- **Retire, 7** (DB-02): `rides`, `bookings`, `transactions`, `airport_queue_listings`, `tax_exports`, `regulated_meter_rates`, `platform_config`.

Rows, use and problems of every table: [appendix](appendix/08-ALL-TABLES.md). The 41st table belongs to the map extension and holds no personal data (DB-24).

## 5. Links, checks, duplicates and deletion

### 5.1 What is right

Every table has a primary key, mostly a random number (`uuid`) that nobody can guess. All 66 links are real foreign keys, so a listing cannot point to a driver who does not exist. A wrong word in a status list is refused. Payment orders, tracked flights, plans, likes and memberships cannot be stored twice.

### 5.2 Links to people (BE-02, LEG-13)

40 links lead to a person: 17 to the sign-in table, 23 to `profiles` or to the administrators.

**Recommendation:** links to people point to `profiles`, as in the new model. Tried through the real data interface: with links to the sign-in table the list fails. With links to `profiles` the list, "my jobs", the chats and the applications show the names (30 of 30 checks).

What happens today when an account is deleted (**Verified**):

- **A driver who once paid by card or handed a job on, or an administrator who once decided a report:** refused, with error 23514 or 23503. The person cannot be deleted at all.
- **The job giver of an agreed job:** the job disappears, with the payment rows of this person. The chat stays without its job. The other driver loses the proof.
- **The driver of agreed jobs:** the jobs stay agreed, but without a driver (three in the test). Messages and ratings of both sides are gone. Nobody notices that no car will come.

**Recommendation.** Never delete a person who had jobs. The function `close_account` empties the personal fields and keeps the job with "Former member" ([09, chapter 7.2](09-SECURITY-PRIVACY.md)). Written and tested.

### 5.3 Impossible values (BE-15)

In our copy the app accepted a departure in the past and 7 passengers in a car with 2 seats. It also accepted the same place as start and end. The new model refuses all of this. A note may have 1,000 characters.

### 5.4 Duplicates (DB-09)

Two accounts can have the same licence number or phone number, and nobody is told. Two taps on "Publish" make two listings. **Recommendation:**

- **Licence number of the driver:** only once among open and approved applications (tested). Greek and Latin letters that look the same count as the same (Α and A). A rejected application does not block the real owner.
- **Number plate:** may appear twice, because two drivers often share one taxi. Before the decision the office (administrator) sees who else uses the same car or phone (tested).
- **Phone:** one confirmed number per person, as soon as codes by message exist (SEC-24).
- **Publishing:** the app sends a number with each form, and the model stores each number only once.

### 5.5 Several steps that belong together

A screen often saves two or three things one after the other. If the second step fails, the first one stays. Verified places:

| Action | Steps without a common transaction | File |
|---|---|---|
| Approve or refuse a driver | Decision, mark on the profile | `admin/verifications/VerificationsClient.tsx:62-115` |
| Pass a job on (BE-29) | Listing, proposal, notice. The code says so itself: "two-step update" | `lib/services/peer-handoff/service.ts:202-252` |
| Card payment returns | Payment row, then the plan | `api/payments/jcc/callback/route.ts:86-131` |
| Accept a price offer | Offer, price of the listing, message in the chat | The chat page |
| Accept a job | Status and buyer in one step, but the app does not look whether a row was changed | `app/ride/[id]/page.tsx:28-39` |

**Recommendation.** One function per action in the database. It locks the row, checks person and state, makes all changes and writes the history.

## 6. The life of a job

### 6.1 Today

The database knows the words open, claimed, confirmed, in_progress, completed, disputed, cancelled and expired. The right order stands only in a file of the app (`src/lib/services/leg-lifecycle.ts`) that no page uses. Two consequences, both proven:

- **Two drivers accept in the same moment.** The function answers "success" to both. The page shows nothing to either of them, and neither of them has the job (BE-01).
- **Nothing ever expires** (BE-09).

### 6.2 Recommended

The steps, the picture and every deadline are in [07, chapter 8](07-BACKEND-AUDIT.md). The database knows them: 20 of 72 possible changes are allowed, all others are refused.

`listings` holds the state of the job. `assignments` holds one row per turn: who took the job, who drives, with which car, from when until when. A job that was passed on twice still shows all three drivers. Two rules in this table are the heart of the model:

- **One active driver per job.** A unique index refuses a second one.
- **No overlapping journeys.** The database compares the time spans and refuses a second job for the same driver at the same time (QA-16).

**Proof (Verified).** 50 drivers took the same job at the same moment: one winner in 100 of 100 rounds ([07, chapter 8.4](07-BACKEND-AUDIT.md)). A complete life with papers, dispute, suspension, review and a closed account: 219 of 219 steps as wanted.

### 6.3 Status lists of today

All lists, and seven status columns that may be empty but should not be: [appendix](appendix/08-ALL-TABLES.md), part 9.

## 7. Money

### 7.1 Is it exact? (Verified)

Yes. All 34 columns with amounts are exact decimal numbers with two places (prices per kilometre with three). Two weak points around it (DB-25):

- **Rounding.** The tax page rounds in the programming language of the app, which counts in binary fractions. With 19 percent, 302 of 1,000,000 tested amounts differ by one cent: 42.50 euros gives 8.07 instead of 8.08. Calculate in whole cents. The page should go (LEG-11).
- **Currency.** Four tables have a column for it. Only the one for card payments refuses anything but EUR. **Recommendation:** only EUR, or no such column, as in the new model.

### 7.2 One price for two different amounts (LEG-03)

Today a listing has one price. It mixes what the passenger pays with what one driver gives the other. The new model keeps two blocks:

- **Fare of the passenger:** kind (meter, fixed airport fare, already paid, contract), amount if known, who collects it. Only recorded. The app proposes nothing.
- **Between the two drivers:** amount, who pays, within how many days (0 to 30). Agreed freely: no lowest, no highest, no suggested amount.

From both the database calculates what stays with the driver before fuel. For a trip by the meter this number is empty, because nobody knows it before the journey. A free taxi has no price at all.

Today's lowest and highest price (40 to 90 percent of a "regulated" fare) stand in four columns of `empty_legs`, calculated from placeholders. Between Paphos and Larnaca they refuse more than 91.76 euros. The official day fare from Paphos Airport to Larnaca is 105 euros. Two private guides name the same for Larnaca Airport to Paphos ([10, chapter 3](10-COMPLIANCE.md)). The limits go before the first trial in the app (LEG-02).

## 8. Time

### 8.1 What is right (Verified)

Every moment is stored in UTC with its zone. Only the two columns for quiet hours have none: they mean the clock on the wall in Cyprus. The database knows `Europe/Nicosia` and both clock changes of 2027. On Sunday 28 March 03:00 becomes 04:00, so this hour does not exist. On Sunday 31 October 04:00 becomes 03:00, so this hour comes twice.

### 8.2 Eight test times of 2027 (Verified)

| Typed in Cyprus | Stored (UTC) | Remark |
|---|---|---|
| 28 March, 02:30 | 28 March, 00:30 | Right |
| 28 March, 03:30 | 28 March, 01:30 | Does not exist. The database turns it into 04:30 without a warning |
| 28 March, 04:30 | 28 March, 01:30 | Right, the same moment |
| 31 October, 02:30 | 30 October, 23:30 | Right, in UTC the day before |
| 31 October, 03:30 | 31 October, 01:30 | Comes twice. The database takes the second one |
| 31 October, 04:30 | 31 October, 02:30 | Right |
| 10 June, 09:00 | 10 June, 06:00 | Summer, three hours |
| 10 December, 09:00 | 10 December, 07:00 | Winter, two hours |

**Recommendation.** In these two nights the form asks: "This hour does not exist, do you mean 04:30?" and "This hour comes twice, the first or the second one?".

### 8.3 Where the app calculates wrongly (Verified, DB-14)

| Place | What happens |
|---|---|
| Day filter of the list (`app/rides/page.tsx:64-72`) | It uses the day in UTC. On 10 June the pickups at 00:30 and 02:45 are missing, and one at 01:15 of the next day is shown |
| Quarter of the tax download (`lib/services/tax/compute.ts:64-69`) | A trip on 1 April at 01:30 counts for the first quarter |
| Form for a new listing (`app/post/page.tsx:153`) | The phone uses its own zone. 09:00 typed on a phone set to London is stored as 11:00 in Cyprus |
| Job page and chat (`app/messages/[id]/page.tsx:148`) | The server shows its own zone, so the pickup appears two or three hours too early (FE-13) |
| Figures of the administrator (`admin/analytics/page.tsx:9-10`) | The days are cut in UTC |
| Message bot (`lib/services/whatsapp/handler.ts:667`) | Around the clock change 4 of 8 tested cases were wrong by one hour. It reads the time difference for the wrong moment, and it adds 24 hours when the typed hour has already passed today |

More cases, and one tested function for the app: [16, chapter 6](16-TESTING-PLAN.md). **Recommendation:** send a time as typed and convert it in one place. Show and cut everything in Cyprus time. "Tomorrow" is one calendar day more. With 24 hours more, 10:00 becomes 11:00 in spring and 09:00 in autumn.

Tested queries:

```sql
-- all listings of one day in Cyprus: $1 = date '2027-06-10'
where departure >= ($1::date)::timestamp     at time zone 'Europe/Nicosia'
  and departure <  ($1::date + 1)::timestamp at time zone 'Europe/Nicosia'
-- the same time on the next day, also across a clock change
((departure at time zone 'Europe/Nicosia') + interval '1 day') at time zone 'Europe/Nicosia'
-- quarter for a report
date_trunc('quarter', departure at time zone 'Europe/Nicosia')
```

## 9. Places and distances (BE-16)

**Today (Verified).** A place is free text. "Larnaca Airport", "LCA" and "Αεροδρόμιο Λάρνακας" are three different places. The listing has columns for coordinates, but the app never fills them (`api/empty-legs/route.ts:143-172`). So there is no distance and no "on my way home". The demand map always fails (BE-26).

**Recommendation.** About 60 fixed places: airports, ports, towns, hotel areas, larger villages. Each has three names, a district and coordinates. The driver picks one and may add own words. The tested file [08-places.sql](appendix/08-places.sql) contains the table, the links from the listing, and:

- a trigger that sets district and airport from the place, so they can never disagree,
- a distance function without the map extension. Larnaca Airport to Paphos is 110.2 km in a straight line, the extension says 110.4,
- the question "on my way home" (10.6).

Somebody who knows the island must collect the places once and check them on a map. That takes 3 to 5 of the 8 to 16 hours of BE-16. The test used seven rough points. Straight lines are enough for sorting. Road distances can come from a small table, 60 by 60 places, filled once. The map extension is not needed (DB-24).

**No position of drivers is stored,** and it should stay so ([10, chapter 9](10-COMPLIANCE.md)). "I am at Larnaca Airport" is a tap, not a track.

## 10. Speed and growth

### 10.1 How we measured, and the assumptions

We filled empty copies with invented data for 100 to 50,000 drivers and asked the main questions as a signed-in driver. Each number is the middle value of seven drivers. **It ran on PostgreSQL 16 on a small shared computer with four slow cores, not on the live server.** Use the numbers to compare, not as a promise.

**Assumptions.** 6 listings per driver and month, 3 months of history, 1 open listing for every 2 drivers. Per listing 4 changes and 5 notices, per taken listing 5 messages. A tenth of the day's changes falls into the busiest hour, when 20 percent of the drivers have the list open. On average over the day it is 5 percent. Positions of drivers: none, Dromos does not store them (chapter 9).

Cyprus has 1,893 taxi licences (**Reported**, [03](03-COMPETITOR-ANALYSIS.md)). More than 2,000 drivers means other countries.

### 10.2 Results on today's table (Verified, milliseconds)

Three values per cell: **today / with the new access rules / with the new indexes too**. All 13 questions at six sizes: [appendix, speed](appendix/08-speed-measurements.md).

| Question | 1,000 drivers | 50,000 drivers |
|---|---|---|
| All open listings, as the app asks today | 2.1 / 4.1 / 3.9 | 64.3 / 67.8 / 62.1 |
| The first 30 | 2.1 / 4.0 / 3.5 | 2.4 / 4.3 / 3.7 |
| One route, one day | 1.6 / 3.8 / 3.7 | 9.8 / 12.0 / 5.5 |
| Jobs near me, by distance on the map (15 km) | 13.1 / 14.3 / 14.5 | 15.2 / 17.8 / 17.8 |
| **List of conversations (20)** | 13.6 / 10.7 / 3.6 | **580.4** / 381.0 / **4.8** |
| **One conversation (newest 50)** | 4.4 / 4.3 / 1.3 | **165.8** / 197.4 / **1.5** |

The two chat questions stop with an error today. For their first value only this error was repaired.

1. **Tighter access rules cost almost nothing,** at most seven milliseconds. Only one conversation became slower by 32, and with its index it needs 1.5.
2. **Only the chat needs an index urgently.** Without it the database reads 1,170,982 rows to find 24, with it 24 (126 against 0.4 milliseconds).
3. **The search by distance on the map** is the slowest small question. The search by fixed places needs about a quarter of that time.
4. **The advisor of the provider** shows 82 warnings about rules that are calculated for every row, and 35 overlapping rules. On today's table we found no effect (DB-15). On the new model the effect was large (10.4).

### 10.3 Indexes (DB-16)

[08-indexes-new-model.sql](appendix/08-indexes-new-model.sql) contains 9 indexes for the main questions. The private people module creates six of them already. 32 more are for links: without them the deletion of one row reads whole tables. The file removes 19 that repeat another index or that no question can use. Each of them slows down every new row.

Today the installation takes no time. Later use `create index concurrently`, one line at a time, which does not block the table. The advisor also names 76 unused indexes, which is normal in an empty database. Look again after three months.

### 10.4 The new listing model: ask each question once

The first version of the new access rules asked two functions for **every row**: "is this my listing?" and "may I see it?". The index for the open listings was missing too. Time for the first 30 listings (**Verified**, all values: [appendix, part 4](appendix/08-speed-measurements.md)):

- **First version:** 1.2 seconds with 1,000 drivers. With 10,000 we stopped it after one minute.
- **With the indexes and the new rules:** 3.2 milliseconds with 10,000 drivers, 3.8 with 50,000.
- **With the indexes only:** 17.6 milliseconds with 10,000 drivers, but the complete list still needs 2 seconds.

**The lesson for the developer.** In an access rule, wrap every question that does not depend on the row: `(select i_may_work())`. Then the database asks it once per query, not once per row. **Install both repairs, or the new list becomes unusable at about 1,000 drivers.** The rules are in the private people module, the indexes in the file of 10.3.

### 10.5 What breaks first?

The database itself carries 50,000 drivers. The screens do not, for two reasons:

- **Every change makes every open list load again** (`lib/hooks/useRealtimeLegs.ts:22-37`, `app/rides/page.tsx:121-126`, PERF-05). Twice as many drivers mean four times the work.
- **The page loads all open listings** (PERF-03). 1,000 listings are 1,104 kB, compressed 38 ([11, chapter 9](11-PERFORMANCE.md)). A shorter form of the list is 513 kB, its first 30 listings 15.

Measured with eight visitors at the same time and 50,000 drivers: 343 visits of the list per second with 1,000 listings, 1,669 with the first 30.

**Calculation** with the assumptions of 10.1. The sizes were measured, except for 2,000 drivers. The data is counted uncompressed: 513 kB for 1,000 listings, at most 1,000 listings per load. Compressed it is far less. What it costs: [11, chapter 12](11-PERFORMANCE.md).

| Drivers | Open listings, size | Reloads in the busiest hour | Data per month | What breaks first today |
|---|---|---|---|---|
| 100 | 50, 27 MB | 160 | 0.3 GB | The message page: 7.6 seconds with 21 conversations at a delay of 0.08 seconds per question, repaired 0.5 (PERF-02) |
| 500 | 250, 50 MB | 4,000 | 38 GB | The same, now for everybody: after three months a driver has about 23 conversations |
| 1,000 | 500, 78 MB | 16,000 (4 per second) | 308 GB | The data volume. The paid plan contains 250 GB ([page of the provider](https://supabase.com/docs/guides/platform/billing-on-supabase)) |
| 2,000 | 1,000 | 64,000 (18 per second) | 2,460 GB | The page loses listings without a word: the data interface sends at most 1,000 rows, if the usual setting is active (**Needs access**) |
| 5,000 | 2,500, 305 MB | 400,000 (111 per second) | 15,400 GB | Costs, slow phones |
| 10,000 | 5,000, 589 MB | 1,600,000 (444 per second) | Not counted | The database: more than the measured 343 per second |
| 50,000 | 25,000, 2.9 GB | 40,000,000 (11,111 per second) | Not counted | Impossible |

**With four changes nothing breaks up to 10,000 drivers** (**Calculation**):

1. Load only the first 30 listings.
2. Show a line "3 new jobs, tap to load", with at most one refresh in 30 seconds.
3. Ask one question for the whole chat list.
4. Install the indexes.

10,000 drivers then make about 67 visits per second, 50,000 make 333. The measured capacity is 1,669. At 50,000 a larger server and an archive for old rows come on top.

**Notices.** 30 for one listing are stored in 3.9 milliseconds. At 50,000 drivers that would be 300,000 a day. Without deletion the database would grow by about 3 GB a month, with the periods of chapter 14 it stays stable.

**Positions of drivers** would be no technical problem. If 10 percent of 50,000 drivers sent one every minute (**Assumption**), that would be 83 per second, and 17,637 were possible. The obstacle is data protection.

### 10.6 The shared question: "What fits my way home?"

Home page, alerts and a later message bot should ask the database the same question: the function `jobs_on_my_way` in [08-places.sql](appendix/08-places.sql). It reads with the rights of the driver and asks the base area rule ([10, chapter 2](10-COMPLIANCE.md)). So it never shows a job that the driver may not take.

**Test with seven invented jobs (Verified).** Paphos licence, four seats, free at Larnaca Airport now, home in Paphos, waits up to three hours. "Strict" is the rule at the start: a trip begins in the own base area, or begins at an airport and ends in the own base area.

| Job | Fits the way home? | Shown with the strict rule? |
|---|---|---|
| Larnaca Airport to Paphos, in 1 hour, 3 seats | Yes, first | **Yes** |
| Larnaca town to Paphos Airport, in 1.5 hours, 2 seats | Yes, second: 5 km to the pickup, ends 8.5 km from home | No: begins in the base area of others, and not at an airport |
| Larnaca Airport to Limassol, in 30 minutes | Yes, third: 53 km closer to home | No: ends in the base area of others |
| Larnaca Airport to Ayia Napa. To Paphos with 8 seats. To Paphos in 5 hours. The own listing | No: wrong way, car too small, too late, own | No |

The rule is one line in the table `platform_rules`: strict shows 1 job, "start or end" 2, switched off 3. **The strict rule takes away two of three fitting jobs in this example. So the lawyer's answer matters much for the business.** An account without an approved licence gets an empty answer.

## 11. Live updates

"Live" means that a page changes without reloading. In production six tables send live signals: `empty_legs`, `messages`, `notifications`, `counter_offers`, `handoff_proposals`, `follows`. The code uses the first four. It also listens to `feed_posts`, which sends nothing, and to `airport_queue`, which does not exist (**Verified**).

**Recommendation.** Live signals only for own messages, notices and jobs (PERF-05). **Needs access:** the live service was not part of our copy. Check in the test project that a signal never reaches somebody who may not read the row (SEC-37).

## 12. The repository against production (OPS-02)

### 12.1 What differs (Verified)

The 17 files in `supabase/migrations` should build the database. On an empty one they stop at 007 and 014, because one statement in each cannot run. Then they stop at 015, which needs a table of 014. Repaired by hand, the result still differs from production:

- **File 007** (table `airport_queue`, function `get_earnings_summary`) was never applied. The app asks for both and fails.
- **Two applied steps have no file:** 018 of 26 April 2026 (folder for licence photos) and 013a (switches the map extension on).
- **Files 001 to 006 and 008** were applied by hand, so production's list of 11 applied steps lacks them.
- **8 functions, the rules of three tables and of the file folders** were corrected by hand. The files hold the older text.
- **Only production has** a function that switches access rules on for every new table, and the limits of both folders: 5 MB, images only.

**Why this is dangerous.** Whoever applies the files to production brings back older access rules.

### 12.2 The starting file (tested)

One file describes the present production, rule by rule. The proof:

- An empty platform, then the file, compared with production: **0 differences** in 961 lines of structure. 406 of 406 objects and 98 of 98 access rules are identical.
- The file a second time: refused, nothing changes.
- The new access rules on top, compared with the same rules on a copy of production: 0 differences in 1,190 lines.

The file (2,321 lines) contains every access rule of today, so it is delivered privately. It comes into the repository only when the repository is private (LEG-25).

### 12.3 Order of the repair

The seven steps with the commands are in [12, chapter 5.2](12-INFRASTRUCTURE.md). **Production itself is not changed,** only its list of applied files is corrected. Never run the starting file there.

### 12.4 Rules for every later change

On top of the seven rules in [12, chapter 5.3](12-INFRASTRUCTURE.md):

- A new column, table or function is closed for the app until a right is given by name.
- Access rules ask each question only once, with `(select ...)` (10.4).
- A new check on a table with data comes in two steps, `not valid`, later `validate`, so that old rows cannot stop the change.
- Every link has an index (10.3), and links to people point to `profiles` (5.2).
- After every change a command writes the TypeScript description of the tables. 38 of 219 database calls in the code cannot work today, and such a description finds them at once (BE-21).

**The permission test.** 182 attempts with nine kinds of user, from the visitor to the administrator, give 1,638 results. The script and the wanted result for each are delivered privately. As delivered they run only on the test computer of this audit. So the developer first enters the address of a test copy, never of the live database, and loads the invented people of the same package there, before any of the prepared files. The same is true for the 346 steps (15.3). Run the permission test after every change of an access rule.

## 13. Backup and restore (OPS-06)

**State.** The free plan has no copies to download (**Reported**, [documentation of the provider](https://supabase.com/docs/guides/platform/backups)). The handbook for faults (`docs/runbook.md`) contains no word about a restore (**Verified**).

**Recommendation.** The paid plan with a daily copy, plus an own encrypted copy every night at a second company. The steps, and the four parts that the official restore leaves out without a word: [12, chapter 9](12-INFRASTRUCTURE.md).

**Rehearsal (Verified).** Invented data for 50,000 drivers, 3.09 GB. The copy took 29 seconds (file of 794 MB), the restore 31. All 8.5 million rows were back, and the sum of all amounts, 64,721,760.00 euros, was equal to the cent. All access rules were back too.

**After every restore, also in a rehearsal,** follow the eight steps of the [runbook](appendix/12-RUNBOOK.md). Compare accounts, approved licences, listings, agreed jobs and messages with yesterday, number and newest entry. Run the permission test too (12.4): a copy without access rules is an open door. Delete a rehearsal copy the same day.

**Going back to an exact minute** is a paid extra of about 94 euros a month ([page of the provider](https://supabase.com/docs/guides/platform/backups)). Not for the start: one copy a night loses at most one day, and the drivers know their jobs of the day. Take it at the latest when drivers pay.

## 14. How long data is kept (LEG-13)

**State (Verified).** Nothing is ever deleted by age, although two database files say the opposite.

**Recommendation.** The periods and their reasons come from [10, chapter 9](10-COMPLIANCE.md). Lines with * are our addition. **Needs legal advice** (question L8). The function `apply_retention` in [08-retention.sql](appendix/08-retention.sql) deletes everything that has no other remark. It was tested on the old and on the new tables: old rows go, newer ones stay, a second run finds nothing.

| Data | Period |
|---|---|
| Passenger name, phone, address, flight | Hidden 24 hours after the trip, deleted after 30 days, longer only while a dispute is open. By `people_housekeeping` of the private people module |
| Photos of licence and insurance | 7 days after the decision, 30 days after the upload at the latest. A task of the server, not written yet |
| Licence number, class, base area, dates of the check | 3 years after the last job. The function counts from the day the account is closed, which is later |
| Account, contact data, car | At once when the account is closed, by `close_account`. The developer empties the sign-in record with the e-mail address by hand. Document 10 allows 30 days |
| Listings nobody took, reviews | 24 months |
| Agreed jobs with amounts | 6 years without passenger data, after 24 months without names for other members. Not written yet, first deletion in 2033 |
| Messages, closed reports and disputes, free texts in the job history | 12 months. The facts (who, what, when) stay with the job |
| Bot texts, bot drafts, voice texts | 7 days |
| Phone numbers of bot users who are no members | 30 days |
| Numbers left on the start page | On request, at the latest after 6 months. By hand, not in the model |
| Product events (which button, when) | 90 days, then only daily totals. By `fold_events` in [07-measuring.sql](appendix/07-measuring.sql) |
| Notices in the app * | 90 days |
| Waiting list of messages * | 30 days |
| Flights and flight watches * | 7 days after the flight. The provider allows no longer (reported) |
| "Opened the app", one line per driver and day * | 13 months, for the comparison with last year |
| Private diary of a driver, answered support questions * | 12 months |
| Log of the office * | 3 years, like the licence data |
| Nightly copies | 30 days, a rule at the second company |

`select * from public.apply_retention(true);` only counts and changes nothing. Look at its answer for one week. Then switch on its timer, the last lines of the [file of the timers](appendix/12-timers.sql).

The periods for invoices, technical logs and tax data are in [10, chapter 9](10-COMPLIANCE.md). The new tables hold none of these.

## 15. The recommended model and the safe way there

### 15.1 The model in one picture

The core as it was built and tested. Reasons and rules: [07, chapters 7 and 8](07-BACKEND-AUDIT.md). All tables with all columns: [appendix, part 11](appendix/08-ALL-TABLES.md).

```mermaid
erDiagram
  profiles ||--o| profile_contacts : "user_id (deleted)"
  profiles ||--o| driver_verification : "user_id (deleted)"
  profiles ||--o{ vehicles : "owner_id (deleted)"
  profiles ||--o{ driver_documents : "driver_id (deleted)"
  profiles ||--o{ driver_suspensions : "driver_id (blocks)"
  profiles ||--o{ saved_routes : "driver_id (deleted)"
  profiles |o--o{ listings : "offered_to (blocks)"
  profiles ||--o{ listings : "owner_id (blocks)"
  profiles |o--o{ assignments : "driver_id (blocks)"
  profiles ||--o{ assignments : "taker_id (blocks)"
  profiles ||--o{ reassign_offers : "to_driver (blocks)"
  profiles ||--o{ reviews : "reviewee_id (deleted)"
  profiles ||--o{ reviews : "reviewer_id (deleted)"
  profiles ||--o{ conversation_participants : "user_id (deleted)"
  profiles ||--o{ messages : "sender_id (deleted)"
  vehicles |o--o{ driver_documents : "vehicle_id (deleted)"
  vehicles |o--o{ assignments : "vehicle_id (blocks)"
  places |o--o{ listings : "destination_place_id (blocks)"
  places |o--o{ listings : "origin_place_id (blocks)"
  listings ||--o| listing_private : "listing_id (deleted)"
  listings ||--o{ assignments : "listing_id (blocks)"
  listings |o--o{ reviews : "listing_id (deleted)"
  listings |o--o{ conversations : "listing_id (emptied)"
  assignments |o--o{ assignments : "previous_id (blocks)"
  assignments ||--o{ reassign_offers : "assignment_id (blocks)"
  conversations ||--o{ conversation_participants : "conversation_id (deleted)"
  conversations ||--o{ messages : "conversation_id (deleted)"
  listings {
    listing_kind kind
    listing_status status
    uuid owner_id FK
    uuid company_id FK
    timestamptz window_start
    timestamptz window_end
    integer seats
    numeric_8_2 fare_eur
    numeric_8_2 between_eur
    numeric_8_2 driver_gets_eur
  }
  listing_private {
    text passenger_name
    text passenger_phone
    text pickup_detail
    text flight_number
  }
  assignments {
    uuid taker_id FK
    uuid driver_id FK
    uuid vehicle_id FK
    uuid previous_id FK
    assignment_status status
    tstzrange busy
  }
```

The model has 66 tables, the 41 of today and 25 new ones, with 98 links. **Not written yet:** publishing, keeping open, taking back, offering an agreed job to a colleague, cancelling by the office ([07, chapter 8.12](07-BACKEND-AUDIT.md)).

### 15.2 Two steps, in this order

| | The prepared repair | The new model |
|---|---|---|
| What it is | One main and two smaller database files and 29 app files, only as a complete set | The tables of 15.1 |
| Good for | A trial with 5 to 10 drivers whom you know and whose papers you saw | Everything after it |
| What is missing | Papers with end dates, suspension, two amounts, own table for passenger details, history | The screens |
| Tests in our copy | 51 of 51 steps in the browser, 50 of 50 races with one winner | 219 of 219 steps, 127 more for additions and suspended members, 37 kinds of races, 30 of 30 through the real data interface |
| Way back | Undo files (tested), then at once the first package of access rules again | The copy from before |

**Rejected:** a strict repair of today's table, because five kinds of listing and two amounts still do not fit into it.

**Nobody has to start again.** Two test drivers did a complete journey on the repaired table. Then we took the repair back with its undo files and installed the new model: 0 differences in 1,562 lines to a direct installation. Accounts, approvals, cars, phone numbers, old listings and messages were kept. The ratings of the trial are kept as a copy and no longer shown.

**Do not mix.** The two steps change the same tables, and each has its own order of files (private annex, section 3). On the live database each step runs only as the one prepared file of the annex, everything or nothing. In a copy for tests the published files run in this order, after the first package of access rules: `07-target-model`, `07-messages`, `07-owner-figures`, `07-routes-and-plans`, `07-measuring`, then the private people module, then `08-places`, `08-indexes-new-model`, `08-retention`.

**Two lists are empty after the installation, fill them before the first approval:** the required papers (`required_documents`) and the places (`places`). As long as the first list is empty, the system asks nobody for a missing insurance paper. Then start the four timers of [12-timers.sql](appendix/12-timers.sql): without them no old listing ends and no passenger data is deleted. The fifth, the deletion by age, stays off at first (chapter 14).

### 15.3 The switch to the new model, step by step

1. If there was a trial version, tell its drivers. Finish or cancel all jobs, until no listing is claimed, confirmed or in progress.
2. Make a copy and restore it once (chapter 13).
3. In the test project load the invented people first (12.4), then install the prepared file of step 5. Run the permission test and the 346 steps there.
4. Choose a quiet hour and close the site: publish a version that answers every address with one fixed page. The app has no such page yet.
5. Run the one prepared file of the private annex, everything or nothing. After a trial it is the file that takes the repair out and puts the new model in (section 3.3). If the repair was never installed (small order), it is the file for a database with only the first package of access rules (section 3.1). The wrong one stops and changes nothing. Never run the single files one after the other on the live database. Then follow the other steps of section 3.3: request limits, second factor, the four timers. The compare script must show 0 differences to the test project. Release the new version of the app, then open the site again.
6. Two test drivers do one journey with two real phones: publish, take, confirm, message, finish.
7. The old tables stay locked, readable only for the owner. Safety copies go after 30 days, old tables after 90 (chapter 16).

**Way back until step 6:** the previous version of the app and the copy of step 2. After step 6 the new tables hold new data, so repair forward.

## 16. Old tables: how they leave (DB-02)

Switch off the page (UX-48, UX-58, BE-26), take away all rights of the app and keep an export of the rows. Wait 90 days. When the logs show that nothing asks for the table, delete it with one migration file.

| Table | Rows today | When it can go, and what must be true before |
|---|---|---|
| `airport_queue_listings` | 0 | First clean-up. Nothing uses it |
| `platform_config` | 3 | With the new price table, when prices stand in one place (DB-31) |
| `rides`, `bookings` | 4, 0 | 90 days after the page `/admin/rides` is off. The links from `reviews`, `transactions` and `conversations` are removed |
| `transactions`, `tax_exports` | 0 | With the earnings and tax pages. A plain list of jobs replaces them (LEG-11) |
| `empty_legs`, `counter_offers`, `handoff_proposals` | 3, 0, 0 | 90 days after the switch. The links from chats, hotel bookings, flights and bot drafts point to `listings` |
| `regulated_meter_rates` | 18 | Last. The weekly figures and the health address ([12, chapter 8.3](12-INFRASTRUCTURE.md)) read it and need another table first |
| `flight_leg_matches` | 0 | Switched off first. Goes when flights are built again on `listings` (BE-24) |

## 17. Access rules, separation, documents, history

### 17.1 State in short

Every own table has access rules. Some are too narrow, so that functions do not work (BE-03, FE-17, BE-17). Some need tightening before real drivers join (SEC items in [09](09-SECURITY-PRIVACY.md), details delivered privately).

In our copy, with the first package and the repair, **none of the 1,638 results of the permission test is more open than wanted**, and 18 are tighter. With the new model none is more open either. 34 are closed on purpose, because they ask for old tables.

### 17.2 How the new rules work

- **Nobody gets anything by default.** Every right is given by name (12.4).
- **Visitors get nothing about people.** They read only places and tariffs.
- **Private data has its own tables:** contact data, passenger details, papers.
- **Reading by rule, changing by function.** The app cannot write into a job. It asks a function, which checks and records.
- **One meaning of "may work":** licence approved, not suspended, all papers valid.
- **The office is not all-powerful.** It reads passenger details only while a dispute is open.

### 17.3 Hotels, companies and fleets side by side

A hotel must never see the guests of another hotel. The separation must be corrected before the first hotel joins (SEC-08). In our copy with the new rules, two hotels saw only their own data in all tested cases. Fleets use the same pattern.

### 17.4 Papers of drivers

| Point | Today (Verified) | Target |
|---|---|---|
| Place | A private folder, images up to 5 MB | Same |
| Upload | The form saves into a folder with another name, which does not exist (`auth/register/page.tsx:187-209`). The error is ignored without a message, so the application arrives without photos | Right folder name, visible error |
| Address | No photo is stored yet, so there is nothing to open | Only the file name is stored. The administrator opens it with an address that works for one hour at most |
| Reading | Owner and administrator | Same, and every view is recorded |
| Rules of the folder | Need correction (SEC-15, details delivered privately) | Corrected rules, tested in our copy |
| Expiry, decision per paper | Missing (LEG-05) | `driver_documents` |
| Deletion | Never. The driver cannot do it either | 7 days after the decision, 30 days after the upload at the latest |

### 17.5 History (QA-18, SEC-30)

The database writes two lists itself, and nobody can change them through the app:

- `listing_events`: every step of a job, who did it, when, how many hours before the start.
- `admin_audit_log`: every decision of the office with its reason, and every opening of an application.

This must start on the first day. What was not recorded cannot be added later, and disputes need it ([09, chapters 3 and 4](09-SECURITY-PRIVACY.md)).

### 17.6 The owner's numbers every morning

`owner_metrics(from, to)` returns 26 lines, `owner_routes` the ten most important routes ([07, chapter 12.6](07-BACKEND-AUDIT.md)). Only the server may call them. A reported no-show counts here at once, in the record of the driver only after the decision or 14 days without an objection.

## 18. Findings

Proof, solution and acceptance: [register](FINDINGS-REGISTER.md). In brackets: the old number. Do not add the hours up, most are shared with other documents.

| ID | Priority | Finding | Hours | Chapter |
|---|---|---|---|---|
| BE-01 (DB-04, QA-06) | P0 | No driver can take a job, and the simple repair would let several drivers win the same job | 8-14 | 6 |
| BE-02 (DB-03) | P0 | The list of jobs and the job page cannot load, and a second fault waits behind the first one | 6-10 | 3, 5.2 |
| BE-03 (DB-05) | P0 | Chat, price offers, hotels and company accounts cannot be read, because the access rules call themselves | 4-8 | 2, 17.1 |
| LEG-05 (DB-07) | P0 | Taxi class, base area, vehicle licence, insurance and expiry dates are not recorded, and two classes in the form do not exist in the law | 16-28 | 2, 17.4 |
| OPS-02 (DB-01) | P0 | The repository cannot rebuild the production database | 12-24 | 12 |
| OPS-06 (DB-21) | P0 | There are no backups, and a restore was never tried | 5-9 | 13 |
| BE-09 (DB-11, OPS-09) | P1 | Nothing runs by itself: listings, reservations and hand-offs never expire | 6-12 | 6.1 |
| BE-13 (DB-29) | P1 | Messages reach a driver only while the app is open, 6 of 14 kinds are never created, and the settings are read by nobody | 40-64 | 2 |
| BE-15 (DB-08) | P1 | The server stores impossible and duplicate listings | 6-10 | 5.3 |
| BE-16 (DB-12) | P1 | Places are free text: Greek and many local names are not recognised, and a price limit without legal basis depends on them | 8-16 | 9 |
| BE-17 (DB-35) | P1 | The admin area cannot run the marketplace | 40-70 | 17.1 |
| BE-20 (DB-30) | P1 | Stripe: lost events, ignored failed renewals, unknown price becomes "free", and the licence badge is mixed with the plan | 14-24 | 2 |
| BE-21 (DB-26) | P1 | 38 of 219 database calls in the code cannot work on the production structure | 10-18 | 12.4 |
| DB-02 (DB-23) | P1 | Two marketplaces side by side; ratings, earnings and seat bookings belong to the old one | 4-8 | 4, 16 |
| DB-09 | P1 | Duplicate accounts, licence numbers and phone numbers are possible | 2-4 | 5.4 |
| DB-14 (QA-14) | P1 | Days and quarters are cut in UTC, and two nights a year give wrong times | 4-8 | 8 |
| FE-17 (DB-20, BE-27) | P1 | The chat shows the oldest messages, shows own messages twice, and says "accepted" when the price was not changed | 8-14 | 2 |
| LEG-13 (DB-10, DB-22, SEC-29) | P1 | Nothing is deleted by age. No download, no self-service deletion. Deletion by hand damages the records of the other driver | 14-26 | 5.2, 14 |
| PERF-03 (DB-18) | P1 | The most important page shows its content last: the job list waits half a second by design, loads in the phone and loads everything | 4-8 | 10.5 |
| QA-12 (DB-27) | P1 | Vehicle details and preferences in Settings are never saved, and the driver is not told | 6-10 | 2 |
| QA-18 (DB-06) | P1 | Cancelling an agreed job leaves no trace, and the job giver is not told when the driver cancels | 10-16 | 17.5 |
| UX-58 (DB-33, BE-31) | P1 | A hotel booking promises a driver queue that does not exist | 1-2 | 16 |
| BE-24 (DB-28) | P2 | Flight matching can never suggest anything, and its data source has four gaps | 20-36 | 2, 16 |
| BE-26 (DB-13) | P2 | The demand map always fails and then says that there is no activity | 8-14 | 9 |
| BE-29 (DB-34) | P2 | Handing a confirmed job to a colleague is refused at both ends | 8-14 | 5.5 |
| BE-34 (DB-36) | P2 | No money record is ever written, so earnings, tax export and reviews have no source | 12-20 | 2 |
| DB-16 | P2 | Indexes are missing where they matter and doubled where they do not | 1-2 | 10.3 |
| DB-32 | P2 | Ratings and counters are calculated wrongly or never | 3-7 | 2 |
| PERF-02 (DB-17) | P2 | Pages ask the database one question after the other, although most questions do not depend on each other | 4-8 | 10.5 |
| PERF-05 (DB-19) | P2 | Every change of any job makes every open phone load the complete list again | 2-5 | 10.5, 11 |
| DB-15 | P3 | Access rules are evaluated for every row | none extra | 10.2 |
| DB-24 | P3 | The map extension is installed in the public schema | 1-2 | 4, 9 |
| DB-25 | P3 | Amounts are exact in the database, but one rounding function in the code is not | 1-2 | 7.1 |
| DB-31 | P3 | Settings in the database are not used by the code | 1-3 | 16 |

**Also touched, but treated elsewhere.** 07: BE-05 (details private), BE-14 (QA-29), BE-18. 09: SEC-06 (BE-04), SEC-07, SEC-11, SEC-12, SEC-16, SEC-17, SEC-33, SEC-38. 10: LEG-07, LEG-16, LEG-28. 12: OPS-11. [06](06-FRONTEND-AUDIT.md): FE-13 (UX-43), FE-22. 11: PERF-01 (OPS-08).

## 19. What could not be checked, and what is missing for it

| Not checked | What is missing for it |
|---|---|
| Speed on the live server: our copy ran PostgreSQL 16, live is 17.6. Live updates. The file service: its rules were tested directly in the database. The commands that correct the list of applied files | The test project |
| Copies that the provider holds. Size of the paid server. Highest number of rows per question. May the editor role change every rule that the packages change? The private annex has a way for both cases | Access |
| The new model as a whole. Database and data interface were tested | The new screens |
| Coordinates of the 60 places (chapter 9) | Somebody who knows the island |
| Periods of chapter 14 | A lawyer |

**Files for the developer.** Public: [all tables](appendix/08-ALL-TABLES.md), [places](appendix/08-places.sql), [indexes](appendix/08-indexes-new-model.sql), [retention](appendix/08-retention.sql), [speed](appendix/08-speed-measurements.md). None is part of the product yet. Access rules, starting file, tests and undo files are delivered privately. Keep them out of the public repository (12.2).
