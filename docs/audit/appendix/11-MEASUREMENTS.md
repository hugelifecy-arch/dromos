# Speed: all single runs and the complete tables

*Belongs to [11-PERFORMANCE.md](../11-PERFORMANCE.md). Measured on 24 December 2026, commit 4684151. Part 1.1 comes from the live site, everything else from a local copy with invented data. Every value comes from a test program that imitates a phone or a computer, not from real visitors. The raw files of the live test are in the archive that was handed over separately.*

**How to read it.** Three numbers in a cell are the three runs, in the order in which they were made. The middle value ("median") is the one between the other two. "in all" means: the same value in every run. ms is a thousandth of a second. "Blocked" is the time in which the phone cannot react while the page starts. "First answer" is the time until the server sends the first byte. KB are 1,024 bytes, kB are 1,000 bytes.

## 1. Lighthouse 13.9.1, single runs

The line and the processor are calculated ("simulated"), not really slowed down. Phone: 1.6 Mbps, 150 ms delay, processor 4 times slower, screen 412 x 823. Computer: 10 Mbps, 40 ms, normal processor, screen 1,350 x 940.

### 1.1 Live site, phone and computer (24 runs, 17:46 to 17:49 UTC, from a data centre in the United States)

Phone:

| Page | Speed | First text, ms | Largest content, ms | Blocked, ms | First answer, ms | KB, requests |
|---|---|---|---|---|---|---|
| `/` | 99 in all | 948, 935, 924 | 948, 935, 924 | 113, 119, 109 | 25, 23, 25 | 267 KB, 19 |
| `/pricing` | 99 in all | 953, 930, 939 | 953, 930, 939 | 114, 118, 107 | 26 in all | 267 KB, 19 |
| `/auth/login` | 98, 97, 98 | 937, 946, 941 | 937, 946, 941 | 180, 181, 172 | 27, 24, 24 | 263 KB, 18 |
| `/auth/register` | 99, 99, 98 | 939, 935, 937 | 939, 935, 937 | 134, 144, 168 | 25, 26, 27 | 271 KB, 20 |

Computer:

| Page | Speed | First text, ms | Largest content, ms | Blocked, ms | First answer, ms | KB, requests |
|---|---|---|---|---|---|---|
| `/` | 100 in all | 272, 269, 286 | 272, 269, 286 | 0 in all | 23, 25, 26 | 267 KB, 19 |
| `/pricing` | 100 in all | 275, 259, 291 | 275, 259, 291 | 0, 1, 12 | 25, 25, 24 | 267 KB, 19 |
| `/auth/login` | 100 in all | 291, 277, 290 | 291, 277, 290 | 0, 0, 2 | 24, 25, 29 | 263 KB, 18 |
| `/auth/register` | 100 in all | 276, 285, 283 | 276, 285, 283 | 0 in all | 25, 24, 27 | 271 KB, 20 |

### 1.2 Local copy, phone (30 runs, 18:32 to 18:49 UTC)

| Page | Speed | First text, ms | Largest content, ms | Blocked, ms | First answer, ms | KB, requests |
|---|---|---|---|---|---|---|
| `/` | 99, 100, 100 | 760, 758, 778 | 760, 758, 778 | 101, 56, 81 | 3, 3, 4 | 266 KB, 19 |
| `/pricing` | 100 in all | 759, 761, 761 | 759, 761, 761 | 55, 56, 64 | 1, 3, 3 | 266 KB, 19 |
| `/auth/login` | 100 in all | 760, 765, 765 | 760, 765, 765 | 48, 74, 46 | 10, 7, 7 | 262 KB, 18 |
| `/auth/register` | 100, 98, 99 | 759, 762, 764 | 759, 762, 764 | 47, 152, 100 | 4, 5, 5 | 270 KB, 20 |
| `/app/feed` | 99, 99, 94 | 769, 763, 764 | 769, 763, 2903 | 113, 100, 116 | 13, 16, 12 | 587 KB, 34 |
| `/app/rides` | 100 in all | 762, 762, 763 | 762, 762, 763 | 66, 56, 74 | 6 in all | 288 KB, 30 |
| `/app/post` | 100 in all | 761, 758, 763 | 761, 758, 763 | 58, 70, 58 | 4, 5, 5 | 287 KB, 26 |
| `/app/notifications` | 95, 90, 94 | 914, 919, 919 | 2805, 3132, 2959 | 87, 201, 122 | 15, 13, 20 | 309 KB, 37 |
| `/app/profile` | 98, 94, 99 | 816, 773, 775 | 816, 2975, 775 | 170, 117, 126 | 16, 13, 11 | 602 KB, 40 |
| `/app/heatmap` | 69, 75, 62 | 920, 928, 932 | 5511, 5529, 5691 | 429, 251, 696 | 13, 10, 5 | 573 KB, 46, 47, 47 |

