# Every page of Dromos today, one by one

*Belongs to [05-UI-UX-AUDIT.md](../05-UI-UX-AUDIT.md), chapters 3.6, 6 and 8. For the person who repairs or replaces a page.*

*State: commit 4684151, 24 December 2026. What stands here about today is **Verified** in a local copy with invented data, unless marked. "Change" is a **Recommendation**. "Repaired copy" means: the blocking faults were closed there, to see the screens behind them.*

*"Small touch areas" are buttons, links and fields under 44 px on a phone 390 px wide, counted by a script. "Small text" is the share of characters with 12 px or less. A number such as 7.1 is a chapter of document 05. The labels of the pages are those of [04, chapter 6](../04-FEATURE-INVENTORY.md). Many pages labelled "Broken" have one common cause: 38 of 219 database calls in the code cannot work on the production structure (BE-21).*

## 1. A driver's first hour with Dromos today

The driver is invented. What the app does was seen in the copy or read in the code.

1. A driver, 55, waits at Larnaca Airport in August. A colleague has sent the link in a WhatsApp group. There is no picture and no logo (UX-44).
2. The page opens with a Greek headline over four lines. Everything below it is English. They tap "Get Started" and read "Welcome Back". They have never been here before (UX-20).
3. They find "Sign Up" in small type, type an e-mail address and a password, and wait for a confirmation e-mail. If the link in it fails, the login page says nothing.
4. The next page asks for a phone number and shows a number from Greece as the example (UX-19). It also asks for a "Short Bio".
5. The app opens with "What's on your mind?" and "No posts yet. Be the first to share something with the community!" (UX-05).
6. They tap "Legs". The page is wider than the phone, and the bar at the bottom is gone until they swipe up (UX-32). It says "No legs available matching your filters". That is not true: jobs exist, but the page cannot load them (BE-02, FE-03).
7. They want to offer their empty way back. The plus button opens "Feed Post". The right form is behind the second tab. They type both places, pick day and hour from the wheel of the phone, and guess a price.
8. The price is refused. The message appears above the visible part of the screen. For the driver the button does nothing (UX-06).
9. The second try works. The app jumps to the empty wall. No "published", no way to see, change or take back the entry (UX-02).
10. To be checked, they fill in 11 fields on a page called "Driver verification" and are asked to send two photos by e-mail (LEG-08). When they come back to look at the state, the link is gone (UX-21).
11. They tap "Sign Out". "Page not found." They are still signed in (BE-06).

## 2. Everything in the way

**Unnecessary taps and typing**

| Where | What | What the change saves |
|---|---|---|
| Plus button | Opens "Feed Post", the driver must choose the second tab (UX-06) | 1 tap on every posting |
| Posting | Both places are typed again every time (UX-07) | 23 characters |
| Posting | Asks for seats and suitcases, although the car is known | 4 taps |
| Posting | Date wheel for "in half an hour" | 4 to 10 touches |
| Job list | "Claim" on the card opens a page with a second "Claim" | 1 tap and one page |
| Registration | Plate, make, model and colour asked twice, and a bio that nobody reads (UX-17) | 5 fields |
| Agreed job | Found only through alerts or chat (UX-02) | 2 to 4 taps each time |
| Alert settings | "Save" at the end of a long page (UX-38) | 1 tap, and no lost changes |

**Confusing words and instructions**

- "Welcome Back" for a new driver.
- "+357 followed by 8 digits", but typing +357 is refused (UX-18).
- "Flexible time (date only)", but the hour is required.
- "Confirm Handoff" (agree on the job) and "Hand off to a colleague" (pass it on): the same word for two things.
- "Asking Price": does the driver get it or pay it?
- "Fare included": the driver collects the money of the passenger and pays the colleague. The card does not say so.
- "exceeds the legal ceiling of €49.05 (90% of regulated meter €54.50)": figures from placeholder tariffs, in legal language (LEG-02).
- "[Hidden until handoff confirmed]" in square brackets.
- "Driver verification data not found. Please complete your profile setup." with only a button back (UX-25).
- "UUID of a verified driver" (UX-50).
- "TAXISnet" on the tax page is a system of Greece, not of Cyprus (LEG-11).

