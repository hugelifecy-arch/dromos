# "Write or paste a job": exact rules for the developer

*Belongs to [15-AI-AUTOMATION.md](../15-AI-AUTOMATION.md), chapters 3, 5 and 7. State: 24 December 2026. A **Recommendation**, not part of the product. Only the reader ([15-reader.ts](15-reader.ts)), its places ([15-places.ts](15-places.ts)) and the form of a draft ([15-draft.schema.json](15-draft.schema.json)) exist, as a proof that was tested only on invented messages. Do not build before the test of 15, section 5.1.*

## 1. One text as data

The sentence of the brief, sent on Tuesday 12 January 2027: "Tomorrow 15:30 from Paphos to Larnaca Airport, returning empty, Mercedes V-Class, six seats." The proof gives (**Verified**):

```json
{ "version": 1, "readBy": "rules", "result": "job",
  "kind":        { "value": "empty_vehicle", "state": "read" },
  "origin":      { "value": "paphos",        "state": "check" },
  "destination": { "value": "LCA",           "state": "check" },
  "day":         { "value": "2027-01-13",    "state": "read" },
  "time":        { "value": "15:30",         "state": "read" },
  "timeMeaning": "free_from",
  "seats":       { "value": 6,               "state": "read" },
  "questions":   ["which_way_is_empty"] }
```

- **`state`:** "read" = clearly in the text. "check" = the driver must confirm it. "driver" = chosen or changed by the driver.
- **`questions`:** shown one at a time, answered with buttons. The schema lists the 14 allowed ones.
- **Places** are codes of the place list, never free text. **Times** are Cyprus time.
- **Mercedes V-Class** is not in the data. The car comes from the registered vehicle.

## 2. Unclear texts: 13 cases

| Case | What the app does |
|---|---|
| No day | "Today, tomorrow, other day?" It never fills in "today" by itself |
| "At 6" or "3:30" without a part of the day | Two buttons: 3:30 at night, 3:30 in the afternoon |
| "Tomorrow" or "tonight at 1", sent after midnight | Two buttons with weekday and date |
| "Cancelled" in any word form | "Is this job cancelled?" After "Yes" the page "My jobs" opens and nothing is published |
| Two sums in one text | Shows both and asks who pays which one to whom |
| Landing time, no pick-up time | "Lands 17:35. Pick-up when?" |
| "Paphos" and a flight number | "Town or airport?" |
| Unknown hotel or village | The place list opens. The words go to the hidden block |
| Two trips in one text | "We found two trips. Start with the first?" |
| More than 8 people | "One taxi takes up to 8. Make two jobs?" |
| The time has passed | Asks for the day again |
| The same job again | "You published this at 14:05. Is it a second car?" (`copy_no` 2 in the planned table) |
| No signal | Reading works. Publishing waits and is sent once (same `publish_request_id`) |

**Around these cases:**

- The original text stays visible next to the fields, and the words that were used are marked.
- After "No, it is not cancelled" the filled form opens.
- If the server refuses the job, the filled form comes back with the reason. Nothing is lost.
- If the user does not tap "Publish", the draft stays in the phone for 24 hours and is then deleted.

## 3. What must be complete before "Publish"

| Kind | Needed | Money |
|---|---|---|
| `empty_vehicle` | From, to, day, time from which the car is free, seats | None, the schema refuses it |
| `return_wanted` | Place now, wanted destination, day, time, seats | None, the schema refuses it |
| `passenger_job` | Route, day, time, people, who collects the fare, amount between the two drivers, "My customer agrees" | Two separate amounts |
| `cover_request` | The same. The booking number is optional | Normal case: 0 between the two |
| `fleet_job` | The same, plus the company. Only after the commercial launch | By contract inside the fleet |

The base area counts too, and only the server decides it. Until the lawyer has answered, a driver sees only passenger jobs that start in the base area of their own taxi. One exception: jobs from an airport that end in this area ([10, chapter 2](../10-COMPLIANCE.md)).