### 1.3 Local copy, computer (30 runs, 18:42 to 18:48 UTC)

| Page | Speed | First text, ms | Largest content, ms | Blocked, ms | First answer, ms | KB, requests |
|---|---|---|---|---|---|---|
| `/` | 100 in all | 215, 209, 216 | 215, 209, 216 | 0 in all | 3, 7, 1 | 266 KB, 19 |
| `/pricing` | 100 in all | 211, 213, 207 | 211, 213, 207 | 0 in all | 5, 7, 3 | 266 KB, 19 |
| `/auth/login` | 100 in all | 206, 214, 208 | 206, 214, 208 | 0 in all | 4, 4, 3 | 262 KB, 18 |
| `/auth/register` | 100 in all | 212, 210, 213 | 212, 210, 213 | 0 in all | 6, 4, 1 | 270 KB, 20 |
| `/app/feed` | 100 in all | 216 in all | 216 in all | 0 in all | 15, 16, 12 | 587 KB, 34 |
| `/app/rides` | 100 in all | 210, 212, 217 | 210, 212, 217 | 0 in all | 6, 11, 13 | 288 KB, 30 |
| `/app/post` | 100 in all | 211, 226, 219 | 211, 226, 219 | 0 in all | 14, 17, 10 | 287 KB, 26 |
| `/app/notifications` | 100 in all | 260, 265, 255 | 260, 265, 255 | 0 in all | 24, 11, 14 | 310 KB, 39 |
| `/app/profile` | 100 in all | 219, 213, 215 | 219, 213, 215 | 0 in all | 30, 20, 24 | 602 KB, 40 |
| `/app/heatmap` | 97, 97, 96 | 256, 262, 257 | 1299, 1317, 1340 | 0, 0, 3 | 5, 7, 23 | 574 KB, 57, 53, 57 |

### 1.4 Local copy, second check by a second AI reviewer, phone (18 runs, 21:05 to 21:07 UTC)

| Page | Speed | First text, ms | Largest content, ms | Blocked, ms | First answer, ms | KB, requests |
|---|---|---|---|---|---|---|
| `/` | 100 in all | 763, 759, 761 | 763, 759, 761 | 55, 33, 46 | 3, 2, 3 | 266 KB, 19 |
| `/auth/register` | 100 in all | 761, 760, 758 | 761, 760, 758 | 75, 37, 49 | 7, 4, 4 | 270 KB, 20 |
| `/app/feed` | 100, 100, 99 | 765, 761, 765 | 765, 761, 765 | 86, 75, 126 | 13, 12, 13 | 587 KB, 34 |
| `/app/rides` | 100 in all | 758, 762, 763 | 758, 762, 763 | 41, 55, 47 | 5 in all | 288 KB, 30 |
| `/app/profile` | 94, 94, 93 | 759, 762, 761 | 3075, 3080, 3082 | 87, 92, 93 | 11, 10, 10 | 602 KB, 40 |
| `/app/heatmap` | 71, 77, 78 | 916, 912, 915 | 5501, 5489, 5497 | 363, 179, 148 | 6, 5, 5 | 573 KB, 47, 47, 45 |

### 1.5 Values that were the same in every run

Accessibility, best practices and search did not change from run to run, and not between phone and computer. The four public pages had the same points on the live site and in the copy.

| Page | Accessibility | Best practices | Search (SEO) | Jumping (CLS), phone / computer | Work of the phone processor, s | Largest content on the phone |
|---|---|---|---|---|---|---|
| `/` | 90 | 96 | 100 | 0 / 0 | 0.7 | Main heading in Greek |
| `/pricing` | 91 | 96 | 100 | 0 / 0 | 0.6 | English paragraph "Flat subscription, no commission games..." (computer: Greek heading) |
| `/auth/login` | 93 | 96 | 100 | 0 / 0 | 0.6 | Line under the name: "Empty-leg marketplace for Cyprus taxi drivers" |
| `/auth/register` | 89 | 96 | 100 | 0 / 0 | 0.7 | Heading "Basic Information" |
| `/app/feed` | 93 | 96 | 54 | 0 / 0 | 1.1 | "Be the first to share something with the community!" (the copy had no posts) |
| `/app/rides` | 80 | 77 | 63 | 0.008 / 0.002 | 1.0 | "No legs available matching your filters", before the app has asked for jobs |
| `/app/post` | 82 | 96 | 63 | 0 / 0 | 0.8 | Grey example text "What's on your mind?" |
| `/app/notifications` | 93 | 96 | 54 | 0 / 0 | 1.3 | Text of the first alert |
| `/app/profile` | 89 | 96 | 58 | 0 / 0 | 1.3 | "Submit your Cyprus taxi licence to post and accept legs." |
| `/app/heatmap` | 89 | 96 | 63 | 0 / 0 | 2.6 | "No drop activity in this area in the last 30 days.", after the failed request |