**Dead ends**

- Sign Out, the back arrow of the demand map and the link in the WhatsApp message end at "Page not found" (BE-06, FE-19).
- "Edit", "Message Seller" and "Pro features" do nothing (UX-12).
- "Message" on the page of a colleague opens an empty list.
- "Upgrade to Plus" does nothing (BE-18).
- A refused application: the page only names an e-mail address for the next steps (UX-21).
- Settings without a licence record: one sentence (UX-25).
- Hotel settings: "Loading..." for ever.
- "Page not found" for a visitor: "Back to Feed" ends at the login (UX-51).

**Missing confirmations**

- After publishing, cancelling, taking and confirming, the screen does not say what happened (UX-03).
- Before taking, cancelling, refusing, deleting a post, a vehicle or a hotel member, and before approving a driver, nobody asks (UX-04).
- After saving alert settings without a connection: nothing (UX-38).
- After sending an application the form disappears. The only trace is a small yellow label in the profile.
- After the approval: no message (UX-21).

## 3. Links: today, and in the new page map

43 pages exist. The place that leads to each of them: [04, chapter 6](../04-FEATURE-INVENTORY.md).

| No page links to it | Reachable only sometimes |
|---|---|
| `/auth/register` (only in the list for search engines) | `/app/profile/verification`: not while an application is waiting |
| `/app/corporate` | `/app/notifications/preferences`: only through Settings, which closes for drivers without a licence record |
| `/app/fleet` | `/app/handoff/[legId]`: only from an agreed job, whose page does not open today |
| `/admin` and with it the whole office | `/app/flights/suggestions`: only from Flights |
| `/concierge`, `/concierge/new`, `/concierge/settings` | `/app/earnings/tax`: only from Earnings |
| `/concierge/embed/[slug]` (made to stand on the websites of hotels) | |

| Link that leads nowhere | Where it stands |
|---|---|
| `/auth/logout` | `profile/page.tsx:184`, `settings/page.tsx:257` (BE-06) |
| `/app` | Back arrow, `heatmap/page.tsx:183` |
| `/api/settings/vehicle`, button "Save Vehicle" | `settings/client.tsx:52` (QA-12) |
| `/api/settings/preferences`, no button calls it | `settings/client.tsx:80` |
| `/app/rides/<number>` | WhatsApp message, `whatsapp/replies.ts:163` |
| `/apple-touch-icon.png`, `/icon-192.png`, `/icon-512.png`, `/favicon.ico`, `/og-image.png` | `layout.tsx`, `manifest.json` (UX-44) |
| `/privacy`, `/terms` | No page links to them and they do not exist, although every visitor expects them (LEG-06) |

**Where the pages go in the new map (6.4)**

| Today | New |
|---|---|
| Feed, "Feed Post" | Gone for the pilot |
| Legs, job page | Jobs |
| Post a Leg | New, two forms |
| Messages, alerts | Inside "My trips". A bell on Home for the rest |
| Earnings | "My trips", tab Past, with the sum of the month |
| Verification, settings, trusted colleagues, alert settings | Profile |

## 4. Every page

### 4.1 Public pages and entrance

**`/` Landing page. Needs improvement**
- *Purpose:* make a licensed driver join.
- *Today:* Greek headline over four lines, "Going back empty? Sell the leg.", two buttons, six cards. 2,374 px high on the phone. 2 of 5 touch areas are small. At 200% text "Sign In" is cut.
- *Problems:* both buttons lead to "Welcome Back". No example, no steps, no contact, no company, no legal links (UX-53). The card "Licensed Drivers Only" says "verified before activation". That sentence may stand there only when the licence check is complete (details delivered privately). The card "Airport Queue" suggests official places (LEG-07). The card "Fleet Board" advertises a function that is "inactive during beta". The last headline, "Φτιαγμένο για Κύπριους οδηγούς ταξί", speaks only to drivers who are Cypriots.
- *Change:* first week: the airport card and the fleet card go, the sentence about the check is corrected. Later the page of 7.7.

