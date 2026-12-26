# Every point of your brief on journeys, design and language

*Belongs to [05-UI-UX-AUDIT.md](../05-UI-UX-AUDIT.md), chapters 3, 4, 5, 9 and 10. One line for each point of sections 5, 9 and 25 of your brief: what stands there today, and what should change.*

*State: commit 4684151, 24 December 2026. "Today" is **Verified** in a local copy with invented data, unless marked. "Change" is a **Recommendation**. A number such as 7.1 is a chapter of document 05. "Repaired copy" means: a copy only for this audit, in which the blocking faults were closed, to see the screens behind them.*

| Chapter | Content | Section of the brief |
|---|---|---|
| 1 | Driver registration | 5 |
| 2 | Posting an empty way, with the calculation of 10 to 15 seconds | 5 |
| 3 | Giving a job, and who sees what about the passenger | 5 |
| 4 | Finding and taking work, until the history | 5 |
| 5 | Design from logo to trust, the seven conditions, your twelve recommendations, all colours with their contrast | 9 |
| 6 | Languages | 25 |

## 1. Driver registration

| Step of the brief | Today | Change |
|---|---|---|
| First visit | Greek headlines at the top and at the end, English text between them, six cards. "Get Started" and "Create Free Account" both open "Welcome Back", a page for people who have an account | Landing page (7.7). One button leads to the phone number |
| Understanding the product | "Empty leg", "claim" and "handoff" are never explained. No example, no steps, no price beside the button | One example with real places, three steps, everyday words |
| Account creation | Two ways: a short one from the landing page, a full one that no page links to (UX-17). E-mail and password, or Google (not tested) | One way: mobile number and a code |
| Phone verification | Does not exist. The full form refuses the number written as in its own example (UX-18), the short one accepts any text (UX-19) | Code by SMS. It replaces the password |
| E-mail verification | "Check your email for a confirmation link." A failed link gives no message (UX-20). Whether the mail reaches drivers is doubtful (OPS-11) | Optional, for receipts and as a second way in |
| Driver licence | The number is typed. The full form takes two photos, the other page asks for photos by e-mail (LEG-08). No end date | Two photos inside the app. The office reads number and end date from the photo |
| Taxi operating permit | Never asked (LEG-05) | Photo of the road use licence of the taxi. List of papers: [09, chapter 3.2](../09-SECURITY-PRIVACY.md) |
| Vehicle registration | Plate, make, model and colour are asked twice. The plate field refuses spellings that drivers use (UX-23). No paper of the car | The driver types only the plate, and chooses seats, suitcases and wheelchair place |
| Insurance | Never asked (LEG-05) | Photo and end date. Reminders 30, 14 and 3 days before the end |
| Profile completion | Asks for a "bio", but not for a photo. Name, phone and photo cannot be changed later (UX-25) | Photo of the driver, name as on the licence, no bio |
| Approval | One page promises "within 24 hours", another "within 1 to 2 business days". No message comes. A refused driver cannot send again (UX-21) | One page with the state of each paper (7.2), one promise that is kept, a message with the decision, one tap for a new photo |
| First successful transaction | Impossible (BE-01, BE-02). After the approval nothing leads to a first step | "Which two routes do you drive most?" 2 taps. They become the first saved routes and alerts |

**Where drivers are lost today:** at "Welcome Back". On the last step of the full form, where "Application Submitted" turns into a database error after about one second (UX-16). At the approval, because the office sees nobody (BE-08). At the first job.

**The new way, step by step.** It is built in months 7 to 12 (05, chapters 3.2 and 11). Taps and characters were counted in the design, not with people. The times are an **Assumption**.

*Stage 1, look around: 3 screens, about 7 taps, 22 to 28 typed characters, 1 to 1.5 minutes.*

1. Language and mobile number. "+357" stands there already.
2. The code from the SMS. The phone usually offers it above the keys.
3. Name, yes to the terms and the privacy notice, "Start".