### 1.6 Checks that failed, for each page

The same in all three runs on phone and computer. "Main area" is the mark that tells a screen reader where the content begins.

| Page | Accessibility | Best practices | Search (SEO) |
|---|---|---|---|
| `/` | Contrast, main area, order of headings | Faults in the browser log | None |
| `/pricing` | Contrast, main area, order of headings | Faults in the browser log | None |
| `/auth/login` | Contrast, main area | Faults in the browser log | None |
| `/auth/register` | Contrast, main area, link shown only by its colour | Faults in the browser log | None |
| `/app/feed` | Contrast, main area | Faults in the browser log | Closed to search engines (wanted), no short description |
| `/app/rides` | Contrast, main area, text field without a name, choice list without a name | Faults in the browser log, outdated function (message of the test server) | Closed to search engines (wanted) |
| `/app/post` | Contrast, main area, button without a name, link without a name | Faults in the browser log | Closed to search engines (wanted) |
| `/app/notifications` | Contrast, main area | Faults in the browser log | Closed to search engines (wanted), no short description |
| `/app/profile` | Contrast, main area, link without a name | Faults in the browser log | Closed to search engines (wanted), no short description |
| `/app/heatmap` | Contrast, main area, link without a name | Faults in the browser log | Closed to search engines (wanted) |

A hint without points: the style sheet delays the first text by about 0.1 seconds, on the map page by 0.25.

## 2. Reaction to taps (not an INP value)

Two series of five taps or letters each, processor four times slower. Time in ms from the tap to the next picture on the screen. INP itself needs real visits.

| What was done | First series | Second series | Middle of ten | Slowest |
|---|---|---|---:|---:|
| Open "Legs" in the bottom bar | 56, 56, 48, 56, 40 | 80, 96, 136, 72, 80 | 64 | 136 |
| Open "Chat" in the bottom bar | 56, 48, 40, 56, 56 | 80, 56, 72, 112, 64 | 56 | 112 |
| Job list: type a letter in "From" | 48, 40, 40, 48, 40 | 48, 40, 64, 56, 72 | 48 | 72 |
| Posting: switch to the listing form | 144, 120, 112, 96, 80 | 168, 216, 120, 112, 136 | 120 | 216 |
| Posting: type a letter in "Origin" | 104, 112, 208, 280, 176 | 96, 176, 96, 120, 144 | 132 | 280 |
| Login: type a letter | 72, 24, 64, 144, 40 | 40, 32, 24, 40, 48 | 40 | 144 |
| Alert settings: move a switch | 48, 32, 64, 88, 144 | 40, 40, 40, 40, 40 | 40 | 144 |
| Alerts: open one | 40, 32, 48, 40, 48 | 40, 40, 40, 48, 40 | 40 | 48 |

## 3. Slow lines

Repaired copy, processor four times slower, middle of three runs. Fast 4G: 9 Mbps, 165 ms delay. Slow 4G: 1.6 Mbps, 562 ms. 3G: 0.5 Mbps, 2,000 ms. "Reacts": the first tap has an effect. KB and requests: what had arrived when the page was ready. Background loading comes afterwards.

### 3.1 First visit, nothing stored in the phone

| Page | Line | First text | Wanted content | Reacts to taps | KB | Requests |
|---|---|---:|---:|---:|---:|---:|
| `/` | Fast 4G | 0.6 s | 0.6 s | 0.8 s | 195 | 13 |
| `/auth/login` | Fast 4G | 0.7 s | 0.7 s | 1.1 s | 250 | 14 |
| `/app/feed` | Fast 4G | 0.7 s | 0.7 s | 1.4 s | 267 | 17 |
| `/app/rides` | Fast 4G | 0.6 s | 1.9 s | 0.9 s | 283 | 27 |
| `/app/notifications` | Fast 4G | 0.6 s | 0.7 s | 1.1 s | 267 | 18 |
| `/app/profile` | Fast 4G | 0.6 s | 0.7 s | 1.0 s | 209 | 16 |
| `/` | Slow 4G | 1.5 s | 1.5 s | 2.5 s | 188 | 11 |
| `/auth/login` | Slow 4G | 1.5 s | 1.5 s | 3.0 s | 250 | 14 |
| `/app/feed` | Slow 4G | 1.5 s | 1.5 s | 3.1 s | 267 | 17 |
| `/app/rides` | Slow 4G | 1.5 s | 4.5 s | 2.7 s | 283 | 27 |
| `/app/notifications` | Slow 4G | 1.5 s | 1.5 s | 3.0 s | 258 | 15 |
| `/app/profile` | Slow 4G | 1.5 s | 1.5 s | 2.8 s | 201 | 13 |
| `/` | 3G | 4.9 s | 4.9 s | 8.5 s | 188 | 11 |
| `/auth/login` | 3G | 5.0 s | 5.0 s | 10.6 s | 250 | 14 |
| `/app/feed` | 3G | 4.9 s | 5.3 s | 10.6 s | 267 | 17 |
| `/app/rides` | 3G | 5.0 s | 14.2 s | 9.6 s | 283 | 27 |
| `/app/notifications` | 3G | 5.0 s | 5.3 s | 10.5 s | 258 | 15 |
| `/app/profile` | 3G | 4.9 s | 5.2 s | 9.7 s | 201 | 13 |