How the page answers the points of the brief. The texts: [14-WEBSITE-TEXTS.md](14-WEBSITE-TEXTS.md), explained in [14, chapter 11](../14-GROWTH-STRATEGY.md).

| Point | Today | Change |
|---|---|---|
| Homepage | One long page, only "Pricing" and "Sign In" in the menu | 7.7 |
| Value proposition | In the Greek headline, not explained afterwards | Question, answer and button without scrolling |
| Headline | "Γέμισε το άδειο ταξί σου στον δρόμο της επιστροφής." Good meaning, too long for a phone. The second line is in another language | Two short lines in one language |
| Calls to action | "Get Started", "View Pricing", "Create Free Account", "Sign In": four words, two targets | One main button, one second button |
| What Dromos does | Partly, in the headline | Three steps |
| Who it is for | In a grey sentence | First screen |
| How drivers earn | "You set the price, you keep it" | The example with "you keep" and "you give". No sum promised |
| Fuel | "instead of burning fuel for nothing" | The honest sentence: the fuel is the same, but on the way home a customer pays for it. A calculator with the driver's own numbers |
| Why it can be trusted | "Verified before activation", without saying what is checked | The list of checked papers, as soon as the check is complete |
| Better than informal agreements | Not mentioned | "Why not just the group chat?" |
| How to register | Not explained | "You need: phone, licence, road use licence, insurance." Promise a number of minutes only after the test with drivers |
| What it costs | "Free During Beta" in the last card, percentages on the price page | One sentence next to the button |
| Price page | Contradicts the landing page (BE-18) | One sentence during the pilot |
| From visitor to member | 9 screens and 31 taps until the papers are sent | Phone number on the first screen, 3 screens to look around |
| Questions and answers | None | Fifteen short answers, open on tap |
| Contact | None | WhatsApp and phone in the first screen and at the end. One common domain for site and mail (OPS-12). Your check: [20, list 0](../20-LAUNCH-CHECKLIST.md) |
| Company | Only "© Dromos" | Name, town, registration number, a person (**Needs access:** these data come from you) |
| Legal pages | None | Terms and privacy, linked on each public page ([10, chapter 10](../10-COMPLIANCE.md)) |

**`/pricing` Prices. Needs improvement**
- *Purpose:* say what it costs.
- *Today:* Greek title, English cards Free, Plus 4.99 €, Pro. Small text 7%.
- *Problems:* "no commission games" above 15%, 8% and 3% commission. Sells the verified badge (SEC-25) and a better place in the list. All buttons lead to the login (BE-18).
- *Change:* one sentence: "Dromos is free today. We tell you the price 30 days before it starts." Later one price in one line, without a table of plans ([13](../13-MONETIZATION.md)).

**`/privacy`, `/terms` and company page. Missing**
- *Purpose:* tell every visitor who runs Dromos, which rules apply and what happens with personal data.
- *Today:* "Page not found" (LEG-06).
- *Change:* a short summary in plain words at the top of each page, the full text below, date and version, three languages.

**`/auth/login` Sign in. Needs improvement**
- *Purpose:* let a member in, start a new driver.
- *Today:* "Welcome Back", Google first, then e-mail and password. "Sign Up" in small type. 1 of 6 touch areas is small. The form stands in the middle, the thumb reaches it well.
- *Problems:* wrong heading for newcomers, no way back for a forgotten password, no message after a failed link (UX-20). System messages in English.
- *Change:* 7.8, one way for new and old members.

**`/auth/register` Full registration. Broken**
- *Purpose:* account, licence and car in three steps.
- *Today:* clean steps "1 Basic Info, 2 Licence, 3 Vehicle". 1 of 9 touch areas is small. At 200% text "Next" is cut.
- *Problems:* linked from nowhere (UX-17), the phone field refuses its own example (UX-18). First "success", then a database error (UX-16), and the photos are lost with it. In our reading two of the taxi kinds do not exist in the law (LEG-05).
- *Change:* its photo step is the best part of today's registration. Use it again for stage 2, remove the rest.

