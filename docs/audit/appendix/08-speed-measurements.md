# Appendix to 08: all speed measurements

*Belongs to [08-DATABASE-AUDIT.md](../08-DATABASE-AUDIT.md), chapter 10. For the developer who wants to compare after a change.*

## 1. How it was measured

- Empty copies of the structure were filled with invented data: today's tables in six sizes, the new model with 1,000, 10,000 and 50,000 drivers. Nothing was measured on the live system.
- **PostgreSQL 16 on a small shared computer with four slow cores.** The live database runs 17.6. Compare the values with each other, do not read them as a promise.
- Every question was asked as a signed-in driver, with the access rules on. Every value is the middle value of seven different drivers, in milliseconds.
- Differences of one to three milliseconds are noise.
- "Board" means the list of open jobs.

**Assumptions about the data**

| Assumption | Value | Compared with the cost cases of [12](../12-INFRASTRUCTURE.md) |
|---|---|---|
| Listings per driver and month | 6 | Low case 4, expected 8, high 12 |
| History in the database | 3 months | |
| Open listings at any moment | 1 for every 2 drivers, spread over 7 days | |
| Listings that find a colleague | About 60 to 65 percent of the older ones | Expected case 35. We took more, because taken jobs cost more |
| Notices per listing | 5 | Low case 5, expected 15, high 30 |
| Chat per taken listing | 1 conversation, 5 messages | Expected 8 messages |
| Places | 12 | |

**Assumptions about people at the same time** (for the calculation in 10.5). Each listing changes 4 times. A tenth of the day's changes falls into the busiest hour. In that hour 20 percent of the drivers have the board open, on average over the day 5 percent. Dromos stores no positions of drivers, so the calculation contains none.

## 2. How big the database gets

| Drivers | Listings | Of these open | Notices | Messages | Size of the database | After the new indexes |
|---|---|---|---|---|---|---|
| 100 | 1,850 | 50 | 9,250 | 5,745 | 27 MB | 29 MB |
| 500 | 9,250 | 250 | 46,250 | 29,195 | 50 MB | 54 MB |
| 1,000 | 18,500 | 500 | 92,500 | 58,760 | 78 MB | 84 MB |
| 5,000 | 92,500 | 2,500 | 462,500 | 293,045 | 305 MB | 330 MB |
| 10,000 | 185,000 | 5,000 | 925,000 | 584,880 | 589 MB | 635 MB |
| 50,000 | 925,000 | 25,000 | 4,625,000 | 2,927,515 | 2,863 MB | 3,090 MB |

## 3. Today's listing table

Three values per cell: **today / with the new access rules / with the new indexes too**. The two chat questions stop with an error today. For their first value only this error was repaired. "New indexes" means 7 for the main questions, 19 for links, and 19 old ones removed.

| Question | 100 | 500 | 1,000 | 5,000 | 10,000 | 50,000 |
|---|---|---|---|---|---|---|
| Board, all open listings (as the app asks today) | 2.0 / 3.4 / 3.3 | 1.7 / 3.4 / 4.3 | 2.1 / 4.1 / 3.9 | 7.3 / 12.0 / 9.4 | 11.4 / 14.4 / 14.2 | 64.3 / 67.8 / 62.1 |
| Board, first 30 | 2.1 / 3.3 / 3.5 | 1.9 / 4.1 / 3.9 | 2.1 / 4.0 / 3.5 | 2.2 / 6.2 / 3.5 | 1.8 / 4.3 / 3.9 | 2.4 / 4.3 / 3.7 |
| One route, one day | 2.0 / 3.0 / 1.5 | 1.6 / 3.3 / 3.8 | 1.6 / 3.8 / 3.7 | 2.2 / 6.5 / 5.3 | 2.8 / 4.5 / 3.9 | 9.8 / 12.0 / 5.5 |
| Candidates for a way back (from the airport, 3 hours) | 1.8 / 3.1 / 1.6 | 1.5 / 3.4 / 3.4 | 1.5 / 3.6 / 3.5 | 1.8 / 5.4 / 3.5 | 2.5 / 5.1 / 3.7 | 4.2 / 7.4 / 4.6 |
| Candidates for a way back, by distance on the map (15 km) | 12.8 / 15.5 / 13.7 | 12.5 / 13.8 / 17.2 | 13.1 / 14.3 / 14.5 | 14.4 / 21.6 / 15.3 | 13.8 / 17.8 / 15.6 | 15.2 / 17.8 / 17.8 |
| My jobs (50) | 2.4 / 3.6 / 2.9 | 1.8 / 3.3 / 3.2 | 1.9 / 3.5 / 3.2 | 2.1 / 6.6 / 2.9 | 1.8 / 3.8 / 3.6 | 2.1 / 3.6 / 3.8 |
| My notices (50) | 1.1 / 1.2 / 1.0 | 1.3 / 1.3 / 1.0 | 1.2 / 1.3 / 1.0 | 1.4 / 1.6 / 1.0 | 1.4 / 1.5 / 1.0 | 1.5 / 1.7 / 1.2 |
| Number of unread notices | 0.7 / 0.7 / 0.7 | 0.8 / 0.8 / 0.7 | 0.8 / 0.8 / 0.8 | 0.7 / 0.8 / 0.8 | 0.8 / 0.9 / 0.9 | 0.6 / 0.9 / 0.8 |
| **List of conversations (20)** | 10.8 / 4.2 / 3.5 | 9.6 / 7.9 / 4.5 | 13.6 / 10.7 / 3.6 | 59.3 / 51.9 / 4.4 | 106.3 / 74.8 / 4.3 | **580.4** / 381.0 / **4.8** |
| **One conversation (newest 50)** | 4.7 / 1.4 / 1.3 | 2.9 / 2.4 / 1.4 | 4.4 / 4.3 / 1.3 | 21.0 / 20.0 / 1.3 | 34.0 / 28.8 / 1.5 | **165.8** / 197.4 / **1.5** |
| Publish a listing | 6.2 / 8.8 / 8.3 | 6.5 / 8.0 / 9.2 | 6.5 / 11.7 / 7.7 | 6.7 / 10.5 / 8.5 | 6.5 / 8.2 / 8.5 | 8.1 / 7.8 / 8.0 |
| Take a listing (new function) | - / 10.9 / 12.3 | - / 11.8 / 17.4 | - / 13.7 / 13.0 | - / 32.4 / 11.6 | - / 11.9 / 10.6 | - / 13.1 / 13.2 |
| Figures for the administrator, 30 days | 3.7 / 3.3 / 3.6 | 5.8 / 4.4 / 6.0 | 4.2 / 4.8 / 4.4 | 9.2 / 11.5 / 9.6 | 14.1 / 15.7 / 11.9 | 43.4 / 47.0 / 69.0 |

