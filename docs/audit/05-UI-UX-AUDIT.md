# 05 UI and UX audit: screens, journeys, design and language

*This document answers: can a taxi driver use Dromos today, and what should every screen look like? UI is what people see and touch. UX is whether they reach their goal with it.*

*Evidence basis: commit 4684151 and the structure of the live database, read on 24 December 2026. All tests ran in a local copy with invented data, without real phones, drivers or sunlight. Taps, characters, sizes and loading times were measured. The seconds that a person needs are estimates.*

**In short**

1. **Today no driver can finish one job.** The list stays empty although jobs exist (BE-02), and a tap on "Claim" stores nothing (BE-01). Two more faults wait behind that. An agreed job cannot be found, finished or cancelled (UX-02), and a second tap undoes it (UX-03).
2. **The app is not made for its users yet.** One third of the text has 12 px or less (px is the unit for sizes on a screen, the new text has 17). 87 of 258 touch areas are too small for a thumb. The words are office English: leg, claim, handoff.
3. **What you do now:** look at the screens in chapter 7 and say if you like them. Give the [word list](appendix/05-WORD-LIST.md) to two drivers for Greek and two for Russian. No screen uses the words before that.
4. **What the developer does:** until 10 January make the start page honest, then switch off what cannot work, by 18 January at the latest. If you order the repair, one complete path follows. The new screens come only after gate 3, your decision on 4 March after the phone trial. Five drivers test them before the app opens (chapters 11 and 12).
5. **Your target of 10 to 15 seconds is realistic for repeating a post** (**Calculation**): 2 taps, nothing typed, about 4 to 7 seconds, in a parked car with a normal line. Today: 11 taps, 23 typed characters, about 33 to 59 seconds.
6. **Registration takes 9 screens and 31 taps.** Proposal: 3 screens to look around, 4 more for the papers, the same strict check.
7. **A colleague needs 13 facts about a job. Today 4 have a clear field.** The new form says in one sentence who pays whom.
8. **The new look follows the road signs of Cyprus:** 14 drawn screens, three languages, day and night.
9. **Not while driving:** the app takes away the reasons to touch the phone (chapter 9.2).
10. **58 findings, 7 of them P0:** they block safe operation (chapter 13).

Every point of sections 5, 9 and 25 of your brief has its own line in [appendix/05-BRIEF-POINTS.md](appendix/05-BRIEF-POINTS.md).

Labels: **Verified** (tested, or read in the code), **Reported** (from an outside source, seen only as a search result), **Observation**, **Assumption**, **Calculation** (worked out from assumptions), **Recommendation**, **Needs access**, **Needs legal advice**. Without a label, a statement about today's app is Verified and a proposal is a Recommendation. A sentence with a link to an outside page is Reported.

## 1. How this was checked

All 43 pages and the failure pages were opened at 360, 390, 768 and 1366 px, by script also at 320, 412 and 430 px. In "the repaired copy", only a tool of this audit, four blocking faults were closed, to see the screens behind them. Scripts counted taps and characters, measured touch areas, text and contrast, cut the line, enlarged the text and used the keyboard. The program axe checked accessibility: can people use the app with weak eyes, by voice or with one hand? A second AI reviewer checked every finding again. *Pilot* means the time before the commercial launch, with invited members only.

## 2. The fifteen most important problems

The effects on people are our judgement (**Observation**). No driver was asked.

| Problem | Effect | Solution |
|---|---|---|
| Job list and job page cannot load. Behind that fault the page hides places, seats and child seat (BE-02) | Nobody sees a job. Later a driver comes without the child seat | The new core of the app, in the full order first the prepared repair as a complete set |
| Taking a job stores nothing, and the screen does not change (BE-01, UX-03) | A second tap undoes an agreement | The same, then an answer to every tap (3.5) |
| An agreed job has no page (UX-02) | Nobody can start, finish or cancel it | "My trips" (7.2) |
| A job cannot be described (UX-08) | The colleague learns about child seat and payer too late | The form in two steps (7.3) |
| Prices are refused with legal words. We found no source for them (LEG-02) | Real prices cannot be entered | No limit, no suggestion |
| The form opens on the wrong tab, remembers nothing and hides its message (UX-06, UX-07) | 33 to 59 seconds each time | Saved routes, time buttons (7.1) |
| The first page is an empty social wall (UX-05) | Nothing to do for a driver who looks for work | Home (7.1) |
| Places are free text (BE-16) | A search in Greek finds nothing | One list in three languages |
| Failures look like "nothing there". Without a signal entries are lost (FE-03, FE-04) | Drivers believe that there is no work | Six states for every screen (9.5) |
| Registration is long and ends in a database error (UX-16, UX-17, UX-18, UX-20) | Drivers are lost before the first job | Phone number and code first (3.2) |
| Papers and approval do not meet (UX-21, UX-55, BE-08) | The driver waits, the office sees nobody | "My papers" (7.2), approval page (7.6) |
| Small grey text, small touch areas, a job list wider than the phone (UX-28, UX-29, UX-30, UX-32) | Hard to read in the sun, missed taps | Chapter 5 (UX-46) |
| English office words (FE-14, UX-42) | "Claim" and "handoff" say nothing to a driver | Greek first (10.4) |
| Pages promise what does not exist: queue, flights, plans, hotels (LEG-07, UX-48, UX-58, BE-18, UX-12) | Costs trust, in our reading partly a legal risk | Switch them off in the first week |
| No example, price, company, contact or help (UX-53, UX-26, LEG-06) | No reason to trust the site, nobody to ask | Landing page (7.7), help on every page |

## 3. The user journeys

Every step of your brief, today and new: [appendix, chapters 1 to 4](appendix/05-BRIEF-POINTS.md).

### 3.1 Effort today

A drop-down list counts 2 taps, a photo 3, a date wheel 1 (on a real phone it needs 4 to 10 touches).

| Journey | Screens | Taps | Typed fields / characters | Where it ends |
|---|---|---|---|---|
| Registration, full form (no page links to it) | 4 | 25 | 12 / 121 | Database error on the last step (UX-16) |
| Registration from the landing page, until the first app page | 5 | 15 | 8 / 93 | At an empty wall |
| The same, until the papers are sent | 9 | 31 | 15 / 135 | Waits for ever, the office list stays empty (BE-08) |
| Post an empty way | 3 | 11 | 3 / 23 | Stored, but nobody can see it, not even the owner (BE-02) |
| Give a job with a passenger | 3 | 16 | 7 / 133 | Same |
| Find a job and take it | 4 | 4 | 1 / 6 | At the empty list. In the repaired copy at a screen that does not change (UX-03) |

### 3.2 Driver registration

**Today** there are two ways in, both with a password or Google (UX-17). One form refuses its own example number (UX-18), the other accepts any text as a number (UX-19). Taxi permit and insurance are never asked (LEG-05), photos of the licence go by e-mail (LEG-08), plates that drivers type are refused (UX-23). Two pages promise different times for the answer. No message comes, and a refused driver is stuck (UX-21).

**The new way in** (screens and taps counted in the design, minutes an **Assumption**). It comes in months 7 to 12. Until then registration is closed for strangers, and a person registers each invited driver with today's repaired forms (chapter 11).