*Stage 2, work: 4 screens, about 19 taps, one typed field with about 6 characters, 3 to 4 minutes with the papers in the car.*

4. Licence, front and back. The camera opens at once, a frame shows where to hold the card.
5. Car: type the plate, choose seats, suitcases and wheelchair place. If somebody else holds the taxi licence, type this name too and tick "I am allowed to use this car and this licence".
6. Road use licence and insurance, one photo each.
7. Check and send. The page with the state of the papers opens.

**No longer asked:** password, bio, licence number, district, taxi kind, make, model, year, colour, language. E-mail only if the driver wants it. The office reads licence, base area and car from the papers.

**What is possible in which state.** The rule belongs on the server ([09, chapter 3.3](../09-SECURITY-PRIVACY.md)), the screen only explains it.

| State | Sees jobs and free taxis | Saves routes | Publishes, takes | Sees name, phone and flight number |
|---|---|---|---|---|
| Visitor | An invented example | No | No | No |
| Phone checked | No, at most route and day | Yes | No. The button says "Send your papers" | No |
| Papers in check | Same | Yes | No | No |
| Approved | Yes | Yes | Yes | Only for own agreed jobs |
| A paper has ended | Own jobs only | Yes | No. The page says which paper is missing | Only for own agreed jobs |
| Refused | No | Yes | No. The reason and one button that solves it | No |
| Suspended | Own jobs only | No | No. Can cancel own jobs, report a problem, object | Only for own agreed jobs |

## 2. Posting an empty way

| Point of the brief | Today | Change |
|---|---|---|
| Departure location, destination | Free text. "Λάρνακα", "LCA" and "Larnaka" are three places for the app (BE-16) | Saved routes first, then a list of about 60 known places in both alphabets |
| Date | One field for day and hour. It opens the wheel of the phone | "Other time" shows Today, Tomorrow, then the hour |
| Departure time | Same field, read in the time zone of the phone (DB-14) | Now, +30 min, +1 hour, other time. Always Cyprus time, written in words before publishing |
| Time flexibility | "Flexible time (date only)" still demands an hour and stores it (UX-06) | "I can wait": 30 minutes, 1 hour, 2 hours. The end is calculated and shown |
| Vehicle category | Missing. "Leg Type" (Standard, Airport Inbound, Repositioning Only) describes the trip, not the car | From the registered car: normal, 6 seats, 8 seats, wheelchair place |
| Passenger capacity | List from 1 to 8, starts with 1. A driver who does not notice this offers a car with 4 seats as 1 seat (UX-06) | From the car, one line, can be lowered |
| Luggage capacity | None, Small, Medium, Large. Nobody knows how many suitcases "Medium" is | Number of large suitcases, from the car |
| Availability | Only a trip with a fixed hour. "I am free now" does not exist | "Now" is the first time button |
| Optional commercial price | Required. The limits appear only after a refusal (LEG-02) | None. Without a passenger there is nothing to agree yet. The screen says: "No price here. The money is written in the job that a colleague offers you." |
| Publish | Stored in about 0.3 seconds. No confirmation, the driver lands on the empty wall | "Published", with Change, Take it down, Send to the WhatsApp group (7.1) |
| Modify | "Edit" does nothing (UX-12), and the page does not open (BE-02) | New time with 2 taps in "My trips" |
| Cancel | The page with the button does not open. In the repaired copy one tap cancels, without a question and without an answer | "Take it down", one tap, answer "Taken down". No reason, because nobody depends on it yet. An agreed job is different (chapter 4) |
| Expire automatically | Never (BE-09) | Closes at the end of the waiting time. The screen says it: "It closes by itself at 15:00." |

**Where drivers are lost today:** behind the wrong tab, at the hidden price message, and after publishing, because the entry is gone from view.

**The calculation of 10 to 15 seconds.** Taps and characters are counted (**Verified**). Seconds are a **Calculation** from the assumptions in the second column, for a practised driver who makes no mistake.