The very last value, 69.0, was disturbed. A repeat with the same amount of data gave 38 to 51 milliseconds in all three states.

**Why the chat needs its index,** the plan of the database with 50,000 drivers:

```text
today   Seq Scan on conversation_participants      Rows Removed by Filter: 1170982      Execution Time: 126.384 ms
new     Index Only Scan using participants_by_user  rows=24                              Execution Time: 0.432 ms
```

## 4. The new listing model

The first version of the access rules asked two functions for every row, and the index for the open board was missing. "New rules" ask every question once per query.

| Question | First version, 1,000 drivers | First version, 10,000 drivers | 10,000, only the indexes | 10,000, only the new rules | 10,000, both | 50,000, both |
|---|---|---|---|---|---|---|
| Board, first 30 | **1,170** | **over 60,000, stopped** | 17.6 | 27.0 | 3.2 | 3.8 |
| Board, all open listings | 1,163 | over 60,000, stopped | **2,051** | 25.4 | 5.1 | 19.7 |
| One route, one day | 186 | 20,087 | 331 | 23.5 | 3.3 | 6.2 |
| My own listings (50) | 1.9 | 2.5 | 2.0 | 0.5 | 0.6 | 0.8 |
| One job with passenger data | 1.7 | 2.6 | 1.6 | 2.4 | 1.7 | 2.0 |
| History of one job | 5.7 | 65.3 | 1.6 | 64.6 | 1.7 | 2.0 |
| My jobs as a driver (50) | 12.0 | 122.7 | 1.7 | 35.9 | 1.1 | 1.6 |

"Stopped" means: after 60 seconds the measurement was ended.

## 5. Other measured values

| What | Data | Result |
|---|---|---|
| Board visits, eight visitors at the same time | 50,000 drivers | 343 per second with 1,000 listings, 1,669 per second with the first 30 |
| Size of the board in a shorter form, not compressed | 1,000 listings / first 30 | 513 kB / 15 kB |
| Record of one member | 50,000 drivers | 7.3 ms |
| Jobs on my way home | 25,000 open listings | 9.6 ms |
| 30 notices for one listing, one command | | 3.9 ms, 298 bytes each |
| Changing the position of a driver (not recommended) | 46,819 drivers | 17,637 per second |
| The nearest 30 drivers (not recommended) | 46,819 drivers | 8.0 ms |
| Installing the indexes (an earlier version with 26) / the new access rules | 50,000 drivers | 6.6 s / 2.0 s |
| Copy of the whole database, 3.09 GB | 50,000 drivers | 29 s, file of 794 MB |
| Restoring it into an empty database | 50,000 drivers | 31 s |

**Calculations with these values**

- **Notices.** At 50,000 drivers, 30 notices per listing are 300,000 a day, about 90 MB. Without deletion the database would grow by about 3 GB a month. With the 5 notices per listing of our test it would be about 1 GB.
- **Positions.** If 10 percent of 50,000 drivers sent a position every minute, that would be 83 per second.
- **Data for one driver.** 100 visits a month with 15 kB each are 1.5 MB (**Assumption:** 100 visits).

How long whole pages take in the phone is in [11](../11-PERFORMANCE.md).