**`/auth/onboarding` Short profile form. Needs improvement**
- *Purpose:* complete the profile after the first login.
- *Today:* name, phone with an example from Greece, "Short Bio", a tick "I'm a licensed Cyprus taxi driver" that opens four fields for the car.
- *Problems:* any text is accepted as a phone number, "Saving..." without an end when the login has run out (UX-19). Asks for the car, and the next form asks again.
- *Change:* remove, stage 1 replaces it.

### 4.2 Driver app

**`/app/feed` Feed, the first page. Needs improvement**
- *Purpose today:* a social wall. *Purpose tomorrow:* Home.
- *Today:* word "Dromos", four icons without words, "What's on your mind?", six topic buttons, "No posts yet". 10 of 16 touch areas are small, small text 40%.
- *Problems:* no state, no next trip, no job (UX-05). Deleting a post works on one tap (UX-04). The folded paper means "demand map", which nobody can know.
- *Change:* 7.1.

**`/app/rides` Job list. Broken**
- *Purpose:* find work.
- *Today:* title "Available Legs", five fields without names, then "No legs available matching your filters". In the repaired copy three clean cards.
- *Problems:* cannot load (BE-02), and the failure looks like "nothing there" (FE-03). 66 to 177 px wider than the phone, the bottom bar is out of sight when the page opens (UX-32). Places only as exact Latin text (BE-16). A "Claim" button on the driver's own entry. Child seat missing on the card (UX-08).
- *Change:* 7.1.

**`/app/ride/[id]` Job page. Broken**
- *Purpose:* decide and agree.
- *Today:* "Page not found" for every job (BE-02). In the repaired copy: the words Origin and Destination without places, and 06:00 instead of 09:00 (DB-14). "Asking Price", and four lines of price law in 10 px. Then "Message Seller" without a function, and "Claim This Leg".
- *Problems:* no answer after a tap (BE-01, UX-03), no summary (UX-04), going back loses the list (UX-14). After the agreement the job giver has no button (UX-02).
- *Change:* 7.2.

**`/app/post` Posting. Needs improvement**
- *Purpose:* offer an empty car or a job.
- *Today:* "Create" with two tabs, the social one first. The form is 1,070 px high, 7 of 15 touch areas are small, small text 67%.
- *Problems:* UX-06, UX-07, UX-08, LEG-02, BE-16, FE-04.
- *Change:* two forms, 7.1 and 7.3.

**`/app/messages` Conversations. Broken**
- *Purpose:* all chats.
- *Today:* always "No messages yet" (BE-03). "Conversations start automatically when a leg is claimed."
- *Change:* a chat belongs to a trip, so the list stands inside "My trips". A failure is shown as a failure.

**`/app/messages/[id]` Chat. Broken**
- *Purpose:* talk with the colleague of one job.
- *Today:* "Page not found" (BE-03). In the repaired copy a usable chat with ready sentences in English and price offers.
- *Problems:* the text box lies behind the bottom bar, "Send" is cut (UX-15). A price offer after the agreement confuses: the amount is fixed when both have said yes.
- *Change:* ready sentences in the language of the reader ("Έρχομαι σε 10 λεπτά"), "Call" on top, no price offers after the agreement.

**`/app/notifications` Alerts. Fully functional**
- *Purpose:* see what happened while the phone was in the pocket.
- *Today:* a list with emoji, title, one cut line, time in 10 px. Small text 84%, the highest value of all pages. 33 touch areas, 2,554 px high with 27 alerts.
- *Problems:* UX-39. Opening an alert does not mark it as read, only "Mark all read" does. Two small answer buttons of a hand-over stand 6 px apart (UX-30).
- *Change:* one line per trip with the latest state, answer buttons 48 px high and apart.