| Part | Assumption | Today | Last way home again | Other saved route, other time |
|---|---|---|---|---|
| Taps | 1 to 1.5 s each | 11 taps: 11 to 17 s | 2 taps: 2 to 3 s | 4 taps: 4 to 6 s |
| Typing | 1.5 to 2.5 characters a second | 23 characters: 9 to 15 s | 0 | 0 |
| Drop-down lists | 1.5 to 2.5 s more each | 2 lists: 3 to 5 s | 0 | 0 |
| Date wheel | 5 to 10 s more | 5 to 10 s | 0 | 0 |
| Scrolling | 1 to 2 s | 1 to 2 s | 0 | 0 |
| Reading, thinking | | 3 to 8 s | 1 to 2 s | 2 to 4 s |
| Waiting for the server | | 1 to 2 s | 1 to 2 s | 1 to 2 s |
| **Total, from the open app** | | **33 to 59 s** | **4 to 7 s** | **7 to 12 s** |

- The typing speed is on the careful side. A large study measured about 3 characters a second on phones, mostly with young people ([Palin et al., 2019](https://userinterfaces.aalto.fi/typing37k), **Reported**).
- A second posting of the same route costs the same today, because the form starts empty.
- The target needs four things: saved routes, time buttons instead of the wheel, seats and suitcases from the registered car, and a line that works.
- A new route from the list of places takes 20 to 35 seconds (**Assumption**). Opening the app comes on top.

**New way:** Home, "I'm going back empty" (1), look at the line that is filled in, "Publish" (2).

## 3. Giving a job

Of the 13 facts, 4 have a clear field today, 4 are unclear, 5 are missing (UX-08).

| Fact of the brief | Today | Change |
|---|---|---|
| Pick-up location | **Clear.** Own field, free text | A known place for everybody. The exact address in a second field, only for the driver of the job |
| Drop-off location | **Clear.** Same | Same |
| Pick-up time | **Clear.** Date wheel | Buttons. For arrivals: landing time plus the usual wait, can be changed |
| Passenger count | **Clear,** but the field comes only after the tick, and the form complains only after sending | Minus and plus |
| Luggage | **Unclear.** "Luggage Capacity" asks what the car can carry | Number of large suitcases. Golf bags, bicycle, pram under "other" |
| Child seat | **Unclear.** Free text that the driver of the job never sees (BE-02) | Baby seat, child seat, booster, each with a number, on the card before taking |
| Special assistance | **Unclear.** Same | Folding wheelchair, wheelchair place, help with walking, bulky luggage. No illness, no diagnosis ([10, chapter 9](../10-COMPLIANCE.md)) |
| Agreed driver payment | **Unclear.** "Asking Price", and one sentence for all cases: "The asking price goes to the seller" | Two amounts and one sentence: what the passenger pays, what goes between the two drivers, what the driver keeps |
| Flight number | **Missing** | One field, the only one that must be typed. The landing time is entered by hand until a flight service is connected |
| Vehicle requirements | **Missing** | Follow from people and suitcases: five people need a car with six seats. Only the wheelchair place is an own choice |
| Payment responsibility | **Missing.** The card says "Fare included" | A required choice of three (7.3). "I pay the driver" only with a signed agreement and a day of payment |
| Booking reference | **Missing** | Optional, only for the two drivers |
| Cancellation conditions | **Missing** | One rule for all jobs, shown with the hour before taking (7.2) |

New is also "I need an answer by": if nobody has taken the job at that hour, the job giver gets a message (BIZ-02).

**Who sees what about the passenger.** Such data belongs only to the two drivers of the job, only after the agreement, and only for a short time ([10, chapter 9](../10-COMPLIANCE.md)). "Hidden" means hidden for the driver of the job. The job giver sees the own entry until it is deleted after 30 days.

| Information | All approved drivers | The two drivers, after the agreement | Later |
|---|---|---|---|
| Route by place names, day, hour, people, suitcases, needs, amounts, who pays, "lands 14:05" | Yes | Yes | Stays in the history |
| Flight number, exact address, hotel, room | No | Yes | Hidden 24 hours after the trip |
| Name, text for the sign, phone (as the button "Call") | No | Yes | Hidden 24 hours after the trip |
| Note "for the driver who takes it" | No | Yes | Hidden 24 hours after the trip |
| Booking reference | No | Yes | Stays with the job giver |
| Phone number of the other driver | No | Yes | Hidden 14 days after the trip |

The field for notes needs two parts: "For everyone, no names or numbers" and "For the driver who takes it".

**New way:** 2 screens, 13 to 17 taps, one typed field with 5 to 7 characters, counted for a job with flight and child seat. Name and phone of the passenger (about 25 characters) can follow until the trip starts. Today: 3 screens, 16 taps, 7 fields, 133 characters.

## 4. Finding and taking work, until the history

| Step of the brief | Today | Change |
|---|---|---|
| Searching | Two free text boxes. Greek letters, "LCA" and "Larnaka" find nothing (BE-16) | Choose a place, both alphabets, nicknames |
| Filtering | Day, kind and order without names, always open (UX-11). The day filter is wrong around midnight (DB-14) | Today, Tomorrow, From, To. The rest behind one button |
| Matching | No screen says why a job fits. "Flight suggestions" promises it and gets no data (BE-24) | Fitting jobs first, each with one true reason. Only trips this taxi may do ([10, chapter 2](../10-COMPLIANCE.md)) |
| Notifications | Only in the open app, no number on the bell. Day, hour, price and name are missing (BE-13, UX-39) | Alert on the phone for a fitting job, an answer, a change of a trip ([07, chapter 11.2](../07-BACKEND-AUDIT.md)) |
| Availability | In the code a taken job vanishes from the list without a word (read, not tested: the copy had no live updates). The open job page does not change | "Taken" appears at once, with "Tell me about the next one" |
| Acceptance | One tap on "Claim This Leg", no summary (UX-04). Nothing is stored, and the page says nothing (BE-01) | "Take it" shows all terms, "Yes, I take it" agrees. Each answer has its own sentence ([word list, chapter 3](05-WORD-LIST.md)). A free taxi cannot be taken: a colleague taps "Offer a job" |
| Confirmation | The job giver must confirm. After the tap the screen stays the same, and the old "Reject Claim" is still there (UX-03) | The job giver chooses for each job: "First approved colleague" at once, or "I choose" within 10 minutes, 3 when the trip starts within the hour. Then the job is free again |
| Communication | The chat does not open (BE-03). In the repaired copy its text box lies behind the bottom bar (UX-15). No call button | Call first, message second. Ready sentences in the language of the reader |
| Completion | No screen can start or finish a job (UX-02) | One big button for the next step: On my way, I have arrived, Passenger in the car, Finished |
| Cancellation | No button after the agreement (UX-02). Only one side is told, sometimes the wrong one (QA-18) | "I have a problem" with four reasons. The other side is told at once, the job goes back to the list if there is time |
| Disputes | The code knows the state (`leg-lifecycle.ts:166`), no screen uses it | "Not paid", "Passenger not there", "Car or driver different", "Other". Dromos keeps the facts, shows both sides and does not decide about money |
| Transaction history | "Ride Payment" with amount and date. No route, no colleague. Agreed jobs are not listed anywhere (UX-02) | "My trips", tab Past: route, day, colleague, amount, who paid, sum of the month. Export for the accountant later |

**New way:** from Home, "Take it" on a fitting job (1), "Yes, I take it" (2). From an alert 3 taps. Nothing typed. The job giver can limit "First approved colleague" to "My colleagues".

## 5. Design

### 5.1 From logo to trust

| Point of the brief | Today | Change |
|---|---|---|
| Logo | Only the word "Dromos" in bold type. Browser icon, phone icons and share picture are named in the code, but the files are missing (UX-44) | Road sign with a turning arrow (5.4) |
| Brand identity | No rules for colour, type or tone. Black and blue like any software company (Observation) | The road sign (chapter 5) |
| Colour palette | Near-black, grey, one blue. Green, yellow, red, purple and orange have no fixed meaning (UX-29, UX-31) | One meaning for each colour (5.3) |
| Typography | Inter, a good typeface for all three alphabets, but too small (UX-28) | Sofia Sans, bigger (5.5) |
| Icons | One set of line icons (Lucide), often without a word. The alert list uses emoji | Every icon that can be tapped gets a word (FE-21) |
| Spacing | Tidy and even. On many pages more than half of the phone screen is empty (Observation) | Steps of 4, 8, 12, 16 and 24 px (5.5) |
| Alignment | Good. Exceptions: figures in the profile, menu of the hotel area, hints in forms | Corrected with the shared parts (UX-46) |
| Visual hierarchy | Day and hour of a job are a small grey line. The price is the biggest element, but who pays whom is missing | Reason, route, hour, money, needs, in this order |
| Navigation | Five entries, the first is a social wall (UX-05). Agreed jobs have no entry (UX-02) | Chapter 6 |
| Information architecture (what stands where) | Free taxis and jobs in one list (BE-11) | Two lists, two forms (UX-08) |
| Buttons | The main button exists in 36 versions on 58 places (UX-46). Some buttons do nothing (UX-12) | One part in four kinds: main, second, danger, text |
| Forms | Long, typed, wrong start values, messages far from the field (UX-06) | Tap instead of type, one question per step, the message at the field |
| Cards | Clean, but child seat, payer and reason are missing. The whole card is a link with a button inside, which confuses screen readers | 7.1 |
| Tables | Only in the office. On the phone the columns are cut | Cards on the phone, a table from 768 px (UX-52) |
| Modals (windows on top of a page) | None. Small forms open inside the page | One panel from below: take, cancel, problem (UX-04) |
| Maps | One demand map, it always fails (BE-26). No map for a trip | None in the pilot. "Directions" opens the map app of the phone |
| Filters | Five fields without names (UX-11) | Three buttons and "More" |
| Dashboards | Drivers have none. The office sees figures from old tables (BE-35) | 7.1 and 7.6 |
| Empty states | Friendly, but wrong: they also appear after a failure (FE-03) | 9.5 |
| Loading states | Grey shapes in the driver app, nothing in the office, "Loading..." for ever in the hotel settings | 9.5 |
| Error messages | Raw database text, English, far from the field, or missing (SEC-26) | 9.5 |
| Confirmation messages | None. A part for short messages is in the code (`Toast.tsx`), no screen uses it | 9.5 |
| Notifications | Only in the app, without day, hour and price (UX-38, UX-39) | 7.3 |
| Accessibility | Live public pages reach 89 to 93 of 100 in Lighthouse, the job list 80 in the copy (PERF-07) | Your target is more than 95 (9.4) |
| Consistency | Leg, ride, trip, booking, job: five names for one thing (UX-42). Plate, seats and district are written in different forms | One word for one thing (10.4) |
| Readability | Small, grey, English | 5.5 and chapter 10 |
| Trust and professionalism | No company, contact or legal page (LEG-06), claims without proof, dead buttons, no help (UX-26) | 7.7, help on every page |

### 5.2 The seven conditions

| Condition | Result today | Change |
|---|---|---|
| Bright daylight | Only a dark page. White text survives, muted grey does not (1.11 to 1 in open sun, **Calculation**). No test in real sun was possible | Better greys and bigger text (UX-28, UX-29), then a light theme (UX-31) |
| Night mode | Always on, calm. White on almost black (20 to 1) can shimmer for tired eyes, the white Google button is a bright spot (Observation) | The softer dark theme of 5.3 |
| Small phones, 320 and 360 px | Job list 177 and 136 px too wide, bottom bar below the visible screen (one swipe brings back four of five entries). "Send" in the chat cut, also at 390 px. At 320 px own colleagues 19 and hotel form 13 px too wide | UX-32, UX-15 |
| Large phones, 390, 412 and 430 px | Only the job list is too wide, 106, 84 and 66 px. Important icons stand at the top, out of reach of the thumb | UX-32, main button below |
| Tablet, 768 x 1024 px | Nothing is too wide. The app is a column of 512 px in the middle | Good enough for the pilot. Later a menu at the side (UX-52) |
| Computer, 1366 x 768 px | Same column. The text box of the chat lies behind the bottom bar here too. The office has a proper menu at the side | UX-15, later UX-52 |
| Slow line, 400 kbit/s, 400 ms delay, first visit | Landing text after 0.5 s, profile after 1.7 s, job list after 8 to 8.5 s. The posting page is visible after 0.5 s and ignores taps until 6.5 to 7 s: 9 and 15 taps were lost in two runs | UX-36, FE-07, [11](../11-PERFORMANCE.md) |
| No internet | "Publishing..." for ever, also when the line is back. The list says "Loading" for about seven seconds, then "No legs available". A tap on Profile ends on the failure page of the browser | FE-04, 9.5 |

**Large text.** With the text of the phone at 200%, seven pages are too wide. The job list by 492 px, the hotel form by 193, own colleagues by 169, the landing page by 79. Alert settings by 58, flights by 35, the profile by 11. "Sign In" is cut (UX-33).

### 5.3 Your twelve recommendations

| What you asked for | Answer | Chapter of 05 |
|---|---|---|
| Improved dashboard layouts | Home for drivers. For the office: papers and problems that wait | 7.1, 7.6, 8.3 |
| Bottom navigation | Home, Jobs, New, My trips, Profile | 6.1 |
| Quick action buttons | Two on Home, saved routes, time buttons, the way back after each trip | 7.1 |
| One-handed interaction | Main button in the lower half, fixed above the bar | 7, 9.3 |
| Large touch targets | At least 48 px, main buttons 56 to 70 px | 5.5, 9.3 |
| High-contrast text | New colours. All calculated pairs stand below in 5.4 | 5.3 |
| Clear pricing displays | One big number "you keep", one sentence who pays whom. The official fare only as information with its source. No price for an empty car | 7.2, 7.3 |
| Route visualization | A road sign with two places and a line: dashed is empty, solid is a paid job | 5.3, 7.2 |
| Status indicators | Seven states, each with a word and a colour: waiting, someone wants it, agreed, on the road, done, cancelled, time has passed. Four steps for the active trip | 7.2, 10.4 |
| Map and list views | List first. A map later (P4), when many jobs exist: with three points it looks empty, and it needs data, battery and attention | 4 |
| Light and dark themes | Both. They follow the phone, with a switch | 5.3 |
| Accessible interaction patterns | Names, labels, announcements, large text, less movement | 9.3, 9.4 |

Your point "avoid encouraging drivers to interact while the vehicle is moving" has its own chapter: 9.2.

### 5.4 Colour codes and contrast

What the numbers mean and what follows from them: 05, chapter 5.3. "Needed" is the usual rule (WCAG 2.2, level AA).

**Today, calculated from the colours in `tailwind.config.js` (Verified).** Bold: too weak.

| Pair | Ratio | Needed |
|---|---|---|
| White on the page | 20.17 | 4.5 |
| White on a card | 17.85 | 4.5 |
| Grey text (`surface-400`) on page / card / field | 7.87 / 6.96 / 5.71 | 4.5 |
| Muted grey (`surface-500`, used 211 times) on page / card | **4.24 / 3.75** | 4.5 |
| Example text inside an empty field | **3.07** | 4.5 |
| Darkest grey (`surface-600`, times and hints) on page / card | **2.66 / 2.36** | 4.5 |
| White on the blue button | 4.75 | 4.5 |
| White on the green Approve button | **3.30** | 4.5 |
| White on the red Reject button | 4.83 | 4.5 |
| Border of a field against the card | **1.72** | 3 |
| Error text on its red field | 6.82 | 4.5 |

**The new colours (Recommendation).** A code such as #0A5C3C names one exact colour for the developer.

| Use | Day | Night |
|---|---|---|
| Page | #F1F4F2 | #0B1310 |
| Card and field | #FFFFFF | #14201B |
| Main text | #0F1F18 | #EEF5F1 |
| Second text | #46574F | #A9BBB2 |
| Border of fields and second buttons | #667A70 | #7F9188 |
| Thin lines (decoration) | #C9D3CD | #2C3D35 |
| Road sign | #0A5C3C | #0B4A32 |
| Main button and Greek names | #FFD21F | #FFD21F |
| Text on the main button | #1D1900 | #1D1900 |
| Edge of the main button | #0F1F18 | #FFD21F |
| Chosen entry, ground / text | #0F1F18 / #FFFFFF | #EEF5F1 / #0F1F18 |
| Money | #0A5C3C | #8FE0B4 |
| Agreed, text / ground | #084B31 / #E2F1E9 | #A9E6C8 / #143527 |
| Waiting, text / ground | #5E3C00 / #FFF0C2 | #FFD97A / #3A2C08 |
| Problem, text / ground | #A8201A / #FDECEA | #FF9A90 / #3A1613 |

**The contrast of the new colours.** All pairs pass.

| Pair (Verified by calculation) | Day | Night | Needed |
|---|---|---|---|
| Main text on page / card | 15.4 / 17.1 | 17.0 / 15.1 | 4.5 |
| Second text on page / card | 6.9 / 7.7 | 9.4 / 8.3 | 4.5 |
| Text on the yellow button | 12.2 | 12.2 | 4.5 |
| Edge of the yellow button on page / card | 15.4 / 17.1 | 13.0 / 11.6 | 3 |
| Border of fields on page / card | 4.1 / 4.6 | 5.7 / 5.0 | 3 |
| Chosen entry, text on its ground | 17.1 | 15.4 | 4.5 |
| Money on card | 8.0 | 10.8 | 4.5 |
| White name on the sign | 8.0 | 10.3 | 4.5 |
| Yellow name on the sign | 5.6 | 7.1 | 4.5 |
| "Agreed" / "Waiting" / "Problem" on their labels | 8.7 / 8.7 / 6.4 | 9.5 / 10.0 / 7.9 | 4.5 |

**Bright sun and night (Calculation).** Assumptions: a phone screen with a brightness of 500 nits, and a glass that reflects 4.5% of the light around it. Lux measures this light. The lower the number, the harder to read.

| Text | Dark room | Car at noon (10,000 lux) | Open sun (50,000 lux) |
|---|---|---|---|
| Today: white on page | 20.2 | 4.5 | 1.70 |
| Today: grey text | 7.9 | 2.2 | 1.25 |
| Today: muted grey on card | 3.8 | 1.5 | 1.11 |
| Today: white on the blue button | 4.7 | 2.8 | 1.52 |
| Proposal, day: main text on card | 17.1 | 4.3 | 1.68 |
| Proposal, day: second text on card | 7.7 | 3.5 | 1.60 |
| Proposal, day: text on the yellow button | 12.2 | 3.3 | 1.46 |
| Proposal, day: white on the sign | 8.0 | 3.5 | 1.61 |
| Proposal, day: yellow name on the sign | 5.6 | 2.6 | 1.39 |

## 6. Languages

Only what people see. How texts are stored, switched and loaded: [06, chapter 12](../06-FRONTEND-AUDIT.md).

| Point of the brief | Today | Change |
|---|---|---|
| Greek, English, Russian | English everywhere, Greek words on seven screens, no Russian (FE-14) | Greek first, English or Russian when the phone is set to it, and a visible switch |
| Additional languages | Turkish is offered in two forms, but no text exists (FE-15) | Take the offer away. Add a language when 20 drivers or one paying partner ask for it ([06, chapter 12.9](../06-FRONTEND-AUDIT.md)) |
| Translation quality | The first headline of the landing page is good Greek. "Απλή, διάφανη τιμολόγηση" on the price page is translated word by word. So is an unused Greek file in the code: "σκέλος", and "άδεια" for "empty" and for "licence" (Observations) | Better: "Απλές, ξεκάθαρες τιμές". Two drivers read every new text. Do not switch the file on ([06, chapter 12.8](../06-FRONTEND-AUDIT.md)) |
| Missing translations | 1,046 places with 773 different texts in 67 screen files | One file per language. For the pilot 550 places remain: without the pages marked "Off" and without the office, which stays English at first ([06, chapter 12.1](../06-FRONTEND-AUDIT.md)) |
| Mixed-language screens | Landing page, prices, own colleagues, passing on a job, plans: Greek title, English text | One language per screen |
| Language switching | Three buttons in the settings, switched off, "Coming soon" | A visible switch on the first screen and in the profile, no flags |
| Saved language | Stored in three places with three different lists. Only the WhatsApp bot reads it (FE-15) | One value for screens, alerts, SMS and e-mail |
| Greek typography | Inter has all Greek letters. Labels in capitals keep their accents, which is wrong in Greek | No labels in capitals. Only the names on the road sign, without accents. Buttons may have two lines |
| Notifications | English sentences written inside the database (`005_messaging_notifications.sql:188` to 231) | Store the event, write the sentence in the language of the reader |
| E-mail templates | Not visible (**Needs access**). The app itself sends no e-mail | Three texts in three languages: confirm, new password, papers decided |
| Error messages | English, some straight from the database (SEC-26) | One sentence for each code ([word list, chapter 3](05-WORD-LIST.md)) |
| Registration forms | English, with a phone number from Greece as the example (UX-19) | The language is the first question (7.8) |
| Legal documents | Missing (LEG-06) | Greek and English at the start, a Russian summary. Which language binds is a question for the lawyer ([10, chapter 10](../10-COMPLIANCE.md)) |
| Date and time | "Thu, Jun 3 - 09:00", in the office "12/24/2026", a job at 09:00 shown as 06:00 (FE-13, DB-14) | 24 hours, Cyprus time, never a date in numbers only. The formats stand below this table |
| Address names | Free text. The list in the code has only Latin names (BE-16) | A Greek, English and Russian name for each place, nicknames, both Latin spellings (Limassol, Lemesos) |
| Local terminology | Leg, claim, handoff, seller, buyer (UX-42) | [Word list](05-WORD-LIST.md), read by drivers first |
| No fixed texts in the code | Every text stands in the code (FE-14) | [06, chapter 12.3](../06-FRONTEND-AUDIT.md) |

**Dates and amounts in the three languages**

| | Greek | English | Russian |
|---|---|---|---|
| Near | Σήμερα 14:30, Αύριο 09:00 | Today 14:30, Tomorrow 09:00 | Сегодня 14:30, Завтра 09:00 |
| Other day | Πέμ 3 Ιουν, 09:00 | Thu 3 June, 09:00 | чт, 3 июня, 09:00 |
| Money | 45 €, 45,50 € | €45, €45.50 | 45 €, 45,50 € |

The unused file also says "Τα δεδομένα σου μένουν εδώ" (your data stays here). That is not true: the server is in the United States, the database in Ireland (PERF-01).

The WhatsApp bot is the only part that answers in Greek. Its sentences are short and good (Observation), with the same weak word "σκέλος" and with "Σε αποσύραμε". It is not connected in production, and it has faults of its own (BE-30).