### 3.2 Second visit, code files already stored

| Page | Line | First text | Wanted content | Reacts to taps | KB | Requests |
|---|---|---:|---:|---:|---:|---:|
| `/app/feed` | Slow 4G | 0.7 s | 1.0 s | 0.9 s | 10 | 1 |
| `/app/rides` | Slow 4G | 0.7 s | 2.2 s | 1.0 s | 13 | 7 |
| `/app/profile` | Slow 4G | 0.7 s | 1.0 s | 0.9 s | 14 | 1 |
| `/app/feed` | 3G | 2.2 s | 2.5 s | 2.6 s | 10 | 1 |
| `/app/rides` | 3G | 2.2 s | 5.1 s | 2.4 s | 13 | 7 |
| `/app/profile` | 3G | 2.1 s | 2.5 s | 2.3 s | 14 | 1 |

### 3.3 Moving inside the app

From the tap in the bottom bar, starting on the feed: page changes / content visible, in seconds. Last column: publishing a listing, from the tap to the answer.

| Line | Job list | Chat | Own profile | Posting | Publish a listing |
|---|---|---|---|---|---:|
| No limit | 0.1 / 1.0 | 0.5 / 1.0 | 0.5 / 0.8 | 0.4 / 0.5 | 0.3 s |
| Fast 4G | 0.4 / 1.4 | 0.2 / 0.5 | 0.2 / 0.5 | 0.2 / 0.3 | 0.3 s |
| Slow 4G | 0.2 / 1.5 | 0.2 / 1.0 | 0.2 / 1.0 | 0.1 / 0.2 | 0.7 s |
| 3G | 0.2 / 3.1 | 0.2 / 2.6 | 0.2 / 2.5 | 0.2 / 0.3 | 2.2 s |

### 3.4 One lost code file

Every code file of three public pages was lost once, 27 cases. "Late": the file failed after 0.7 seconds. "Refused": it failed at once.

| Page | Files | Late: page replaced by an error text | Late: looks right, no button reacts | Refused: page replaced | Refused: looks right, no button reacts |
|---|---:|---:|---:|---:|---:|
| `/` | 7 | 2 | 4 | 0 | 4 |
| `/auth/login` | 10 | 4 | 4 | 0 | 4 |
| `/concierge` | 10 | 5 | 4 | 0 | 4 |
| **Together** | **27** | **11** | **12** | **0** | **12** |

After "Try Again" 0 of the 11 replaced pages worked, after a full reload 11 of 11. On a page that looks right but is dead, plain links still work. On the sign-in page a tap on "Sign In" then only empties the form.

## 4. Distance between server and database

A relay between the app and the database added 0, 40, 80 or 160 ms to every question and counted the questions. Middle of five calls, time until the page was complete, in ms. The question "who is signed in" to the login service is included. "In a row": how many questions had to wait for the one before.