**`/app/notifications/preferences` Alert settings. Partially functional**
- *Purpose:* decide what may ring, and when it must be quiet.
- *Today:* eight switches, reminder time, quiet hours, "Save" at the end. 11 of 18 touch areas are small.
- *Problems:* switches for alerts that do not exist (UX-38), nobody reads the settings (BE-13). The switches have no name for a screen reader (FE-21).
- *Change:* three questions: "Jobs that fit my way", "My trips" (always on), "Quiet hours". Stored at once.

**`/app/profile` Profile. Needs improvement**
- *Purpose:* show who I am, and lead to papers, car and settings.
- *Today:* big picture circle, name, a small yellow "Pending Verification", "paphos District" with a small p. Then Sold, Bought, Followers, Following, "Pro features coming soon", six links, "Sign Out".
- *Problems:* BE-06, UX-12, UX-21. Follower numbers say nothing about a colleague. Without a photo the name goes to an outside picture service (SEC-27).
- *Change:* photo, name, state of the papers, number of finished trips. Then: papers, car, routes, colleagues, alerts, language, day and night, help, sign out.

**`/app/profile/verification` Papers. Needs improvement**
- *Purpose:* send the papers and see how far the check is.
- *Today:* a form with 11 fields, 12 of 18 touch areas small, small text 56%. While waiting a yellow box, after approval a green one, after a refusal a red one with the reason.
- *Problems:* UX-21, LEG-05, LEG-08, UX-23.
- *Change:* 7.2.

**`/app/profile/trusted-drivers` Own colleagues. Needs improvement**
- *Purpose:* a short list of colleagues who may get a job first or take one over.
- *Today:* Greek title "Έμπιστοι συνάδελφοι", English text, a field "UUID of a verified driver". The page says that search by phone will come later.
- *Problems:* everybody must be added with a technical number of 36 characters (UX-50).
- *Change:* add by phone number, by QR code or after a trip.

**`/app/handoff/[legId]` Pass a job on. Broken**
- *Purpose:* give an agreed job to a colleague in time of need.
- *Today:* Greek title "Συνάδελφος", good route picture, price with a map pin as icon. The sentence "They keep the passenger; the fare stays with you (settle off-platform)" and a Greek example text.
- *Problems:* refused at both ends (BE-29), mixed languages, the sentence about the money is hard to understand.
- *Change:* a button inside "I have a problem": "Pass it to a colleague", with one clear sentence about who gets the money.

**`/app/driver/[id]` Page of a colleague. Partially functional**
- *Purpose:* decide whether I give this colleague my passenger.
- *Today:* picture, Sold, Bought, Followers, "Follow", "Message", posts.
- *Problems:* "Message" ends in an empty list (UX-12). What a driver wants to know is missing.
- *Change:* papers checked, car, seats, languages, finished trips. "Call" when a job is agreed.

**`/app/drivers` Find drivers. Broken**
- *Purpose:* find a colleague by name or district.
- *Today:* search field, six district buttons, always "No drivers found" (BE-32). Kyrenia is offered as a district (LEG-28). 9 of 14 touch areas are small.
- *Change:* off for the pilot. Later: colleagues with checked papers in my area.

**`/app/earnings` Money. Broken**
- *Purpose:* see what I earned and with whom.
- *Today:* four tiles, "Commission Rate 15%", history with "Ride Payment". Half of the touch areas are small, small text 61%.
- *Problems:* shows a commission that does not exist, has no records (BE-34), no route, no colleague.
- *Change:* sum of the month and list in "My trips", tab Past.

**`/app/earnings/tax` Tax export. Partially functional**
- *Purpose:* give the figures of a quarter to the accountant.
- *Today:* year and quarter (always opens on Q1), "File your return via TAXISnet", social insurance 16.6%, GESY 4%, VAT 19%, CSV and XML. Small text 77%.
- *Problems:* in our reading wrong rates, and a tax system of Greece (LEG-11), no data (BE-34).
- *Change:* off. Later a simple list of trips for the accountant.

**`/app/settings` Settings. Broken**
- *Purpose:* change car, area, language and account.
- *Today:* without a licence record one sentence and a button back. For an approved driver: licence, car, preferred areas ("Coming soon"), language (switched off, with Turkish), alerts, account. 11 of 19 touch areas are small.
- *Problems:* a dead end for new drivers (UX-25), nothing is stored (QA-12), language without a function (FE-15).
- *Change:* part of the profile.