- **Stage 1, look around:** language and mobile number, code, name with yes to the terms. 3 screens, about 7 taps, 22 to 28 typed characters, 1 to 1.5 minutes.
- **Stage 2, work:** licence front and back, car, road use licence and insurance, check and send. 4 screens, about 19 taps, 3 to 4 minutes with the papers in the car. One typed field, two when somebody else holds the taxi licence.

8 of the 11 fields of today's form go, because the office reads licence, car and base area from the papers. The *base area* is the area to which the licence ties a taxi, for example Paphos ([10, chapter 2](10-COMPLIANCE.md)). The check stays as strict:

- Only an approved driver with valid papers sees, publishes and takes jobs.
- Before the approval a driver saves routes, but sees no jobs, at most route and day.
- When a paper has ended, the driver sees own jobs only, and which paper is missing.
- A suspended driver sees no jobs of colleagues, but can still cancel own jobs and report problems.

All states in one table: [appendix, chapter 1](appendix/05-BRIEF-POINTS.md). The rules on the server: [09, chapter 3.3](09-SECURITY-PRIVACY.md).

The licence check and putting an account on hold must be complete before real drivers join (details delivered privately).

### 3.3 Posting an empty way

**Today** places are free text, so "Λάρνακα", "LCA" and "Larnaka" are three places for the app (BE-16). "Flexible time" still demands an hour (UX-06), a price is required (LEG-02), "Edit" does nothing (UX-12), and an old entry never closes (BE-09).

**New:** saved routes, "Now" as the first time button, and "I can wait" for 30 minutes to 2 hours. Seats and suitcases come from the registered car. No price. The entry closes by itself.

**Is 10 to 15 seconds realistic?** Taps and characters are counted. Seconds are a **Calculation** for a practised driver without a mistake, from the open app to "Published".

| Case | Taps | Typed characters | Time |
|---|---|---|---|
| Today, the first and every other time | 11 | 23 | 33 to 59 s |
| Proposal, the last way home again | 2 | 0 | 4 to 7 s |
| Proposal, another saved route and another time | 4 | 0 | 7 to 12 s |
| Proposal, a new route from the list of places | not counted | not counted | 20 to 35 s (**Assumption**) |

The calculation part by part, with its assumptions: [appendix, chapter 2](appendix/05-BRIEF-POINTS.md).

**Yes, for a repeated route.** Not for the first posting, and not on a slow line (UX-36). *Pass mark:* 5 parked drivers post twice each, 8 of 10 under 15 seconds. **Better than fast posting is no posting:** after a trip Dromos knows where the car is empty. It offers the way back with one tap (7.1). That comes with the new Home, after the app has opened (chapter 11).

### 3.4 Giving a job to a colleague

Today this is the form for an empty car with a tick "I already have a passenger" (UX-08). Of the 13 facts a colleague needs:

- **4 have a clear field:** pick-up, drop-off, time, passengers,
- **4 are unclear:** luggage (it asks what the car can carry), payment ("Asking Price"), child seat and special assistance (free text that the driver never sees, BE-02),
- **5 are missing:** flight number, vehicle, who pays, booking reference, cancellation.

**New** (7.3): a field or a rule for each of them, plus "I need an answer by" (BIZ-02). 2 screens, 13 to 17 taps, one typed field: the flight number. Name and phone (about 25 characters) can follow until the trip starts. Whether money may pass between two drivers for a job is question L4 to the lawyer (**Needs legal advice**, [10, chapter 22](10-COMPLIANCE.md)).

**Who sees what.** Before the agreement all approved drivers see the route by place names, day, hour, people, suitcases, needs, both amounts and "lands 14:05". After it only the job giver and the driver of the job see the rest. That is name, phone and sign of the passenger, flight number, exact address, booking reference and private note. For the driver that ends 24 hours after the trip. They see each other's phone number until 14 days after it.

The access rules on personal data need tightening before real jobs are posted (SEC-02, details delivered privately).

### 3.5 Finding and taking a job, until the history

**Today** the list has five filter fields without names (UX-11). Alerts exist only in the open app, without day, hour and price (UX-39, BE-13). One tap on "Claim This Leg" takes a job without a summary (UX-04). The chat does not open (BE-03), and behind that fault its text box lies under the bottom bar (UX-15). No screen can start, finish or cancel an agreed job (UX-02), and a cancellation sometimes tells the wrong side (QA-18).

**New:** from Home 2 taps, from an alert 3, nothing typed.

- **Fitting jobs first**, each with one true reason, and only trips this taxi may do ([10, chapter 2](10-COMPLIANCE.md)).
- **Who confirms:** the job giver chooses for each job. "First approved colleague" agrees at once. "I choose" needs an answer within 10 minutes, or 3 when the trip starts within the hour. The first should be the normal case (9.2).
- **A clear answer** after "Yes, I take it" (UX-03), for example "It is yours. We told your colleague." or "A colleague was faster." One sentence for each code of the server: [word list, chapter 3](appendix/05-WORD-LIST.md).
- **Disputes:** Dromos shows what both sides say and does not decide about money.

### 3.6 Everything in the way

The complete list: [appendix, chapter 2](appendix/05-PAGE-BY-PAGE.md). The heaviest points:

- **Unnecessary taps:** the plus button opens the wrong tab. "Claim" on a card only opens a page with a second "Claim". Going back from a job loses the list (UX-14).
- **Confusing words:** "Handoff" means to agree on a job and to pass it on. A field asks for the "UUID" of a colleague (UX-50).
- **Dead ends:** Sign Out, Edit, Message Seller, Upgrade, the link in the WhatsApp message (BE-06, UX-12, FE-19).
- **Missing confirmations:** no "done" after any step, and no question before a job is cancelled, a post deleted or a driver approved (UX-04).

## 4. The design in short

Each point of your brief in one line: [appendix, chapter 5](appendix/05-BRIEF-POINTS.md).

- **Good today:** even spacing, one typeface, one set of icons. **Weak:** no logo (UX-44), the main button in 36 versions on 58 places (UX-46), free taxis and jobs in one list (BE-11).
- **Accessibility:** live public pages reach 89 to 93 of 100 in Lighthouse, a test by Google, the job list 80 in the copy. Your target is more than 95 (9.4).
- **No map of jobs in the pilot:** with three points it looks empty, and it costs battery. "Directions" opens the driver's own map app.