**One real trip between US East and Ireland (Reported).** Two measurements by others: [70.3 ms](https://www.economize.cloud/resources/aws/latency/us-east-1-vs-eu-west-1/) and [66.6 ms](https://gist.github.com/caius/21eca095ba281393f0616e2325410278). The second is the average of ten calls, its page names no date and was last changed in February 2022. The value of the live app was not measured (**Needs access**).

### 4.1 Pages made by the server, as shipped

The conversation and the message list were measured in the repaired copy. With the database of today they stop after two questions with an error (BE-03). The page of a job was measured while its second question was still refused (BE-02). With the repaired page the values were 46, 121, 207 and 353 ms, also with two questions.

| Page | In a row | +0 | +40 | +80 | +160 | Where in the code, from `src/app/` |
|---|---:|---:|---:|---:|---:|---|
| `/app/feed` | 4 | 71 | 213 | 368 | 684 | `app/feed/page.tsx:12, 15, 29, 40` |
| `/app/ride/[id]` | 2 | 27 | 108 | 191 | 347 | `app/ride/[id]/page.tsx:82, 85` |
| `/app/messages/[id]` | 8 | 65 | 391 | 710 | 1,353 | `app/messages/[id]/page.tsx:13, 17, 27, 36, 58, 67, 78, 85` |
| `/app/airport` | 4 | 36 | 198 | 360 | 680 | `app/airport/page.tsx:12, 16, 27, 39` |
| `/app/corporate` | 2 | 21 | 107 | 186 | 348 | `app/corporate/page.tsx:10, 14`, with a company also `50` |
| `/app/driver/[id]` | 5 | 43 | 245 | 448 | 848 | `app/driver/[id]/page.tsx:17, 20, 29, 38, 48`, with posts also `60` |
| `/app/drivers` | 3 | 27 | 149 | 268 | 510 | `app/drivers/page.tsx:21, 39, 54` |
| `/app/earnings` | 4 | 51 | 208 | 364 | 685 | `app/earnings/page.tsx:14, 17, 27, 35` |
| `/app/fleet` | 2 | 23 | 105 | 185 | 347 | `app/fleet/page.tsx:10, 13` |
| `/app/notifications` | 2 | 27 | 108 | 189 | 348 | `app/notifications/page.tsx:36, 39` |
| `/app/profile` | 3 | 39 | 157 | 279 | 515 | `app/profile/page.tsx:14, 18, 24` |
| `/app/settings` | 2 | 27 | 110 | 189 | 350 | `app/settings/page.tsx:74, 78` |
| `/admin` | 11 | 86 | 533 | 973 | 1,857 | `admin/page.tsx:11, 14, 15, 16, 17, 21, 27, 33, 53, 60` and the login check |
| `/admin/analytics` | 3 | 38 | 160 | 281 | 526 | `admin/analytics/page.tsx:9, 10` and the login check |
| `/admin/rides`, `/admin/reports`, `/admin/subscriptions`, `/admin/tenants`, `/admin/users`, `/admin/verifications` | 2 | 31 to 38 | 111 to 117 | 191 to 196 | 351 to 358 | The login check and one question. The hotel list asks two more questions when hotels exist |
| `/admin/tenants/[id]` | 5 | | | | | Counted by reading, because the page could not be opened: the login check and `admin/tenants/[id]/page.tsx:29, 39, 48, 64` |

### 4.2 Message list: more conversations, more questions

Three questions first, then four for each conversation about a job (`app/messages/page.tsx:20, 25, 37`, then `46, 54, 64, 74` in a loop). "Trial": all questions that do not depend on each other at the same time. Middle of three calls.

| Conversations | Questions in a row, as shipped / trial | +0 ms, as shipped / trial | +80 ms, as shipped / trial |
|---:|---:|---:|---:|
| 2 | 11 / 4 | 119 / 68 ms | 975 / 373 ms |
| 6 | 27 / 4 | 184 / 81 ms | 2,362 / 388 ms |
| 11 | 47 / 4 | 301 / 136 ms | 4,132 / 409 ms |
| 21 | 87 / 4 | 578 / 205 ms | 7,589 / 473 ms |

### 4.3 The other pages that the trial changed

| Page | Steps, as shipped / trial | +0 ms | +40 ms | +80 ms | +160 ms |
|---|---:|---:|---:|---:|---:|
| `/app/feed` | 4 / 3 | 71 / 58 | 213 / 159 | 368 / 276 | 684 / 523 |
| `/app/messages/[id]` | 8 / 2 | 65 / 38 | 391 / 115 | 710 / 208 | 1,353 / 353 |
| `/app/driver/[id]` | 5 / 2 | 43 / 28 | 245 / 113 | 448 / 194 | 848 / 352 |
| `/app/profile` | 3 / 2 | 39 / 34 | 157 / 112 | 279 / 189 | 515 / 356 |
| `/admin` | 11 / 2 | 86 / 52 | 533 / 138 | 973 / 215 | 1,857 / 376 |

### 4.4 Pages that load in the phone

They arrive as an empty frame, then the phone asks. The questions go directly to the data service in Ireland, or through an interface of the app that asks the database.

| Page | Requests from the phone | Database questions behind them | Of these in a row |
|---|---:|---:|---:|
| `/app/rides` | 1 | 1 | 1, after a wait of 0.5 s |
| `/app/flights` | 1 | 1 | 1 |
| `/app/handoff/[legId]` | 2 | 3 | 2 |
| `/app/notifications/preferences`, `/app/upgrade` | 2 | 2 | 2 |
| `/app/profile/trusted-drivers`, `/app/profile/verification` | 1 | 2 | 2 |
| `/app/earnings/tax` | 1 | 4 | 3 |
| `/app/heatmap` | 2 | 4 | 2 |
| `/concierge` (hotel start page) | 2 | 6 | 6 |
| `/concierge/new`, `/concierge/settings` | 1 | 3 | 3 |

## 5. Code of each page

Code of the first visit after compression, in kB, from the finished files. Every page contains the base of the framework, 102.4 kB: React 54.2, Next.js 46.0, start files 2.2. The database library adds 61.3 kB, the map program 272.3 kB.

| Page | kB | Database library | Page | kB | Database library |
|---|---:|---|---|---:|---|
| `/app/heatmap` | 380.3 | no | `/app/profile/verification` | 109.7 | no |
| `/app/rides` | 178.1 | yes | `/admin/tenants/new` | 108.9 | no |
| `/app/handoff/[legId]` | 177.1 | yes | `/concierge/new` | 108.7 | no |
| `/app/flights` | 176.1 | yes | `/admin/tenants/[id]` | 108.5 | no |
| `/app/feed` | 175.8 | yes | `/app/earnings/tax` | 108.4 | no |
| `/app/messages/[id]` | 175.2 | yes | `/app/profile/trusted-drivers` | 108.2 | no |
| `/app/airport` | 175.0 | yes | `/app/settings` | 107.0 | no |
| `/app/driver/[id]` | 174.4 | yes | `/` | 105.7 | no |
| `/admin/verifications` | 173.7 | yes | `/admin` | 105.7 | no |
| `/admin/reports` | 172.6 | yes | `/admin/rides` | 105.7 | no |
| `/auth/register` | 171.6 | yes | `/admin/tenants` | 105.7 | no |
| `/app/post` | 171.4 | yes | `/admin/users` | 105.7 | no |
| `/app/notifications/preferences` | 170.1 | yes | `/app/messages` | 105.7 | no |
| `/auth/login` | 169.4 | yes | `/app/profile` | 105.7 | no |
| `/app/drivers` | 169.1 | yes | `/app/ride/[id]` | 105.7 | no |
| `/app/notifications` | 168.9 | yes | `/pricing` | 105.7 | no |
| `/app/fleet` | 167.6 | yes | `/admin/analytics` | 104.6 | no |
| `/app/upgrade` | 167.4 | yes | `/concierge/settings` | 104.5 | no |
| `/auth/onboarding` | 165.8 | yes | `/concierge/embed/[slug]` | 104.0 | no |
| `/app/flights/suggestions` | 114.5 | no | `/admin/subscriptions` | 102.4 | no |
| `/app/earnings` | 114.4 | no | `/app/corporate` | 102.4 | no |
| `/concierge` | 114.3 | no |  | | |

**The parts behind these numbers**

| Part | kB | On how many of the 43 pages |
|---|---:|---:|
| React (`4bd1b696`) | 54.2 | 43 |
| Next.js (`1255`) | 46.0 | 43 |
| Start files | 2.2 | 43 |
| Database library, two files (`8297` with 49.5 and `44530001` with 11.8) | 61.3 | 18 |
| Links (`2619`) | 3.4 | 38 |
| Dates and icons (`5468`) | 3.2 | 12 |
| Map program MapLibre (`05f6971a`) | 272.3 | 1 |
| Own code of a page | 0.2 to 4.7 | each |
| Style sheet of all pages / of the map page | 7.4 / 10.1 | 43 / 1 |
| File for old browsers, loaded only by them | 39.5 | 43 |

All code files of the app together: 97 files, 562 kB. The hidden download of the feed and the profile has 287 kB, as it goes over the line. Map program 273.7, its style sheet 10.5, the map page 2.9.

Code that Lighthouse finds unused at the start of the page, in KB: `/` 45, `/pricing` 45, `/auth/login` 40, `/auth/register` 40, `/app/feed` 260, `/app/rides` 34, `/app/post` 39, `/app/notifications` 39, `/app/profile` 269, `/app/heatmap` 221.

## 6. The job list

### 6.1 The first second

Repaired copy, one open job, no limit of the line, normal processor. Three runs each, ms after opening. "Wrong sentence" is "No legs available matching your filters".

| Case | Wrong sentence | First request | "Loading" | Job visible |
|---|---|---|---|---|
| Answer at once | 54, 56, 50 | 620, 623, 622 | 620, 623, 622 | 641, 644, 643 |
| Answer 0.1 s later | 50, 54, 76 | 621, 623, 648 | 613, 617, 647 | 748, 741, 767 |
| Answer 0.3 s later | 79, 54, 89 | 645, 631, 658 | 640, 627, 655 | 964, 946, 976 |
| The data service answers with a fault | 47, 43, 36 | 615, 615, 609 | 614, -, 609 | never, the wrong sentence comes back and stays |

### 6.2 With many open jobs

First visit, processor four times slower, middle of three runs. The invented jobs use five routes and one job giver, so they compress very well. Real jobs will compress less. "Compressed" was calculated with gzip, the copy itself sent the answer uncompressed.

| Version | Open jobs | Line | Answer, KB / compressed | First job visible, s | Elements on the page | Phone blocked, ms |
|---|---:|---|---:|---:|---:|---:|
| As shipped | 3 | No limit | 3 / 1 | 1.2 | 240 | 235 |
| As shipped | 3 | Slow 4G | 3 / 1 | 4.5 | 237 | 270 |
| As shipped | 50 | No limit | 55 / 3 | 1.2 | 2,231 | 464 |
| As shipped | 50 | Slow 4G | 55 / 3 | 4.8 | 2,226 | 345 |
| As shipped | 250 | No limit | 276 / 10 | 1.3 | 10,694 | 892 |
| As shipped | 250 | Slow 4G | 276 / 10 | 6.2 | 10,693 | 982 |
| As shipped | 1,000 | No limit | 1,104 / 38 | 1.9 | 42,447 | 2,731 |
| As shipped | 1,000 | Slow 4G | 1,104 / 38 | 11.2 | 42,443 | 2,580 |
| Trial, first 30 from the server | 250 | No limit | part of the page | 0.2 | 1,389 | 278 |
| Trial, first 30 from the server | 250 | Slow 4G | part of the page | 1.5 | 1,386 | 327 |
| Trial, first 30 from the server | 1,000 | No limit | part of the page | 0.4 | 1,387 | 363 |
| Trial, first 30 from the server | 1,000 | Slow 4G | part of the page | 1.5 | 1,386 | 337 |

## 7. The trial: four small changes

A private copy, not part of the product. (1) The first 30 jobs come with the page, without the wait at the start. (2) No background loading behind the two links to the map. (3) Questions side by side on six pages. (4) The message list asks for all conversations at the same time.

First visit, processor four times slower, middle of three runs. Each cell: as shipped / trial.

| Page | Line | First text, s | Wanted content, s | Reacts to taps, s | Line free after, s | KB and requests in total |
|---|---|---|---|---|---|---|
| `/app/rides` | Fast 4G | 0.6 / 0.6 | 1.9 / 0.7 | 0.8 / 1.3 | 2.1 / 1.5 | 285 / 285 KB, 30 / 28 |
| `/app/rides` | Slow 4G | 1.5 / 1.5 | 4.6 / 1.6 | 2.7 / 3.4 | 5.2 / 4.1 | 285 / 285 KB, 30 / 28 |
| `/app/rides` | 3G | 5.0 / 5.0 | 14.2 / 5.3 | 9.6 / 11.5 | 16.3 / 14.2 | 285 / 285 KB, 30 / 28 |
| `/app/feed` | Fast 4G | 0.6 / 0.6 | 0.6 / 0.6 | 1.1 / 1.1 | 1.9 / 1.5 | 583 / 294 KB, 33 / 28 |
| `/app/feed` | Slow 4G | 1.5 / 1.5 | 1.6 / 1.6 | 3.1 / 3.1 | 6.5 / 4.5 | 583 / 294 KB, 33 / 28 |
| `/app/feed` | 3G | 4.9 / 5.0 | 5.3 / 5.3 | 10.7 / 10.7 | 22.7 / 15.1 | 583 / 294 KB, 33 / 28 |
| `/app/profile` | Fast 4G | 0.6 / 0.6 | 0.6 / 0.7 | 1.0 / 1.0 | 2.1 / 1.7 | 590 / 294 KB, 35 / 28 |
| `/app/profile` | Slow 4G | 1.5 / 1.5 | 1.6 / 1.6 | 2.8 / 2.8 | 6.9 / 5.1 | 590 / 294 KB, 35 / 28 |
| `/app/profile` | 3G | 5.0 / 4.9 | 5.3 / 5.2 | 9.7 / 9.7 | 21.9 / 18.0 | 590 / 294 KB, 35 / 28 |

Two series were made: this one and the one of chapter 3. They differ by 0.1 s at most in the wanted content.

## 8. Answer times

Local copy, no distance, little data, one call after the other: 40 calls for each address, 25 for whole pages, 12 for the login. In production every question in a row costs about 70 ms more (11, chapter 7).

| Call | Middle, ms | 95 percent are quicker than, ms |
|---|---:|---:|
| Login service: who is signed in | 3.1 | 5.0 |
| Database: own profile | 3.1 | 3.7 |
| Database: open jobs with the name of the giver (fails in production, BE-02) | 4.2 | 6.0 |
| Database: open jobs without the name | 3.3 | 4.2 |
| Database: 15 posts of the feed | 3.8 | 4.9 |
| Database: 50 own alerts | 3.3 | 4.2 |
| Login service: sign in with password (slow on purpose, this protects passwords) | 74.1 | 80.1 |
| Interface `/api/trusted-drivers` | 16.1 | 18.4 |
| Interface `/api/driver-verification` | 15.6 | 21.4 |
| Interface `/api/flight-matches` | 18.9 | 24.8 |
| Interface `/api/heatmap/...`, always fails (BE-26) | 16.0 | 31.7 |
| Interface `/api/concierge/tenants`, correctly refused | 18.4 | 22.8 |
| Interface `/api/tax/export`, as a file | 21.1 | 24.5 |
| Page `/` | 3.3 | 4.4 |
| Page `/auth/login`, a signed-in person is sent on | 3.6 | 9.7 |
| Page `/app/feed` | 35.6 | 39.3 |
| Page `/app/rides`, the empty frame | 6.0 | 6.9 |
| Page `/app/post`, the empty frame | 5.3 | 6.8 |
| Page `/app/notifications` | 26.5 | 30.9 |
| Page `/app/profile` | 31.9 | 36.7 |
| Page `/app/messages`, one conversation | 52.9 | 58.2 |
| Page `/app/earnings` | 44.1 | 49.1 |
| Page `/app/airport` | 34.4 | 37.4 |

## 9. Map and fonts

**Map.** As shipped the area of the map has the height 0, so it never appears (BE-26). For the measurement the height was corrected in the test browser. The map pictures came from the test computer, and 30 invented points replaced the data. Processor four times slower, no graphics chip, so a real phone may be quicker.

| | No limit of the line | Slow 4G |
|---|---:|---:|
| First text | 0.1 s | 1.5 s |
| Map visible | 1.4 s | 5.6 s |
| Phone blocked | 1,251 ms | 1,427 ms |

Requests to the own server: 2 at the start, 18 for five short drags, 12 for three steps of zoom. Map pictures loaded in the same three cases: 2, 9 and 12.

**Fonts.** One typeface (Inter) from the own server.

| Language on the screen | Font files loaded early | Further file, bytes | Letters drawn with the right typeface |
|---|---:|---|---:|
| English | 2 | none | 21 |
| Greek | 2 | none | 38 |
| Russian | 2 | 18,540 | 36 |
| Turkish | 2 | 84,800 | 27 |

## 10. Storing (caching), as shipped

| What | Rule today | Judgement |
|---|---|---|
| Code files and fonts (`/_next/static/`) | One year, never changed under the same name | Right |
| The four public pages (`/`, `/pricing`, `/auth/login`, `/auth/register`) | Finished pages, stored in the network of the hosting company | Right |
| Pages behind the login | Never stored, made anew for every view (`force-dynamic` in 22 pages) | Right for private data |
| Answers of the own interfaces | Never stored (`force-dynamic` in 19 files) | Right for private data |
| Data in the phone | Nowhere. Going back to the job list loads everything again | Missing. Keep the last list in memory for a minute and show it while the new one loads |
| Without a signal | Nothing | Missing, step 2 of FE-05 |
| `manifest.json`, `robots.txt`, `sitemap.xml` | Asked again every time | Fine |

## 11. More drivers: where the amounts come from

This belongs to the table in [11, chapter 12](../11-PERFORMANCE.md). Every amount is a **Calculation** for one month, without people and without VAT (except SMS and the Cyprus web address).

| Active drivers | Euros a month | Source |
|---|---|---|
| 100, 500, 1,000 and 5,000 | 78.13, 134.54, 238.35 and 1,409.74 | [Running costs, chapter 4](12-COST-DETAILS.md), expected use |
| 1,000 at high use | 693.18 | [12, chapter 14.2](../12-INFRASTRUCTURE.md) |
| 2,000 | 238 to 715 | No own value. The two ends are the values for 1,000 and 2,500 drivers, same table |
| 10,000 | About 1,800 to 4,200 | No own value. The two ends are 1,796 for 6,250 drivers and 4,231 for 12,500, from [18, chapter 2.1](../18-FINANCIAL-PROJECTIONS.md) |

**Extra costs of the job list of today.** The paid database plan contains 250 GB a month. More costs [0.09 US dollars per GB](https://supabase.com/docs/guides/platform/billing-on-supabase). 1 US dollar counts as 0.9365 euros.

| Active drivers | Data a month, GB, not compressed | Above 250 GB | Euros a month |
|---:|---:|---:|---:|
| 1,000 | 308 | 58 | 5 |
| 2,000 | 2,460 | 2,210 | 186 |
| 5,000 | 15,400 | 15,150 | 1,277 |

Compressed it is far less. With a spending limit the service stops instead of costing more ([12, chapter 14.5](../12-INFRASTRUCTURE.md)).