**`/app/airport` Airport queue. Broken**
- *Purpose:* show drivers their place in a line at the airport.
- *Today:* tabs LCA and PFO, "Join Larnaca Queue", "Queue is empty. Be the first driver at Larnaca Airport". Joining fails without a word.
- *Problems:* looks like the official line (LEG-07).
- *Change:* remove. Later perhaps a note "I am free near the airport from 14:00", without order, number or price ([07, chapter 10.4](../07-BACKEND-AUDIT.md)).

**`/app/flights` and `/app/flights/suggestions` Flights. Broken**
- *Purpose:* follow the flight of a passenger, and get a way home that fits a flight.
- *Today:* a form to follow a flight, "No flights tracked", "No suggestions yet".
- *Problems:* no flight service is connected, the times are invented from the flight number (BE-14), a suggestion can never appear (BE-24). Deleting a flight works without a question.
- *Change:* both off. The flight number belongs in the job (7.3).

**`/app/heatmap` Demand map. Broken**
- *Purpose:* show where passengers are dropped most often.
- *Today:* always "No drop activity in this area in the last 30 days." In truth the page fails (BE-26). The back arrow leads to "Page not found".
- *Change:* off. A picture of demand needs months of real trips.

**`/app/fleet` Vehicles. Needs improvement**
- *Purpose:* keep the list of my vehicles.
- *Today:* a good short list, three icons without words. No link leads here. 4 of 9 touch areas are small, small text 69%.
- *Problems:* changing the car in use switches it off (QA-12), deleting works without a question (UX-04).
- *Change:* "My car" in the profile. A fleet later ([19](../19-FEATURE-BACKLOG.md)).

**`/app/corporate` Company account. Broken**
- *Purpose:* let a company pay the rides of its staff.
- *Today:* "No Corporate Account" and four promises such as "Monthly allowance per employee". No back arrow, no link leads here.
- *Change:* off (UX-48). Later a simple account for companies that give jobs (BIZ-01).

**`/app/upgrade` Plans. Existing but inactive**
- *Purpose:* sell a paid plan.
- *Today:* Monthly, Yearly, "Card (Stripe)", "JCC · Κύπρος", plans with commission. The button does nothing that a driver can see (BE-18).
- *Change:* off, until there is one price and the payment works ([13](../13-MONETIZATION.md)).

### 4.3 Office (administrator area)

On the computer the office has a proper menu at the left side. On the phone the menu shows five of eight entries and scrolls sideways, its labels have 10 px, and "Back to App" is missing.

**`/admin` Overview. Needs improvement**
- *Purpose:* show what needs attention.
- *Today:* one number per row on the phone: users, rides, bookings, subscribers. "1 Pending Verifications".
- *Problems:* rides and bookings are counted in old tables (BE-35). The number of waiting drivers is right, but the list behind it is empty (BE-08).
- *Change:* first what needs a hand: papers that wait (with their age), jobs without a driver that start within two hours, reported problems, failed messages. Below: four numbers of the week.

**`/admin/verifications` Approvals. Broken**
- *Purpose:* check papers and decide who may work.
- *Today:* "No pending verifications. All caught up!" although one driver waits (BE-08). In the repaired copy a card with text and small links "Front" and "Back".
- *Problems:* approves on one tap, "Reject" is cut on the phone, no history (UX-55, SEC-30).
- *Change:* 7.6.

**`/admin/users` People. Partially functional**
- *Purpose:* find a member, put an account on hold.
- *Today:* a table with name and role, more columns outside the picture. Drivers without approval are called "Passenger". Dates with the month first. 17 contrast faults.
- *Change:* cards on the phone, search by phone number and plate. Four states: "looking", "papers sent", "approved", "on hold". One action: "put on hold" with reason and end date (BE-17).

**`/admin/rides` Rides. Broken**
- *Purpose:* watch the jobs and step in when something goes wrong.
- *Today:* filters and an empty list from the old table `rides` (BE-17).
- *Change:* "All jobs and free taxis".