**How the draft fits the planned tables** ([07-target-model.sql](07-target-model.sql)):

| Draft | Table and column |
|---|---|
| `kind`, `seats`, `bags`, `childSeats` | `listings`: `kind`, `seats`, `bags`, `child_seats` |
| `origin`, `destination` | `listings`: place, district and airport, looked up in the place list |
| `day`, `time`, `timeMeaning` | `listings.window_start`. After "flight lands" the app adds the usual wait, and the user can change it |
| `fare` | `fare_kind`, `fare_eur`, `fare_collected_by` |
| `between` | `between_eur`, `between_payer`, `between_due_days` |
| `private` | `listing_private`, which other drivers never see before the agreement |
| Not in the text, comes from the form | `window_end`, `duration_min`, `accessible_car`, `customer_agrees_at` |

The booking number belongs to the hidden part: other drivers must not see it before the agreement ([05, section 3.4](../05-UI-UX-AUDIT.md)). In the new model it stands in the table with the passenger details, `listing_private`, not in the list.

## 4. How the schema was tested (Verified)

- 176 drafts that the proof made from the test messages: all pass.
- One example of each of the five kinds: all pass.
- Ten wrong examples: all are refused.
  - Money: an empty car with a price, a wish for a return with a fare, a negative amount.
  - Values: 12 passengers, the time 25:10, a day written as the number 400, a kind outside the list.
  - Form: an unknown extra field, "no job" but with a place, a phone number inside a place name.

## 5. What is kept, and for how long

| Data | Where | How long |
|---|---|---|
| Pasted text | Only in the phone, never sent | Until "Publish", at most 24 hours |
| Draft that was not published | Only in the phone | 24 hours |
| Fields of the job | Database, like every job | [10, chapter 9](../10-COMPLIANCE.md) |
| Hidden block: name, phone, flight, exact address | Database. Only the job giver and, from the agreement on, the driver of the job | Hidden 24 hours after the trip, deleted after 30 days, later only in an open dispute |
| Count of corrections, without text | Database | 90 days, then only totals |

## 6. Tests and watching

- **Automatic tests at every change** of rules, places, model or instruction: the 60 open messages, about 30 hard cases, the 83 sentences of the [test results, chapter 6](15-TEST-RESULTS.md), and 4,000 messages mixed by a script. This script must still be written.
- **Hard cases** to write first: cancellations in every word form, times without a part of the day, texts sent after midnight, both airports, two sums.
- **Log:** hour, version of the reader, language, length group, state of each field, corrected yes or no, published yes or no. Never the text, a name or a number.
- **Alarm:** in one week at least 3 drafts, and more than 5 percent, had a route, day or time that looked certain and was corrected.
- **Off-switch:** one each for reader, model and voice, working within a minute. The form goes on without them.
- **Known weak point:** "Limassol to Paphos airport ... becomes Larnaca airport" is read as the town of Larnaca, without a question.

## 7. If a language model is added later

Only after its gate ([15, section 3.4](../15-AI-AUTOMATION.md)) and after AI-02 to AI-05 are repaired.

- **Send** the local date, time and weekday in Cyprus, not world time. Remove names and numbers first, as far as possible, and still treat the text as personal data.
- **Accept** only answers that pass the schema, and only place codes from our list. Refuse a day in the past, or further ahead than the form allows.
- **Leave enough room** for the answer, and check why the answer stopped. Newer models think first, and the same text counts about 30 percent more tokens.
- **Time limit 8 seconds** (BE-36). When the model fails, the form stays as the rules filled it.
- **Limits:** 20 texts for each driver and day, 5 euros a month for all, set at the provider and counted in the app. E-mail at 80 percent, off at 100.
- **Say it:** "This draft was made by software, please check it."
- **Every month:** is the model that answers the one we ordered, and has its maker named an end date? Check 30 fresh messages by hand.
- **Before the first text is sent:** contract with the provider, processing in the EU, an entry in the privacy notice.