**Your four reference apps** (Observation from general knowledge, not tested). Uber Driver and Bolt Driver show one big action, and the facts before the decision. Take that, leave the countdown. Revolut says where each amount comes from and where it goes. Airbnb: photo, checked papers and clear cancellation rules let strangers trust each other. Blacklane put the key facts on the first card and removed the extra page ([Blacklane](https://www.blacklane.com/en/blog/blacklane/ride-offer-screen-improvements-in-the-chauffeur-app)).

**Does it feel premium, modern and professional?** At first sight partly. After a few taps no (Observation). For a driver premium means the right job, clear money and an answer to every tap. So broken things go first, then come bigger text and new colours, the logo last.

**For drivers with little technical experience:** big buttons with words, always in the same place. One question per step, and nothing to type that the app already knows. A question before what cannot be taken back, no password, a help button that leads to a person.

## 5. Brand, colour and type

### 5.1 The name

"Dromos" (δρόμος) means road. It is short and easy to say in three languages (Observation). Two weak points: an everyday word is hard to protect and to find in a search engine, and it does not say "taxi" (Assumption). Have the registers and domains searched before you print anything ([10, chapter 16](10-COMPLIANCE.md)). Until then add a second line: "Dromos, για οδηγούς ταξί", "Dromos, for taxi drivers", "Dromos, для водителей такси".

### 5.2 How it looks today

The page is almost black (#020617), cards are hardly lighter (#0F172A). The contrast is 1.13 to 1 (5.3), so in daylight their edge can hardly be seen (Calculation). The main button is blue (#1A6AF5). The tone is that of a software start-up: "Sell the leg", "No boss", "Pro features coming soon". One picture file in the repository does not belong to the product. Remove it (FE-23).

### 5.3 Colours

*Contrast* says how strongly text stands out from its ground, from 1 (invisible) to 21 (black on white). The usual rule (WCAG 2.2, level AA) asks for 4.5 for normal text and 3 for large text, field borders and icons. All colour codes and all calculated pairs: [appendix, chapter 5.4](appendix/05-BRIEF-POINTS.md).

**Today five pairs are too weak (UX-29, Verified by calculation).** The muted grey, used 211 times, has 4.24 on the page and 3.75 on a card. The darkest grey, for times and hints, has 2.66 and 2.36. Example text in an empty field has 3.07, white on the green Approve button 3.30, the border of a field 1.72.

**Proposal: the road sign (Recommendation).** On the green signs of the Cyprus motorway the Greek name stands on top in yellow. The Latin name stands below it in white ([Road signs in Cyprus](https://en.wikipedia.org/wiki/Road_signs_in_Cyprus)). Every driver on the island reads such a sign without thinking, at speed, in the sun. Dromos means road. So the most important thing in the app, the way from A to B, looks like that sign.

![A green road sign with an arrow that goes out white and comes back yellow, the name in Greek and Latin letters, the line from dashed to solid, the colours and the typeface.](assets/design-1-identity.png)

One line carries the whole idea: **dashed is an empty way, solid is a paid job.** A way that is half filled has a dashed and a solid half.

Each colour has one meaning:

| Colour | Means | Never used for |
|---|---|---|
| Yellow | "Do this now": the main button. On the sign: the Greek name | Warnings, decoration |
| Green | The road, "agreed", money | Buttons |
| Dark | Text, and the entry you have chosen | - |
| Red | A problem, a refusal | Prices |

A word always stands next to the colour, because about one man in twelve sees red and green badly (general knowledge, not checked here).

**The result.** All pairs of the new colours pass, by day and by night (Verified by calculation). The weakest text has 5.6 to 1. Rejected: a dark blue ground with amber. It passed the same limits, but looked like many other apps.

**Bright sun (Calculation).** In open sun no phone page is comfortable. The main text does not gain from a light page: 1.70 today, 1.68 new. The gain is in the second text, 1.11 to 1.25 today and 1.60 new, and in the size of the letters. The yellow name on the sign is the weakest new pair, 1.39. So it is large, and the name below it is white.

Therefore better greys and bigger letters come first (P1), the light theme second (UX-31, P2). Research also found that both younger and older adults read dark text on a light page better ([Piepenbrock et al., 2013](https://informahealthcare.com/doi/abs/10.1080/00140139.2013.790485)). At night the dark theme avoids glare in the car.

**Rule for the theme:** follow the phone, with a switch "Day / Night / Automatic" in the profile.

Text on yellow is always dark, white would not pass.

### 5.4 Logo concept

*Recommendation (UX-44). A concept, not a finished logo. It needs a designer and a trade mark search, which nobody has done yet. Ask there too whether the look comes too close to the official road signs.*

A road sign with a turning arrow. The white part is the trip you had, the yellow part is the way home. The yellow part is the product. In a sentence: "White out, yellow back."

Two files: [`assets/dromos-mark.svg`](assets/dromos-mark.svg) has the white frame of the sign, for 32 px and more. [`assets/dromos-mark-small.svg`](assets/dromos-mark-small.svg) has no frame and a thicker arrow, for 16 and 24 px. Both were drawn on a white and on a dark ground at 16, 24, 32, 48, 64 and 96 px and stay readable (Verified by eye).

The set must contain icons of 16, 32, 180, 192 and 512 px, and one for round cut-outs. It also needs a share picture of 1200 x 630 px with name and one sentence in Greek. The word mark must exist for light and dark ground.

Typeface: **Sofia Sans**, free (SIL Open Font License), one family with Greek, Latin and Cyrillic letters and a narrow cut for place names. Today's typeface, Inter, has the three alphabets too. The reason for the change is the look of a road sign and the narrow cut.

Dropped: a letter D, a road that narrows (reads as a warning triangle) and thin arrows. Use the look in the app and in print, never on a real sign beside a road.

### 5.5 Type, spacing, icons, buttons

| Element | Today | Rule |
|---|---|---|
| Text | Inter. 10 px (10% of all characters, without the long alert list), 12 px (24%), 14 px (44%) | Sofia Sans from your own server, the narrow cut for places, hours and amounts. Body 17 px, second text 16 px, 14 px only in the bottom bar and in labels |
| Job card | Place 16 px, hour 14 px in grey, amount 30 px without a word | Place 21 px, hour 24 px, amount 28 px, all bold, always with "you keep" |
| Road sign | - | Greek name 27 px, name below 19 px, hour 30 px |
| Text in fields | 12 or 14 px in 53 of 110 fields. An iPhone is expected to zoom into them (not tested) | 17 px |
| Main button | 36 to 48 px high | 56 px, the two on Home 70 px |
| Other touch areas | 28 to 44 px | At least 48 px, 8 px apart, opposite actions 16 px apart |
| Spacing, icons | Mixed steps, Lucide icons | 4, 8, 12, 16, 24 px. Icons stay, 24 px, always with a word. Corners stay, 12 to 16 px |

On the average app page 33.5% of all characters have 12 px or less, on the posting form 67% (UX-28). No labels in capital letters: they are harder to read. And as long as the page is set to English, a browser leaves accents on Greek capitals, which is wrong.

### 5.6 Tone

Like a good dispatcher: short, polite, exact. In the app the friendly "you" (εσύ), in terms and letters the formal one (εσείς), in Russian always "вы".

| Instead of | Write |
|---|---|
| "Going back empty? Sell the leg." | "Driving back with an empty taxi? Take a job on the way." |
| "Leg Claimed! A driver has claimed your leg from Paphos to Larnaca Airport" | "Agreed: Andreas takes your job Limassol to Paphos Airport, today 16:15. Open it when you are parked." |
| "exceeds the legal ceiling of €49.05" | (leave out: Dromos sets no limit) On the job: "Official fare: 60 €, by day, up to 4 people. Source and date." |
| "Fare goes to the seller" | "The passenger pays you 105 €. You give 20 € to the colleague." |
| "Something went wrong" | "We could not send it. Your entry is saved. Try again." |

## 6. Navigation

### 6.1 The bottom bar

Five entries at the lower edge are right for one hand. Their content changes:

| Today | Proposal |
|---|---|
| Feed: social wall | **Home:** my state, next trip, two buttons, fitting jobs |
| Legs: mixed list | **Jobs:** tab Jobs, tab Free taxis, job page, question before taking |
| Post: opens the social tab | **New:** "I'm going back empty" or "I have a job to give" |
| Chat | **My trips:** now, coming, past. Chat and "I have a problem" live inside the trip |
| Profile | **Profile:** papers, car, routes, colleagues, alerts, language, day and night, help, sign out, delete account |

Today the labels have 10 px, the weak ones a contrast of 3.78, and no number shows waiting messages. New: a thick line for the current entry, and a number when something waits. Every page gets a way back to where the driver came from, because an installed iPhone app has no arrow of its own. The bar disappears inside a chat and while a panel is open.

### 6.2 Too prominent, too hidden

Too prominent: demand map, flights and driver search on top of the first page, follower numbers in the profile. Too hidden: the state of the papers, agreed jobs, Sign Out, the alert settings and the office.

### 6.3 Pages without a link, links without a page

No link leads to the full registration, the vehicle list, the company account, the office and the hotel area. Five addresses in the code do not exist, among them Sign Out and "Save Vehicle" (FE-19). Both lists: [appendix, chapter 3](appendix/05-PAGE-BY-PAGE.md).

### 6.4 New page map (Recommendation)

```
Driver app    the five entries of 6.1

Public        /  Landing (Greek, English, Russian)      /join  phone, code, name
              /pricing  /help  /contact  /terms  /privacy  /company
              /j/<code>  shared job or free taxi, live state, no personal data, no amount

Office        today, approvals, drivers, jobs and free taxis, problems,
(admin)       messages, settings, who did what. Entry in the profile, only administrators see it

Switched off  social wall, airport queue, demand map, flights, suggestions,
in the pilot  company account, plans, tax page, driver search, hotel area
```

## 7. Proposed screens

*Recommendation.* Fourteen screens, drawn as a clickable page: [`assets/dromos-proposed-design.html`](assets/dromos-proposed-design.html). Download the file and open it in a browser. The buttons at the top change the language (Greek, English, Russian), day and night, and "Driving". All names, flights and jobs in it are invented. The Greek and Russian texts are proposals: a driver who grew up with the language must read them first.

**What was measured (Verified, in a browser, not on real phones):**

| Test at 360 x 740 px | Result |
|---|---|
| 14 screens in 3 languages with text at 100, 130 and 200% (126 cases): sideways scrolling, cut or overlapping text | none |
| Smallest touch target | 48 px |
| Smallest text | 14 px, only in the bottom bar and in labels |
| Automatic accessibility check, levels A and AA, day and night | 0 failures |
| Publish the same way home again | 2 taps, nothing to type |
| Take a job from Home | 2 taps |
| Quick double tap on "Take it" (9 cases) | the question stays open, no job is taken by accident |
| First job with its button visible on Home without scrolling | yes, in all three languages |

The automatic check finds only part of all accessibility problems. A test with drivers, in the sun and with one hand, is still needed.

**Rules for all screens**

- One yellow button per screen, in a list one per card. It is the next sensible step and stands in the lower half, where the thumb is.
- Opposite actions never stand side by side at the same size and colour.
- The big number is what **stays with the driver**. The sentence below it says who pays whom.
- The official fare is shown as information with its source. Dromos never suggests or limits an amount.
- The line "Only when parked" stands on the question before taking a job and on both forms.
- Until the lawyer has answered question L1, a driver sees only two kinds of jobs. They start in the base area of their own taxi, or they start at an airport and end in this base area ([10, chapter 2](10-COMPLIANCE.md)). All example jobs keep to that rule for a taxi from Paphos.
- "Official fare €105" from Larnaca Airport to Paphos comes from two private guides of 2026. Nobody in this audit has seen the official amount for this route ([10, chapter 3](10-COMPLIANCE.md)). Check it before a real screen or an advert shows it.

### 7.1 Home, "I'm going back empty", Published, Jobs

![Four phone screens: Home, the form "I'm going back empty", "Published", and the list of jobs.](assets/design-2-driver-day.png)

**Home** (UX-05)
- The label at the top is the status of the papers. While they are being checked it is yellow and opens "My papers". After an expiry it is red.
- With an agreed trip the first card is that trip with "Call" and "On my way".
- Without a way home and without a fitting job, one sentence stands in the middle: "Tell us your way back. We look for a job on it." No empty wall, no invented activity.
- After a finished trip the first card is: "Going back to Paphos empty? Free from 16:00" with one button.

**"I'm going back empty"** (UX-06, UX-07)
- The way back from the last trip is already chosen. Then come the most used ways, also a way out that the driver drives empty to fetch a customer. "Another route" opens the list of places in Greek and Latin letters.
- "Now", "+30 min", "+1 hour", and how long the driver can wait: 30 minutes, 1 hour or 2 hours. The entry closes by itself.
- No price. The money is written in the job that a colleague offers.
- If this taxi may take no job on a route (base area rule), the form says so before "Publish".

**Published**
- "Send to the WhatsApp group" opens WhatsApp with a ready text and a link. The link shows direction, day and hour, and whether the way is still open. No names, no phone numbers, no amounts, no hotel and no flight ([14](14-GROWTH-STRATEGY.md)).

**Jobs** (UX-11)
- Two lists: jobs and free taxis. Fitting jobs come first, with the reason in one line ("Fits: 40 min after you are free"). Then come jobs that start in the driver's base area. The reason comes from the server ([07, chapter 9](07-BACKEND-AUDIT.md)). If the server did not calculate one, no reason is shown.
- A job with a need the driver's car cannot meet is grey with the reason "Needs 8 seats".
- "Taken" replaces the button when somebody was faster. The card stays for a few seconds, then leaves.
- A failed load shows "We could not load the jobs" and "Try again", never "No jobs".

### 7.2 Job, "Take it", My trip, My papers

![Four phone screens: a job, the question "Take this job?", the trip with one big button, and the papers with their states.](assets/design-3-job-and-trip.png)

**Job**
- Order on the page: the way, the money, the facts, the colleague. Before the agreement the page says only "lands 14:05". What opens after it: chapter 3.4.
- Under the colleague: papers checked, and the number of trips together. No stars: the facts are counted ([07, chapter 8.11](07-BACKEND-AUDIT.md)).

**"Take it"**
- One question with all terms, also what a cancellation means. More than 24 hours before the start it is free. Between 24 and 3 hours it counts half. Under 3 hours it counts as late. The screen says it for this job: "Free cancellation until tomorrow, 14:40" or "It starts in 76 minutes: a cancellation counts as late." The button "Yes" reacts only half a second after the question opens, so a double tap cannot accept.
- After "Yes" the server answers with one of the answers of chapter 3.5, for example "It is yours" or "A colleague was faster". After one second at the latest a waiting sign appears.

**My trip** (UX-02)
- One big button, always the next step: On my way, I have arrived, Passenger in the car, Finished. Each step tells the other driver. "Undo" stays for 6 seconds. No step is compulsory: a driver who forgot one goes straight to "Finished". Without any tap the trip closes by itself after 24 hours ([07, chapter 8.2](07-BACKEND-AUDIT.md)). "Call" offers the passenger and the colleague.
- "I have a problem": car broken, I am late, passenger not there, I must cancel. Each opens the right next step.
- "Finished" asks one question: "Did you get the 105 €?" Then: "Publish your way back?" Two questions came later and are not drawn. The driver is asked "Was this on your way home anyway?", and the job giver "Did the trip take place?" Both answers together count a filled return (GRO-08, [07, chapter 8.2](07-BACKEND-AUDIT.md)).

**My papers** (UX-21)
- Each paper has one of four states with a word and a sign. A refusal always has a reason and one button that solves it.
- The promised time is one setting, the same on all screens. Do not promise what one person cannot keep.
- After approval every paper shows its end date. 30, 14 and 3 days before the end, Home shows a yellow line.

### 7.3 "I have a job to give", Free taxis, the locked phone

![Four phone screens: the form "I have a job to give" in two steps, the free taxis, and three messages on a locked phone.](assets/design-4-give-a-job.png)

**"I have a job to give"** (UX-08)
- Paste the booking message and check the filled form, or fill in the fields. The pasting is a later step ([15](15-AI-AUTOMATION.md)). The form works without it.
- "Who pays?" is a required answer with three choices. The passenger pays the driver, or I pay the driver, or I cannot do it and the driver keeps everything. The last one marks the job as urgent. The amount starts at 0 € and changes in steps of 5 €. It may be zero. "I pay the driver" is only for companies with a signed agreement and asks for the day of payment.
- The sentence about the money changes with every tap. It is word for word the sentence the colleague reads. Without a fixed fare it says "the fare on the meter".
- "My customer agrees to another licensed driver" must be ticked before the first approved colleague can get the job at once. Otherwise the job giver chooses. "Who sees it?" is everyone, or only my colleagues.
- "Child seat, wheelchair, other" is one line. It opens a short list.
- "Only for the driver who takes it" holds name, phone and sign. It opens after the agreement.
- Not drawn yet: "I need an answer by" (BIZ-02) and the booking number, which is not required.

**Free taxis**
- The card shows route, time, seats and "Papers checked, taxi from Paphos", but no name.
- A free taxi cannot be taken, because there is no passenger and no price yet. A colleague taps "Offer a job" and the form opens with the route filled in. Only this driver sees that job and says yes or no.

**The locked phone**
- Three messages that are worth an interruption: a job on your way, a change of your trip, an answer to your job. Each says what, when and how much. The flight message is a later step ([07, chapter 10.2](07-BACKEND-AUDIT.md)).

### 7.4 At night, and a later idea

![Four phone screens at night: Home, the question before taking a job, the trip, and the later idea "Stop the car first".](assets/design-5-night.png)

Same layout, dark ground.

The fourth picture, "Stop the car first", is **a later idea and not for the pilot**. Why it waits, and what works without it: chapter 9.2. The sentence must not promise that the job is reserved.

### 7.5 Greek and Russian

![Four phone screens: Home and the job form in Greek, Home and a job in Russian.](assets/design-6-languages.png)

On the sign the Greek name always stands on top, as at the road. Below it stands the Latin name, on Russian screens the Russian one. Counted over the 139 texts of the 14 screens, Greek is 7% and Russian 1% longer than English. But about one text in five is a third longer or more. The screens were built for the longest text.

### 7.6 Office: approvals

![Approval page on a computer: waiting drivers on the left, the papers of one driver with four ticks on the right, three buttons below.](assets/design-7-admin.png)

- Papers large (UX-55), typed data next to them, one tick for each of four lines. The lines are: professional licence, road use licence with base area, insurance, the same plate on all papers. "Approve driver" becomes active only when all four are checked.
- "Ask for a new photo" offers ready reasons: photo not readable, back side missing, paper expired, name different, plate different. The driver gets the sentence in their language.
- "Refuse" needs a written reason. Every view of a paper and every decision is recorded with name and time ([09](09-SECURITY-PRIVACY.md)).
- On the phone the same page shows one driver at a time, with the same lines below each other.
- The page also lists papers that end within 30 days.

### 7.7 Landing page

![Landing page on a computer: a question as headline, two buttons, an example on a phone, three steps and the cost.](assets/design-8-landing.png)

The first line is a question, not a promise (UX-53). Then come: how it works, an example that is marked as one, what it costs and who may join. After that: why not just the group chat, fifteen short answers, who we are. Texts and page descriptions in three languages: [website texts](appendix/14-WEBSITE-TEXTS.md). Search words: [14, chapter 12](14-GROWTH-STRATEGY.md).

- Only sentences that are true on the day of publication. "Papers are checked" may stand there only when the licence check is complete (BE-05).
- No number of drivers, no savings in euros, no reviews, until they exist and can be proved. A calculator with the driver's own numbers is fair.
- Until the app opens, the first button is "Tell me when it opens". It stays at the lower edge while scrolling.

### 7.8 First screen of the registration

Described, not drawn. At the top stands the choice of the language. One field: the mobile number, with +357 already in front and the number keys open. "We send you a code by SMS." The same way in for new and old members. Below it: help by WhatsApp. No password, no second registration (UX-17, UX-20).

## 8. Page by page

Of the 43 pages 24 are broken, 13 need improvement, 4 work in part, 1 works fully and 1 is not active. The label and the complete review of each page: [appendix, chapter 4](appendix/05-PAGE-BY-PAGE.md). "Off" means: switch off in the pilot ([19, chapter 4.1](19-FEATURE-BACKLOG.md)).

### 8.1 Public pages and entrance

| Page | Most important problem | What to do |
|---|---|---|
| `/` Landing page | No example, price or company. Some promises are not true today (UX-53) | First week: only true sentences and "leave your number, we call you". Later 7.7 |
| `/pricing` | "No commission games" above 15%, 8% and 3% commission (BE-18) | Plans away. Later one price in one line ([13](13-MONETIZATION.md)) |
| `/privacy`, `/terms`, company | Missing (LEG-06) | Write them ([10, chapter 10](10-COMPLIANCE.md)) |
| `/auth/login` | No way back for a forgotten password (UX-20) | One way in for everybody (7.8) |
| `/auth/register` | Success, then a database error (UX-16) | Keep its photo step, remove the rest |
| `/auth/onboarding` | Can hang on "Saving..." (UX-19) | Remove, stage 1 replaces it |

### 8.2 Driver app

| Page | Most important problem | What to do |
|---|---|---|
| `/app/feed` | Empty social wall (UX-05) | Home (7.1) |
| `/app/rides` | Always empty (BE-02) | Repair, then 7.1 |
| `/app/ride/[id]` | "Page not found" for every job (BE-02) | Repair, then 7.2 |
| `/app/post` | Wrong tab, refusal out of sight (UX-06) | Two forms (7.1, 7.3) |
| `/app/messages` | Always "No messages yet" (BE-03) | Chats inside "My trips" |
| `/app/messages/[id]` | "Page not found" (BE-03), behind it UX-15 | Ready sentences, call button |
| `/app/notifications` | 84% of its text has 12 px or less (UX-39) | One line per trip, buttons 48 px |
| `/app/notifications/preferences` | Switches for alerts that do not exist (UX-38) | Three questions, stored at once |
| `/app/profile` | Sign Out fails (BE-06). Names go to an outside picture service (SEC-27) | Papers, finished trips, car, routes, help |
| `/app/profile/verification` | 11 fields, photos by e-mail, no state while waiting (UX-21) | "My papers" (7.2) |
| `/app/profile/trusted-drivers` | Asks for a 36-character number (UX-50) | Add by phone number, QR code or after a trip |
| `/app/driver/[id]` | "Message" ends in an empty list (UX-12) | Papers checked, car, languages, trips together |
| `/app/drivers` | Always "No drivers found" (BE-32) | Off |
| `/app/airport` | Looks like a place in the official line (LEG-07) | Remove |
| `/app/flights` | Invented arrival times (BE-14) | Off |
| `/app/flights/suggestions` | Can never show anything (BE-24) | Off |
| `/app/heatmap` | Always fails, says "no activity" (BE-26) | Off |
| `/app/earnings` | Shows 15% commission, has no records (BE-34) | Monthly sum in "My trips" |
| `/app/earnings/tax` | Wrong rates in our reading, and a tax system of Greece (LEG-11) | Off |
| `/app/fleet` | Changing the car in use switches it off (QA-12) | "My car" in the profile |
| `/app/corporate` | Four promises, no function (UX-48) | Off. Later a simple one (BIZ-01) |
| `/app/upgrade` | The button does nothing (BE-18) | Off |
| `/app/settings` | Closed without a licence record, the car is not saved (UX-25, QA-12) | Part of the profile |
| `/app/handoff/[legId]` | Refused at both ends (BE-29) | Button inside "I have a problem" |

### 8.3 Office (administrator area) and hotel area

| Page | Most important problem | What to do |
|---|---|---|
| `/admin` | Counts old tables (BE-35) | Papers and problems that wait, jobs without a driver two hours before the start |
| `/admin/verifications` | "All caught up!" while a driver waits (BE-08) | 7.6 |
| `/admin/users` | No action, columns cut on the phone (BE-17) | Search by phone and plate, "put on hold" with reason |
| `/admin/rides` | Old, empty table (BE-17) | "All jobs and free taxis" |
| `/admin/reports` | Nobody can send a report (BE-17) | "Problems" from trips |
| `/admin/subscriptions` | Always 0 (BE-17) | Hide until there is a pass to sell |
| `/admin/analytics` | Old figures (BE-35) | [07, chapter 12.6](07-BACKEND-AUDIT.md) |
| `/admin/tenants` | "No tenants yet", even when a hotel exists (BE-17) | Off |
| `/admin/tenants/new` | Asks for a "Slug" | Off |
| `/admin/tenants/[id]` | "Page not found" (BE-17) | Off |
| `/concierge` | Data refused, also for hotel staff (UX-58) | Off |
| `/concierge/new` | Promises a "driver queue" that does not exist (UX-58) | Off |
| `/concierge/settings` | "Loading..." for ever | Off |
| `/concierge/embed/[slug]` | Calls placeholder prices the tariff of the ministry (LEG-16) | Off |

### 8.4 When something goes wrong

- **Page not found:** English joke text. For a visitor the way back ends at the login (UX-51). New: "We cannot find this page", Home and Help.
- **Failure page:** "Try Again" helped in 0 of 11 cases, loading the page again in 11 of 11. In 12 of 27 cases no failure page came and no button reacted (FE-07). New: the page loads itself again once, then one sentence, one button, help.

## 9. On the road: sun, one hand, weak signal, driving

### 9.1 The conditions of the brief

All seven, with every measured value: [appendix, chapter 5.2](appendix/05-BRIEF-POINTS.md). What counts:

- **Phones:** the job list is too wide at every size we tried (UX-32): 177 px at a width of 320 px, 136 at 360, 106 at 390, 84 at 412 and 66 at 430. At 390 px its bottom bar lies 165 px too low. "Send" in the chat is cut (UX-15). The other pages fit, except two at 320 px (by less than 20 px).
- **Slow line** (400 kbit/s, first visit): the posting page is visible after 0.5 s but ignores taps until 6.5 to 7 s. The job list needs 8 to 8.5 s (UX-36, [11](11-PERFORMANCE.md)).
- **No signal:** "Publishing..." for ever. The list says "No legs available" after about seven seconds (FE-04). New: 9.5.
- **Sun, night, tablet, computer:** the weak greys disappear in the sun (5.3). At night the app is calm. On tablets and computers it is a narrow column (UX-52), good enough for the pilot.

### 9.2 Not while driving

**Why.** Guidelines of the US road safety authority for devices in cars allow glances of at most 2 seconds and 12 seconds for a whole task. Its studies found that handling a phone at the wheel triples the risk of a crash ([US DOT](https://www.transportation.gov/briefing-room/us-dot-releases-guidelines-minimize-vehicle-distractions)). In one week of August 2026 the Cyprus Police counted 520 cases of a phone in the hand at the wheel ([Cyprus Mail, 31 August 2026](https://cyprus-mail.com/2026/08/31/police-book-550-for-distracted-driving)). Sources differ on the amount of the fine, so ask the Police before you write it anywhere. Posting in 10 to 15 seconds is a target for a parked car. It does not make posting while driving safe.

**The idea.** Take away the reason to touch the phone, instead of building a lock. A lock needs the speed of the car. A web page knows it only when the driver has allowed the position and the page is open. One tap on "I am a passenger" opens the lock. The position is also personal data and costs battery. So the pilot has no speed detection, and Dromos must never claim that it "prevents" use while driving.

| Layer, from the first day | Rule |
|---|---|
| 1. No pressure | No countdown for the driver, no bonus for fast answers, no better place in the list for a quick reaction |
| 2. No question to a driving job giver | "First approved colleague" agrees the job by itself (3.5). The job giver gets the result, not a question |
| 3. One line says everything | Alert on the locked phone: "Job on your way home. Larnaca Airport to Paphos, 14:40. You keep €85. Open it when you are parked." |
| 4. Silence during a trip | From "Passenger in the car" to "Finished" no job alert sounds. Only a change to an agreed job makes one short sound |
| 5. The line "Only when parked" | On the question "Take this job?" and on both forms, in every language. No extra tap |
| 6. Calls | "Call" uses the phone function, so the hands-free set of the car works |
| 7. Terms and welcome | One clear sentence: "Use Dromos only when you are parked." |

*Later, only in an app from the store and only for drivers who allow the position.* Above 10 km/h the screen "Stop the car first" (7.4) covers publishing and taking. That is 6 to 9 more hours. Posting by voice also distracts. It is a later idea too, and only for the parked car ([15](15-AI-AUTOMATION.md)).

*Test (UX-27):* no screen shows a running clock to the driver who should answer. No job alert sounds between "Passenger in the car" and "Finished". Five of five drivers know from the alert alone what the job is, when it starts and what they keep.

### 9.3 One hand, sizes, movement

- **One hand.** Today the back arrow (28 px) stands in the upper left corner, the farthest point for the right thumb. Rule: the main button is fixed above the bottom bar, nothing important stands only at the top.
- **Touch areas.** 87 of 258 on 24 app pages are under 44 px, two opposite buttons of a hand-over are 6 px apart (UX-30). Rule: 48 px. The standard (WCAG 2.2 AA) asks for 24 px and names 44 px as the better level.
- **Large text.** With the text of the phone at 200% seven pages are too wide, the job list by 492 px (UX-33). All seven: [appendix, chapter 5.2](appendix/05-BRIEF-POINTS.md). Rule: rows wrap, tested at 130 and 200%.
- **Less movement.** The app ignores this phone setting (UX-35). Rule: respect it.

### 9.4 Screen reader, voice control, keyboard

In the whole code 96 of 125 fields, 12 of 99 buttons and 22 of 106 links have no name (FE-21). A screen reader, a program that reads the page aloud, says only "link". New messages and errors are not announced, and the Greek headline is read with English sounds. The keyboard works in a logical order.

*Rule:* every icon has a name, labels are tied to fields, errors are announced, the language of the page is set. Every step works with voice control ("tap Take it"). The automatic check with 0 failures belongs in the tests ([16](16-TESTING-PLAN.md)).

### 9.5 Six states for every screen

Today most pages know two: a list, or "nothing there" (FE-03). These six are built once, as shared parts. The sentence for each: [word list, chapter 4](appendix/05-WORD-LIST.md).

| State | Rule |
|---|---|
| Loading | Grey shapes after 0.3 s, a sentence after 5 s, stop after 15 s |
| Empty | Only after a good answer. One useful next step |
| Failed | What happened, what is saved, one button. Never raw technical text (SEC-26) |
| No signal | A line on every page, the last list with its time. Posting waits and is sent once, taking is not possible |
| Sending | Button locked, after 10 s "Try again" with the entry kept |
| Success | New state on the screen, next step, "Change" where possible |

## 10. Language

### 10.1 What people see today, and the change

One line for each point of your brief: [appendix, chapter 6](appendix/05-BRIEF-POINTS.md). How texts are stored, switched and loaded, outside the program code: [06, chapter 12](06-FRONTEND-AUDIT.md).

- **Languages.** English everywhere, Greek words on seven screens, no Russian (FE-14). New: Greek first, English or Russian when the phone is set to it, and a visible switch on the first screen and in the profile. One stored choice for screens, alerts, SMS and e-mail. Today it stands in three places, and only the WhatsApp bot reads it (FE-15).
- **Amount.** 1,245 texts stand in 96 files. For the pilot 550 remain, 438 of them different: without the pages marked "Off" and without the office, which stays English.
- **Dates and places.** Today "12/24/2026", and a job at 09:00 shown as 06:00 (FE-13, DB-14). New: 24 hours, Cyprus time, never a date in numbers only ("Πέμ 3 Ιουν, 09:00"). Each place has a Greek, an English and a Russian name (BE-16).
- **Alerts and e-mails.** Today English sentences are stored in the database. New: store the event, write the sentence in the language of the reader.
- **More languages.** Turkish is offered in two forms, but no text exists (FE-15). Take the offer away ([06, chapter 12.9](06-FRONTEND-AUDIT.md)).

### 10.2 Rules for texts

1. One word for one thing: on the screen, in the alert, the SMS and the terms.
2. At most 12 words in a sentence, at most 2 sentences in a message.
3. A button says what happens: "Take it", not "OK".
4. No exclamation marks for normal events, no jokes on failure pages.
5. No word of the office or the software: tenant, slug, UUID, leg, claim, handoff, dashboard.
6. "Άδεια" only for the licence. Empty is "άδειο ταξί" or "γυρίζω άδειος".
7. Every new text is read aloud to one driver before it goes in.

### 10.3 The word "άδειος"

A man says "Γυρίζω άδειος". A woman says "Γυρίζω άδεια", which reads like "licence". Neutral is "Γυρίζω χωρίς πελάτη". Test both with drivers. If in doubt, take the neutral one.

### 10.4 Word list

**Needs review by a native-speaking driver, in Greek and in Russian, before any screen uses it.** No driver has read them yet (UX-42). The most important words:

| On screen today | English | Greek | Russian |
|---|---|---|---|
| Legs, Available Legs | Jobs | Δουλειές | Заказы |
| Sell your empty leg, Post a Leg | I'm going back empty | Γυρίζω άδειος | Еду обратно без пассажира |
| I already have a passenger | I have a job to give | Δίνω δουλειά | Отдаю заказ |
| Claim, Claim This Leg | Take it | Την παίρνω | Беру |
| Asking Price | You keep | Σου μένουν | Остаётся вам |
| Confirmed, Handoff Confirmed! | Agreed | Έκλεισε | Договорились |

All 50 words, the answers of the server, the state sentences and the questions for the review: [appendix/05-WORD-LIST.md](appendix/05-WORD-LIST.md).

## 11. Order of work

Dates, hours and conditions are in [17](17-DEVELOPMENT-ROADMAP.md). The table shows the full order. In the small order, our advice, everything after the first week waits for gate 3 and comes later than the table says, and the app opens about end of July ([plan, chapter 6](IMPLEMENTATION-PLAN.md)). The [register](FINDINGS-REGISTER.md) names the work package of each finding. Start the new look with the shared parts (UX-46), so that each form is built only once.

| When | What changes on the screens |
|---|---|
| First week, until 10 January 2027 | One honest start page, registration is closed. By 18 January at the latest: what cannot work is gone, Sign Out works |
| Until 2 February, if you order the repair | One complete path, an answer to every tap, registration without errors, help |
| 5 March to 3 April, only when gate 3 (4 March, after the phone trial) says yes | New look, two forms, two lists, "My trips", Greek and English |
| Before the app opens for all members | Papers with end dates, approval page, alerts, new password, weak signal. Then the test of chapter 12 |
| After that, until 3 July | Home with fitting jobs, saved routes, landing page, Russian |
| Months 7 to 12 | New registration, settings, complete office, screen readers, large text |
| When offices become customers | Screens for tablets and computers |

## 12. Test with five drivers

Before the app opens for all members: 5 or more drivers, most of them 45 to 65 years old, with their own phones in the parked car. One session is outside at noon. You read the task and then stay silent. **Pass mark:** 4 of 5 finish each task without help. The marks are proposals, not results.

Nine tasks, from "Join Dromos" to "Explain these 12 buttons". The first empty way must be published within 45 seconds, a job with a child seat given away within 90 seconds. After taking a job, each driver says what they earn and who pays them. Three marks count only when the parts are built (chapter 11): the same way again within 15 seconds, the new registration, the landing page.

All nine with their words and times, what to prepare, and a sheet to print: [appendix/05-DRIVER-TEST.md](appendix/05-DRIVER-TEST.md).

## 13. Findings

Proof, place, solution and acceptance: [FINDINGS-REGISTER.md](FINDINGS-REGISTER.md). In brackets: the old number. Hours are for one experienced developer (**Assumption**). Many are shared with other documents, so do not add them up: [17](17-DEVELOPMENT-ROADMAP.md) counts shared work once.

**P0, blocks safe or reliable operation** (7)

| ID | Finding | Hours | Chapter |
|---|---|---|---|
| BE-02 (UX-01) | The list of jobs and the job page cannot load, and a second fault waits behind the first one | 6-10 | 2 |
| LEG-02 (UX-09) | The product cites a law that was not found and calls its own price band "legal" | 6-10 | 2 |
| LEG-05 (UX-22) | Taxi class, base area, vehicle licence, insurance and expiry dates are not recorded, and two classes in the form do not exist in the law | 16-28 | 3.2 |
| LEG-07 (UX-47) | Numbered airport queue with asking prices | 1-2 | 8.2 |
| SEC-02 (UX-59) | (details private) Passenger data in listings needs tighter access rules | 2-4 | 3.4 |
| UX-02 | There is no "My trips": an agreed job is found only through notifications or chat, and nobody can finish it, cancel it or report a problem on it | 24-40 | 7.2 |
| UX-03 | After "Claim" or "Confirm" the screen does not change, and a second tap undoes the agreement | 4-8 | 3.5 |

**P1, before the commercial launch** (34)

| ID | Finding | Hours | Chapter |
|---|---|---|---|
| BE-06 (UX-24) | Sign Out leads to an address that does not exist, and the driver stays signed in | 1-2 | 3.6 |
| BE-16 (UX-10) | Places are free text: Greek and many local names are not recognised, and a price limit without legal basis depends on them | 8-16 | 3.3 |
| BE-17 (UX-56, UX-57) | The admin area cannot run the marketplace | 40-70 | 8.3 |
| BE-18 (UX-54) | Prices shown, prices charged and features sold do not match, and the beta switch has no effect | 4-8 | 8.1 |
| FE-03 (UX-13) | Failures are swallowed: 23 of 39 writes and 72 of 73 reads on the screens never look at the result | 10-16 | 9.5 |
| FE-04 (UX-37) | Without a signal the app breaks instead of waiting, and texts already written are lost | 8-14 | 9.1 |
| FE-13 (UX-43) | Dates, times and amounts are written by hand in 36 places, in English, without the Cyprus time zone | 4-7 | 10.1 |
| FE-14 (UX-40) | No language layer: 1,245 texts are written directly into 96 files | 30-50 | 10.1 |
| FE-19 (UX-49) | Five addresses used in the code do not exist, and three finished pages have no link | 2-4 | 6.3 |
| UX-04 | Important steps happen on one tap, without a question and without showing the terms | 8-14 | 3.6 |
| UX-05 | The first screen is an empty social wall, not a tool for the next trip | 24-40 | 7.1 |
| UX-06 | The posting form opens on the wrong tab, hides its error message above the screen, starts with 1 seat and gives no confirmation | 10-16 | 7.1 |
| UX-07 | No saved routes and no repeat posting: the 10 to 15 second target cannot be reached today | 16-28 | 7.1 |
| UX-08 | A transfer job cannot be described properly: only 4 of the 13 necessary facts have their own clear field | 24-40 | 7.3 |
| UX-11 | The list is made for browsing, not for matching: five unlabelled filters, no "fits your way" reason | 8-14 | 7.1 |
| UX-12 | Buttons that do nothing or lead to a dead end | 2-6 | 3.6 |
| UX-15 | The message box opens behind the bottom bar, and a refused message looks sent | 3-6 | 9.1 |
| UX-16 | Registration first says "Application Submitted" and then shows a raw database error | 2-4 | 3.1 |
| UX-17 | Two different registrations: the landing page leads to a light one, the full one is linked from nowhere, and car data is asked twice | 16-28 | 3.2 |
| UX-18 | The phone field refuses the number written in its own example | 1-3 | 3.2 |
| UX-20 | Login: no way back for a forgotten password, no message after a failed sign-in link, "Welcome Back" for newcomers | 4-8 | 7.8 |
| UX-21 | Verification: while waiting there is only a small label and no way to the status page, the promised times differ, a rejected driver is stuck, and car permit and insurance are never asked | 10-16 | 7.2 |
| UX-26 | There is no help inside the app, and no single contact address | 2-4 | 2 |
| UX-27 | Nothing warns or stops a driver who uses the app while driving | 2-5 | 9.2 |
| UX-28 | Text is too small: a third of it is 12 px or smaller, on the posting form two thirds | 12-20 | 5.5 |
| UX-29 | Contrast is too low on most pages | 4-8 | 5.3 |
| UX-30 | A third of the touch targets are too small for a thumb | 6-10 | 9.3 |
| UX-32 | The list of jobs is wider than the phone, and the bottom bar disappears below the screen | 1-3 | 9.1 |
| UX-38 | The app offers switches for phone and e-mail alerts that do not exist, and changes are lost silently | 2-5 | 8.2 |
| UX-42 | The words of the app are not the words of Cyprus drivers: leg, claim, handoff (with two meanings), seller, buyer, tenant | 4-8 | 10.4 |
| UX-48 | Screens that promise functions which do not exist should be hidden for the pilot | 3-6 | 8.2 |
| UX-53 | The landing page does not explain how it works, what it costs or who is behind it, and some of its promises are not true today | 12-20 | 7.7 |
| UX-55 | The approval screen approves without photos on one tap, cuts off the Reject button on the phone and keeps no history | 16-28 | 7.6 |
| UX-58 | A hotel booking promises a driver queue that does not exist | 1-2 | 8.3 |

**P2, high value** (14)

| ID | Finding | Hours | Chapter |
|---|---|---|---|
| FE-15 (UX-41) | The language of a driver is stored in three places with three different lists of choices | 2-4 | 10.1 |
| FE-21 (UX-34) | Names and announcements for screen readers and voice control are missing in the code | 6-12 | 9.4 |
| SEC-27 (UX-45) | Names and personal data go to outside services without need or notice | 3-5 | 8.2 |
| UX-14 | Going back from a job loses the list | 2-4 | 3.6 |
| UX-19 | The light sign-up shows Greek examples, accepts any phone number and can hang on "Saving..." | 1-3 | 3.2 |
| UX-23 | The number plate field refuses plates that drivers will type | 1-3 | 3.2 |
| UX-25 | Settings is a dead end without a licence record; name, phone and photo cannot be changed; saving the car fails silently | 10-16 | 8.2 |
| UX-31 | Only a dark theme | 12-24 | 5.3 |
| UX-33 | Large text on the phone breaks pages | 6-10 | 9.3 |
| UX-36 | On a slow line the posting page appears at once but ignores taps for 6.5 seconds | 6-12 | 9.1 |
| UX-39 | Alert texts miss what the driver needs: when, how much, who, what next | 6-10 | 3.5 |
| UX-44 | No logo, no app icon, no share picture | 16-30 | 5.4 |
| UX-46 | No shared building blocks: the blue main button exists in 36 versions | 24-40 | 4 |
| UX-50 | A trusted colleague can be added only by typing a 36-character technical number | 8-12 | 3.6 |

**P3, useful** (3)

| ID | Finding | Hours | Chapter |
|---|---|---|---|
| UX-35 | The phone setting "reduce motion" is ignored | 1-2 | 9.3 |
| UX-51 | "Page not found" and failure pages: English joke text, a way back that ends at the login, raw technical messages | 1-2 | 8.4 |
| UX-52 | On tablets and computers the driver app is a narrow phone column | 12-20 | 9.1 |

## 14. What could not be checked, and what is missing for it

| Not checked (**Needs access**) | What is needed |
|---|---|
| Real phones, sun, night in a car, screen readers (TalkBack, VoiceOver), voice control | Devices and a car |
| How long people need, whether they understand the words | Five drivers (chapter 12), native speakers |
| Sign-in with Google, confirmation e-mail, upload of photos, live updates, phone alerts | A test project. The alerts must be built first |
| The live site after the login | Not allowed in this audit. A separate test project (OPS-04) |
| The screens with hundreds of jobs and alerts | Realistic data ([11](11-PERFORMANCE.md)) |
| Exact list of taxi kinds, papers and forms of number plates | Road Transport Department |
| Whether the name and the mark are free | Search in the registers |
| Accounts, mailbox and settings | Your check: [20, list 0](20-LAUNCH-CHECKLIST.md) |
| The six outside sources (road signs, dark text, typing speed, Blacklane, US DOT, Cyprus Mail) | Seen only as search results. Open each once before you quote it |