**`/admin/reports` Reports about content. Broken**
- *Purpose:* handle complaints.
- *Today:* filters, "No reports". No page of the driver app can send one. "Take Action" only changes a word (BE-17).
- *Change:* "Problems" from trips: who, which trip, what, answer to both.

**`/admin/subscriptions` Subscriptions. Broken**
- *Purpose:* see who pays.
- *Today:* always 0, dates with the month first (BE-17).
- *Change:* hide until there is a pass to sell.

**`/admin/analytics` Figures. Needs improvement**
- *Purpose:* show whether the marketplace works.
- *Today:* seven tiles, "Platform Revenue 0.00 €", a chart of new users. Small text 81%.
- *Change:* the figures of the pilot ([07, chapters 12.6 and 12.7](../07-BACKEND-AUDIT.md)).

**`/admin/tenants`, `/admin/tenants/[id]` Hotels. Broken. `/admin/tenants/new` Form for a new hotel. Needs improvement**
- *Purpose:* create hotels and the accounts of their staff.
- *Today:* "No tenants yet" even when a hotel exists, its page is "Page not found" (BE-17). The form asks for a "Slug" and "Concierge desk seats". In the repaired copy a member is removed without a question.
- *Change:* off together with the hotel area. Later the word "Hotel" instead of "Tenant", and the web address made by the system.

### 4.4 Hotel area

**`/concierge` Bookings. Broken**
- *Purpose:* show a hotel its booked transfers.
- *Today:* for visitors "Sign in required". For staff of a hotel: "Interested in Dromos Concierge? Your account isn't linked to a tenant yet" (UX-58). The header wraps into two lines.
- *Change:* off.

**`/concierge/new` New booking. Broken**
- *Purpose:* let the reception book a transfer for a guest.
- *Today:* the whole form appears before the sign-in, sending it is refused. Example texts are cut. 5 of 16 touch areas are small, small text 62%. In the repaired copy the page says "The guest trip is in the driver queue", which is not true (UX-58).
- *Change:* off. If it returns: sign in first, one column, flight number, number of suitcases, and a true state "a driver has taken it".

**`/concierge/settings` Settings of the hotel. Broken**
- *Purpose:* name, colours and staff of the hotel.
- *Today:* "Loading..." for ever.
- *Change:* off.

**`/concierge/embed/[slug]` Price box for hotel websites. Broken**
- *Purpose:* show a price on the website of a hotel.
- *Today:* "Quote your transfer", then "This widget is not configured." The line below says "All fares anchored to the Cyprus Ministry of Transport tariff", while the tariffs in the system are placeholders (LEG-16). Small text 82%.
- *Change:* off.

### 4.5 When something goes wrong

**Page not found**
- *Purpose:* say that an address does not exist, and lead back.
- *Today:* "This route doesn't exist. Maybe the leg was already taken." "Back to Feed". For a visitor the button ends at the login. It appears today for every job, every chat, Sign Out and the WhatsApp link (UX-51).
- *Change:* "We cannot find this page." "Home" and "Help" for members, "Start page" for visitors. For a job: "This job is no longer there", with other jobs below.

**Failure page of the site and of the app**
- *Purpose:* help after a technical fault.
- *Today:* "Something went wrong", "Try Again". Inside the app the page prints the technical message (SEC-26). When one file arrived too late, "Try Again" helped in 0 of 11 cases, loading the page again in 11 of 11. In 12 of 27 cases there was no failure page at all: the page stayed visible, but no button reacted (FE-07).
- *Change:* the page loads itself again once, without a tap. If that does not help: "No connection, or a fault on our side. Your entries are saved.", one button that loads the page again, help. "Your entries are saved" may stand there only when it is true ([06, chapter 11.3](../06-FRONTEND-AUDIT.md)).

**Loading.** The driver app shows grey shapes while a page loads: eight main pages have their own, the others share one. Good. The office, the hotel area and the entrance pages show nothing or "Loading...".
