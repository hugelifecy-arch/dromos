# Appendix to 08: every table, today and in the recommended model

*Belongs to [08-DATABASE-AUDIT.md](../08-DATABASE-AUDIT.md), chapters 3, 4, 6, 10 and 15. A reference for the developer: which tables exist, what is wrong with each one, what we recommend, and how the new tables hang together.*

*Structure of the live database, read on 24 December 2026. The pictures were made by a program from a copy of this structure and compared with it: no difference. Who may read what is not part of this file.*

**Everything that can be counted today (Verified).** 41 tables, 40 own ones and one of the map extension, with 462 columns. 66 links, 21 of them without an index. 57 checks on values and 22 fixed lists. 17 triggers, one of them on the sign-in table, and 13 own functions. 98 access rules, 92 on tables and 6 on files.

## How to read this file

- **A line in a picture** reads: "one row above can have none, one or many rows below". The words in brackets say what happens to the lower row when the upper one is deleted: it is deleted with it, only the link is emptied, or the deletion is refused ("blocks deletion").
- **Large tables of today** show only their most important columns. `auth_users` is the sign-in table of Supabase.
- **Rows** is the number of rows in production on 24 December 2026.
- **Code** shows two numbers: how many source files use the table directly, and at how many places the code writes to it. **Verified** by a search for every table name in `src`, tests excluded.
- **Decision** is our **Recommendation** for the app that opens for members.
- The text, proof and solution of each finding are in the [register](../FINDINGS-REGISTER.md).

| Part | Content |
|---|---|
| 1 to 7 | The 41 tables of today, in seven groups: picture, then table by table |
| 8 | What the code uses, but production does not have |
| 9 | Status lists of today |
| 10 | The 19 indexes that can go |
| 11 | The recommended model: three pictures and the list of 25 new tables |

## 1. People and trust

```mermaid
erDiagram
  profiles ||--o| admin_users : "user_id (deleted with it)"
  auth_users ||--o| driver_verification : "user_id (deleted with it)"
  profiles ||--o| notification_preferences : "user_id (deleted with it)"
  profiles ||--o{ notifications : "user_id (deleted with it)"
  auth_users ||--o| profiles : "id (deleted with it)"
  auth_users ||--o{ trusted_driver_links : "owner_id (deleted with it)"
  auth_users ||--o{ trusted_driver_links : "trusted_id (deleted with it)"
  profiles ||--o{ vehicles : "owner_id (deleted with it)"
  profiles {
    uuid id PK, FK
    text email
    text full_name
    text phone
    boolean is_driver
    boolean is_verified
    numeric_3_2 rating_avg
    integer rating_count
    text car_plate
  }
  admin_users {
    uuid user_id PK, FK
    text role
    timestamptz created_at
  }
  driver_verification {
    uuid id PK
    uuid user_id FK
    text licence_number
    licence_district licence_district
    taxi_type_enum taxi_type
    text vehicle_plate
    verification_status verification_status
    text verified_by
  }
  vehicles {
    uuid id PK
    uuid owner_id FK
    text make
    text model
    text plate
    integer seats
    boolean is_active
  }
  trusted_driver_links {
    uuid owner_id PK, FK
    uuid trusted_id PK, FK
    timestamptz established_at
  }
  notifications {
    uuid id PK
    uuid user_id FK
    text type
    text title
    jsonb data
    boolean is_read
    timestamptz created_at
  }
  notification_preferences {
    uuid user_id PK, FK
    boolean push_enabled
    boolean email_enabled
    boolean new_leg_in_district
    boolean leg_claimed
    boolean leg_confirmed
    boolean new_message
    boolean counter_offer
    boolean departure_reminder
  }
```

| Table | Purpose | Rows | Code (files / writes) | Problems | Decision |
|---|---|---|---|---|---|
| `profiles` | One row per account | 1 | 18 / 7 | Car data stands here a second time (QA-12). `total_rides` and `total_drives` are never changed by any code (DB-32). Language can only be Greek or English, Russian is refused | Keep, in the form of part 11, without the car columns |
| `admin_users` | Who may open the administrator area | 1 | 3 / 0 | One kind of administrator only. Cannot be given or taken away in the app | Keep. Later a second role that sees no papers |
| `driver_verification` | Application and decision for one licence | 0 | 12 / 4 | No expiry date, `verified_by` is never written, photos as links, no unique licence number (LEG-05, DB-09) | Keep for the driver's own licence, papers move to `driver_documents` |
| `vehicles` | Cars of a driver | 0 | 2 / 4 | Editing switches the car off (`FleetClient.tsx:83`), only one car per driver can be active, no link to an approval (QA-12, LEG-05) | Keep as the only place for cars |
| `trusted_driver_links` | "My colleagues" | 0 | 1 / 2 | Works. Used only by the hand-over, which cannot work (BE-29) | Keep, it becomes the circle "my colleagues first" |
| `notifications` | Notices inside the app | 0 | 3 / 5 | Texts in English only, stored as finished sentences (BE-13). Nothing deletes old ones | Keep as the inbox. Store the event and its values, build the sentence in the language of the reader |
| `notification_preferences` | Switches and quiet hours | 0 | 1 / 1 | Only the settings page reads it. No code that creates a notice asks it, so the switches have no effect (BE-13) | Keep, read by the new sender in Cyprus time |

## 2. Listings and jobs

```mermaid
erDiagram
  conversations ||--o{ conversation_participants : "conversation_id (deleted with it)"
  profiles ||--o{ conversation_participants : "user_id (deleted with it)"
  empty_legs |o--o{ conversations : "empty_leg_id (link emptied)"
  rides |o--o{ conversations : "ride_id (link emptied)"
  conversations ||--o{ counter_offers : "conversation_id (deleted with it)"
  empty_legs ||--o{ counter_offers : "empty_leg_id (deleted with it)"
  messages |o--o{ counter_offers : "message_id (link emptied)"
  profiles ||--o{ counter_offers : "proposer_id (deleted with it)"
  auth_users |o--o{ empty_legs : "buyer_id (link emptied)"
  auth_users |o--o{ empty_legs : "handed_off_from (blocks deletion)"
  auth_users ||--o{ empty_legs : "seller_id (deleted with it)"
  empty_legs ||--o{ handoff_proposals : "leg_id (deleted with it)"
  auth_users ||--o{ handoff_proposals : "proposer_id (deleted with it)"
  auth_users ||--o{ handoff_proposals : "recipient_id (deleted with it)"
  conversations ||--o{ messages : "conversation_id (deleted with it)"
  profiles ||--o{ messages : "sender_id (deleted with it)"
  empty_legs {
    uuid id PK
    uuid seller_id FK
    uuid buyer_id FK
    text origin
    text destination
    timestamptz departure_datetime
    numeric_8_2 asking_price
    integer passenger_capacity
    boolean has_passenger
    integer passenger_count
    leg_status status
    uuid handed_off_from FK
  }
  handoff_proposals {
    uuid id PK
    uuid leg_id FK
    uuid proposer_id FK
    uuid recipient_id FK
    text status
    text message
    timestamptz created_at
    timestamptz resolved_at
    timestamptz expires_at
  }
  counter_offers {
    uuid id PK
    uuid conversation_id FK
    uuid empty_leg_id FK
    uuid proposer_id FK
    numeric_10_2 original_price
    numeric_10_2 proposed_price
    text status
    uuid message_id FK
    timestamptz created_at
  }
  conversations {
    uuid id PK
    uuid ride_id FK
    timestamptz created_at
    uuid empty_leg_id FK
  }
  conversation_participants {
    uuid conversation_id PK, FK
    uuid user_id PK, FK
    timestamptz last_read_at
  }
  messages {
    uuid id PK
    uuid conversation_id FK
    uuid sender_id FK
    text body
    timestamptz created_at
    text message_type
    jsonb metadata
  }
```

The pages look for the name of the driver in `profiles`. The listing points to `auth_users`. The database sees no path between the two, and this one missing link keeps the board empty (BE-02).

| Table | Purpose | Rows | Code (files / writes) | Problems | Decision |
|---|---|---|---|---|---|
| `empty_legs` | Free taxis, jobs with a passenger and handed-over jobs in one table | 3 | 13 / 16 | 38 columns. Places as free text, map columns always empty (BE-16). One price for two different amounts (LEG-03). The steps need one protected function (BE-01). The three rows are trips of April and May 2026 and still "open" (BE-09) | Freeze and replace by `listings` |
| `handoff_proposals` | Pass a job to a trusted colleague | 0 | 1 / 5 | Four separate steps without a common transaction (`peer-handoff/service.ts:202-252`), refused for the drivers it is made for (BE-29) | Replace by `reassign_offers` |
| `counter_offers` | Haggling about the price inside a chat | 0 | 3 / 6 | Stops with an error today (BE-03). Accepting an offer and changing the price are two separate steps (BE-28) | Close. Not needed for the first release |
| `conversations` | One chat per job | 0 | 2 / 0 | Made only by a trigger when somebody takes a job, so nobody can ask a question before. The trigger fails when both sides are the same person | Keep, linked to the new listing |
| `conversation_participants` | Who belongs to a chat, and the time of the last reading | 0 | 3 / 2 | Its rule calls itself (BE-03). No index for the person (DB-16) | Keep |
| `messages` | Chat texts | 0 | 3 / 4 | No limit for the length, never deleted, the page loads the first 50 instead of the last 50 (FE-17) | Keep, 2,000 characters at most, 12 months |

## 3. The older marketplace: single seats in rides

```mermaid
erDiagram
  auth_users |o--o{ airport_queue_listings : "buyer_id (link emptied)"
  auth_users ||--o{ airport_queue_listings : "seller_id (deleted with it)"
  profiles ||--o{ bookings : "passenger_id (deleted with it)"
  rides ||--o{ bookings : "ride_id (deleted with it)"
  bookings ||--o| reviews : "booking_id (deleted with it)"
  profiles ||--o{ reviews : "reviewee_id (deleted with it)"
  profiles ||--o{ reviews : "reviewer_id (deleted with it)"
  profiles ||--o{ rides : "driver_id (deleted with it)"
  bookings |o--o{ transactions : "booking_id (link emptied)"
  profiles ||--o{ transactions : "user_id (deleted with it)"
  rides {
    uuid id PK
    uuid driver_id FK
    text origin_address
    text destination_address
    timestamptz departure_time
    integer seats_available
    numeric_10_2 price_per_seat
    ride_status status
  }
  bookings {
    uuid id PK
    uuid ride_id FK
    uuid passenger_id FK
    integer seats_booked
    booking_status status
    numeric_10_2 total_price
  }
  reviews {
    uuid id PK
    uuid booking_id FK
    uuid reviewer_id FK
    uuid reviewee_id FK
    integer rating
    text comment
    timestamptz created_at
  }
  transactions {
    uuid id PK
    uuid user_id FK
    uuid booking_id FK
    transaction_type type
    numeric_10_2 amount
    text currency
    text description
    text stripe_payment_intent_id
    timestamptz created_at
  }
  airport_queue_listings {
    uuid id PK
    text airport
    uuid seller_id FK
    uuid buyer_id FK
    integer estimated_position
    numeric_8_2 asking_price
    text status
    timestamptz created_at
    timestamptz expires_at
  }
```

| Table | Purpose | Rows | Code (files / writes) | Problems | Decision |
|---|---|---|---|---|---|
| `rides` | A driver sells single seats | 4 | 2 / 0 | Two pages of the administrator read it, and the community page asks for it through a link (DB-02). The proposed rules of use exclude the sale of single seats ([10, chapter 10](../10-COMPLIANCE.md)) | Retire |
| `bookings` | A seat in a ride | 0 | 1 / 0 | Belongs to `rides` | Retire |
| `reviews` | Stars and text | 0 | 0 / 0 | Can only point to a seat booking (DB-32) | Keep, link to a finished job. No stars at the start |
| `transactions` | Payments and commissions | 0 | 2 / 0 | The earnings page and the tax download add it up, nothing ever writes it. So both show nothing (BE-34) | Retire |
| `airport_queue_listings` | Numbered place in an airport line, with a price | 0 | 0 / 0 | No code uses it. The page asks for another table, `airport_queue`, that does not exist in production | Retire (LEG-07) |

## 4. Hotels and companies

```mermaid
erDiagram
  empty_legs |o--o{ concierge_bookings : "leg_id (link emptied)"
  auth_users |o--o{ concierge_bookings : "placed_by (link emptied)"
  tenants ||--o{ concierge_bookings : "tenant_id (deleted with it)"
  profiles |o--o{ corporate_accounts : "admin_id (link emptied)"
  corporate_accounts ||--o{ corporate_members : "corporate_id (deleted with it)"
  profiles ||--o{ corporate_members : "user_id (deleted with it)"
  tenants ||--o{ tenant_members : "tenant_id (deleted with it)"
  auth_users ||--o{ tenant_members : "user_id (deleted with it)"
  tenants {
    uuid id PK
    tenant_type type
    text name
    text slug
    licence_district district
    text contact_email
    text contact_phone
    integer seat_count
    timestamptz created_at
  }
  tenant_members {
    uuid id PK
    uuid tenant_id FK
    uuid user_id FK
    tenant_member_role role
    timestamptz created_at
  }
  concierge_bookings {
    uuid id PK
    uuid tenant_id FK
    uuid leg_id FK
    text guest_name
    timestamptz pickup_ts
    numeric_8_2 quoted_price_eur
    concierge_booking_status status
    uuid placed_by FK
  }
  corporate_accounts {
    uuid id PK
    text name
    text domain
    uuid admin_id FK
    numeric_10_2 monthly_budget
    boolean is_active
  }
  corporate_members {
    uuid corporate_id PK, FK
    uuid user_id PK, FK
    text role
    numeric_10_2 monthly_allowance
    timestamptz joined_at
  }
```

| Table | Purpose | Rows | Code (files / writes) | Problems | Decision |
|---|---|---|---|---|---|
| `tenants` | A hotel or agency | 0 | 6 / 2 | Its rules stop with an error (BE-03). The administrator cannot open one (BE-17) | Keep, switched off (LEG-16) |
| `tenant_members` | Staff of a hotel | 0 | 6 / 3 | Same. The way staff is added needs correction (SEC-33) | Same |
| `concierge_bookings` | A guest who asks for a taxi | 0 | 3 / 1 | Reaches no driver (UX-58). Holds names and telephone numbers of guests without an end date | Same |
| `corporate_accounts` | A company with employees who ride | 0 | 0 / 0 | Only the page `/app/corporate` asks for it, through `corporate_members`. Nothing creates a company | Keep for companies that give jobs (BIZ-01) and later for fleets. The new model adds the date of the approval. Drop the budget columns |
| `corporate_members` | People of a company | 0 | 1 / 0 | Its rules stop with an error (BE-03) | Keep for the people of a company |

## 5. Money, tax and tariffs

```mermaid
erDiagram
  concierge_bookings |o--o{ jcc_transactions : "booking_id (link emptied)"
  tenants |o--o{ jcc_transactions : "tenant_id (link emptied)"
  auth_users |o--o{ jcc_transactions : "user_id (link emptied)"
  profiles ||--o| subscriptions : "user_id (deleted with it)"
  auth_users ||--o{ tax_exports : "user_id (deleted with it)"
  subscriptions {
    uuid id PK
    uuid user_id FK
    subscription_tier tier
    text stripe_customer_id
    text stripe_subscription_id
    timestamptz current_period_start
    timestamptz current_period_end
    boolean cancel_at_period_end
    timestamptz created_at
  }
  jcc_transactions {
    uuid id PK
    text order_id
    jcc_transaction_kind kind
    uuid user_id FK
    uuid tenant_id FK
    uuid booking_id FK
    numeric_10_2 amount_eur
    jcc_transaction_status status
  }
  tax_exports {
    uuid id PK
    uuid user_id FK
    integer year
    smallint quarter
    numeric_12_2 gross_eur
    numeric_12_2 net_eur
    integer row_count
  }
  regulated_meter_rates {
    uuid id PK
    licence_district origin_district
    licence_district destination_district
    numeric_6_2 base_fare_eur
    numeric_6_3 per_km_rate_eur
    numeric_6_2 distance_km
    date effective_from
  }
  platform_config {
    text key PK
    jsonb value
    timestamptz updated_at
  }
```

`regulated_meter_rates` and `platform_config` have no link to any table.

| Table | Purpose | Rows | Code (files / writes) | Problems | Decision |
|---|---|---|---|---|---|
| `subscriptions` | Present plan of a driver | 0 | 8 / 6 | Only the latest state. "Active" is not checked against the end date everywhere (BE-20) | Keep only if automatic card payment comes. The pass has its own table, `subscription_periods` |
| `jcc_transactions` | Card payments through JCC | 0 | 2 / 2 | Good: unique order number, fixed amount rules. Blocks the deletion of an account (LEG-13) | Keep, switched off. JCC comes later, with proof |
| `tax_exports` | Record of each tax download | 0 | 1 / 1 | Never written (BE-34). The page behind it should go (LEG-11) | Retire with the page. A plain list of jobs needs no table |
| `regulated_meter_rates` | Tariff per route | 18 | 1 / 0 | All rows are placeholders of 2024, not the official tariff. The app calls the result "regulated" (LEG-02) | Remove the price limits. Fill with the official tariff or remove the table |
| `platform_config` | Commission, lowest price, plan prices | 3 | 0 / 0 | No code reads it (DB-31). The same values stand a second time in `constants.ts:5-14`, and the JCC payment uses a third set (BE-18) | Retire. `platform_rules` holds the settings that the code really reads |

## 6. Flights, message bot and voice

```mermaid
erDiagram
  tracked_flights ||--o{ flight_leg_matches : "flight_id (deleted with it)"
  empty_legs ||--o{ flight_leg_matches : "leg_id (deleted with it)"
  auth_users |o--o{ flight_leg_matches : "resolved_by (link emptied)"
  profiles ||--o{ flight_watches : "user_id (deleted with it)"
  empty_legs |o--o{ whatsapp_draft_legs : "confirmed_leg_id (link emptied)"
  whatsapp_sessions ||--o{ whatsapp_draft_legs : "session_id (deleted with it)"
  whatsapp_sessions |o--o{ whatsapp_messages : "session_id (deleted with it)"
  whatsapp_draft_legs |o--o{ whatsapp_sessions : "active_draft_id (link emptied)"
  auth_users |o--o{ whatsapp_sessions : "user_id (link emptied)"
  tracked_flights {
    uuid id PK
    text flight_number
    char_3 airport
    timestamptz scheduled_arrival
    timestamptz estimated_arrival
    text status
    flight_provider provider
  }
  flight_leg_matches {
    uuid id PK
    uuid flight_id FK
    uuid leg_id FK
    numeric_4_3 score
    flight_match_status status
    uuid resolved_by FK
  }
  flight_watches {
    uuid id PK
    uuid user_id FK
    text flight_number
    date flight_date
    text airline
    text origin_airport
    text destination_airport
    timestamptz scheduled_arrival
    timestamptz actual_arrival
  }
  whatsapp_sessions {
    uuid id PK
    text phone_e164
    uuid user_id FK
    whatsapp_session_state state
    uuid active_draft_id FK
    timestamptz opt_in_at
    text opt_in_message_sid
    timestamptz opt_out_at
    text opt_out_message_sid
  }
  whatsapp_messages {
    uuid id PK
    uuid session_id FK
    whatsapp_message_direction direction
    text from_number
    text body
    timestamptz received_at
  }
  whatsapp_draft_legs {
    uuid id PK
    uuid session_id FK
    text extracted_origin
    text extracted_destination
    timestamptz extracted_departure
    whatsapp_draft_status status
    uuid confirmed_leg_id FK
  }
  ai_extractions {
    uuid id PK
    text audio_sha256
    text model_version
    text transcript
    timestamptz created_at
  }
```

| Table | Purpose | Rows | Code (files / writes) | Problems | Decision |
|---|---|---|---|---|---|
| `tracked_flights` | Arrivals from the flight data service | 0 | 1 / 1 | No key for the service in production, so always empty (BE-24) | Keep for later |
| `flight_leg_matches` | "This flight fits this listing" | 0 | 2 / 3 | The code reads columns that do not exist (BE-24) | Rebuild on the new listing model, later |
| `flight_watches` | "Tell me when this flight lands" | 0 | 2 / 2 | Arrival times on the page are invented (BE-14). The same flight twice gives an error page | Switch the page off, keep the table |
| `whatsapp_sessions` | One row per telephone number that wrote to the bot | 0 | 1 / 6 | Number not confirmed, no end date (SEC-24) | Keep, the bot stays off until SEC-24 is done |
| `whatsapp_messages` | Raw texts | 0 | 1 / 1 | Never deleted, although the migration file promises it (LEG-13) | Same, 7 days |
| `whatsapp_draft_legs` | Drafts made from a message | 0 | 1 / 5 | Makes rows for the old table (BE-30) | Same, adapt to `listings` |
| `ai_extractions` | Text of a voice message and the values found in it | 0 | 1 / 1 | Never deleted (LEG-13). Good: the same recording is not paid twice | Same, 7 days |

## 7. Community and system

```mermaid
erDiagram
  profiles ||--o{ feed_comments : "author_id (deleted with it)"
  feed_posts ||--o{ feed_comments : "post_id (deleted with it)"
  feed_posts ||--o{ feed_likes : "post_id (deleted with it)"
  profiles ||--o{ feed_likes : "user_id (deleted with it)"
  profiles ||--o{ feed_posts : "author_id (deleted with it)"
  rides |o--o{ feed_posts : "ride_id (link emptied)"
  profiles ||--o{ follows : "follower_id (deleted with it)"
  profiles ||--o{ follows : "following_id (deleted with it)"
  profiles |o--o{ reported_content : "reporter_id (link emptied)"
  admin_users |o--o{ reported_content : "reviewed_by (blocks deletion)"
  feed_posts {
    uuid id PK
    uuid author_id FK
    text content
    text image_url
    uuid ride_id FK
    integer likes_count
    integer comments_count
    timestamptz created_at
    text post_type
  }
  feed_comments {
    uuid id PK
    uuid post_id FK
    uuid author_id FK
    text content
    timestamptz created_at
  }
  feed_likes {
    uuid post_id PK, FK
    uuid user_id PK, FK
    timestamptz created_at
  }
  follows {
    uuid follower_id PK, FK
    uuid following_id PK, FK
    timestamptz created_at
  }
  reported_content {
    uuid id PK
    uuid reporter_id FK
    text content_type
    uuid content_id
    text reason
    text description
    text status
    uuid reviewed_by FK
    timestamptz reviewed_at
  }
```

| Table | Purpose | Rows | Code (files / writes) | Problems | Decision |
|---|---|---|---|---|---|
| `feed_posts`, `feed_comments`, `feed_likes`, `follows` | Social wall | 0 | 4 / 2, 1 / 1, 4 / 2, 4 / 2 | They work. They are not the core of the product and hide it ([05](../05-UI-UX-AUDIT.md)) | Switch the page off, keep the tables |
| `reported_content` | Reports of users | 0 | 3 / 1 | No page has a "Report" button, only the administrator's side exists, and it does not store who decided (SEC-38) | Keep, for listings, messages and people |
| The table of the map extension | Reference data, no personal data | 8,500 | 0 / 0 | Lies in the same area as the own tables (DB-24) | Leave, or move with the extension |

## 8. Used by the code, but missing in production

**Verified.** Table `airport_queue` (administrator's start page and airport page) and function `get_earnings_summary` (earnings page). Both come from migration file 007, which was never applied. All 38 calls that cannot work: [07, chapter 5](../07-BACKEND-AUDIT.md) (BE-21).

## 9. Status lists of today

| List | Values | Remark |
|---|---|---|
| Listing | open, claimed, confirmed, in_progress, completed, disputed, cancelled, expired | Replaced by the nine states of the new model ([07, chapter 8](../07-BACKEND-AUDIT.md)) |
| Kind of listing | standard, airport_inbound, airport_outbound, long_distance, repositioning | Mixes route and purpose. Replaced by five kinds: empty vehicle, return wanted, passenger job, cover request, fleet job |
| Application | pending, approved, rejected | "Suspended" and "expired" are missing (LEG-05, SEC-38) |
| Taxi class | urban, rural, tourist, minibus | Two of them do not exist in the law (LEG-05) |
| District | nicosia, limassol, larnaca, paphos, famagusta | Good. One page offers a sixth one (LEG-28) |
| Price offer | pending, accepted, rejected, expired | Plain text with a check. "Expired" is never set (BE-09) |
| Hand-over | pending, accepted, declined, expired, cancelled | "Expired" needs a timer that does not run (BE-09) |
| Report | pending, reviewed, action_taken, dismissed | Fine |
| Hotel booking | quoted, placed, confirmed, cancelled, expired | Nothing moves it after "placed" (UX-58) |
| Payment (JCC) | pending, succeeded, failed, cancelled, expired | Fine |
| Plan | free, plus, pro | Replaced by one pass for all ([13](../13-MONETIZATION.md)) |
| Old ride | upcoming, in_progress, completed, cancelled | Retire |
| Old seat booking | pending, confirmed, cancelled, completed | Retire |

Seven status columns may be empty: `rides`, `bookings`, `counter_offers`, `reported_content`, `flight_watches`, `tracked_flights` and `subscriptions.tier`. An empty status is neither open nor closed, so lists forget such rows. **Recommendation:** "not empty" for every status column that stays.

## 10. The 19 indexes that can go (DB-16)

They repeat another index, or no question can use them. Each one makes every new row slower. The commands are in [08-indexes-new-model.sql](08-indexes-new-model.sql).

| Index | Table and columns | Why it can go |
|---|---|---|
| `idx_driver_verification_user` | `driver_verification` (user_id) | Repeats the unique rule on the same column |
| `idx_subscriptions_user` | `subscriptions` (user_id) | Same |
| `idx_tenants_slug` | `tenants` (slug) | Same |
| `idx_meter_rates_lookup` | `regulated_meter_rates` (origin, destination, date) | Repeats the unique rule on the same three columns |
| `idx_bookings_ride` | `bookings` (ride_id) | The unique rule starts with the same column |
| `idx_tenant_members_tenant` | `tenant_members` (tenant_id) | Same |
| `idx_flight_matches_flight` | `flight_leg_matches` (flight_id) | Same |
| `idx_flight_watches_user` | `flight_watches` (user_id) | Same |
| `idx_follows_follower` | `follows` (follower_id) | The key of the table starts with the same column |
| `idx_messages_conversation` | `messages` (conversation_id) | The new index `messages_newest` starts with it |
| `idx_notifications_user` | `notifications` (user_id) | The new index `notifications_newest` starts with it |
| `idx_notifications_created` | `notifications` (created_at) | The app always asks for the notices of one person |
| `idx_empty_legs_seller`, `idx_empty_legs_buyer` | `empty_legs` (seller_id), (buyer_id) | The new indexes for "my listings" and "my accepted jobs" start with them |
| `idx_empty_legs_open_legs` | `empty_legs` (status, departure), only open rows | Status is always the same in it. The new index holds only the time |
| `idx_empty_legs_status`, `idx_empty_legs_leg_type` | `empty_legs` (status), (leg_type) | Few different values, and always asked together with the time |
| `idx_empty_legs_origin`, `idx_empty_legs_destination` | `empty_legs` (origin), (destination) | The app searches for a part of a word. Such a question cannot use a sorted list |

## 11. The recommended model

66 tables: the 41 of today and 25 new ones. The complete columns, checks and functions are in the SQL files. The pictures show the new tables with all columns and the old ones with the important ones. They hold 52 of the 98 links. The other 46 belong to old tables and are as in parts 1 to 7, with two changes: the person who decided a report is now looked up in `profiles`, and a row in `transactions` blocks the deletion of its person. When old tables leave: [08, chapter 16](../08-DATABASE-AUDIT.md).

### 11.1 Jobs

```mermaid
erDiagram
  profiles |o--o{ assignments : "driver_id (blocks deletion)"
  listings ||--o{ assignments : "listing_id (blocks deletion)"
  assignments |o--o{ assignments : "previous_id (blocks deletion)"
  profiles ||--o{ assignments : "taker_id (blocks deletion)"
  vehicles |o--o{ assignments : "vehicle_id (blocks deletion)"
  conversations ||--o{ conversation_participants : "conversation_id (deleted with it)"
  profiles ||--o{ conversation_participants : "user_id (deleted with it)"
  empty_legs |o--o{ conversations : "empty_leg_id (link emptied)"
  listings |o--o{ conversations : "listing_id (link emptied)"
  rides |o--o{ conversations : "ride_id (link emptied)"
  listings ||--o| listing_private : "listing_id (deleted with it)"
  corporate_accounts |o--o{ listings : "company_id (blocks deletion)"
  places |o--o{ listings : "destination_place_id (blocks deletion)"
  profiles |o--o{ listings : "offered_to (blocks deletion)"
  places |o--o{ listings : "origin_place_id (blocks deletion)"
  profiles ||--o{ listings : "owner_id (blocks deletion)"
  conversations ||--o{ messages : "conversation_id (deleted with it)"
  profiles ||--o{ messages : "sender_id (deleted with it)"
  assignments ||--o{ reassign_offers : "assignment_id (blocks deletion)"
  profiles ||--o{ reassign_offers : "to_driver (blocks deletion)"
  bookings |o--o| reviews : "booking_id (deleted with it)"
  listings |o--o{ reviews : "listing_id (deleted with it)"
  profiles ||--o{ reviews : "reviewee_id (deleted with it)"
  profiles ||--o{ reviews : "reviewer_id (deleted with it)"
  listings {
    uuid id PK
    listing_kind kind
    text side
    uuid owner_id FK
    uuid company_id FK
    text audience
    uuid offered_to FK
    timestamptz open_to_all_at
    listing_status status
    text origin_place
    licence_district origin_district
    text origin_airport
    text destination_place
    licence_district destination_district
    text destination_airport
    timestamptz window_start
    timestamptz window_end
    integer duration_min
    integer seats
    integer bags
    integer child_seats
    boolean accessible_car
    text fare_kind
    numeric_8_2 fare_eur
    text fare_collected_by
    numeric_8_2 between_eur
    text between_payer
    integer between_due_days
    numeric_8_2 driver_gets_eur
    timestamptz customer_agrees_at
    boolean auto_confirm
    integer copy_no
    timestamptz reserved_until
    timestamptz answer_by
    timestamptz asked_giver_at
    uuid publish_request_id
    timestamptz created_at
    timestamptz published_at
    timestamptz updated_at
    smallint origin_place_id FK
    smallint destination_place_id FK
  }
  listing_private {
    uuid listing_id PK, FK
    text passenger_name
    text passenger_phone
    text pickup_detail
    text dropoff_detail
    text flight_number
    text notes
    text booking_ref
  }
  assignments {
    uuid id PK
    uuid listing_id FK
    uuid taker_id FK
    uuid driver_id FK
    uuid vehicle_id FK
    uuid previous_id FK
    assignment_status status
    tstzrange busy
    uuid request_id
    timestamptz created_at
    timestamptz ended_at
    text end_reason
    boolean on_way_home
    timestamptz giver_confirmed_at
  }
  listing_events {
    bigint id PK
    uuid listing_id
    uuid assignment_id
    uuid actor_id
    text event
    jsonb details
    timestamptz created_at
  }
  reassign_offers {
    uuid id PK
    uuid assignment_id FK
    uuid to_driver FK
    text status
    timestamptz expires_at
  }
  places {
    smallint id PK
    text code
    text kind
    licence_district district
    text name_en
    text name_el
    text name_ru
    float lat
    float lng
    boolean is_active
  }
  conversations {
    uuid id PK
    uuid ride_id FK
    timestamptz created_at
    uuid empty_leg_id FK
    uuid listing_id FK
  }
  conversation_participants {
    uuid conversation_id PK, FK
    uuid user_id PK, FK
    timestamptz last_read_at
  }
  messages {
    uuid id PK
    uuid conversation_id FK
    uuid sender_id FK
    text body
    timestamptz created_at
    text message_type
    jsonb metadata
  }
  reviews {
    uuid id PK
    uuid booking_id FK
    uuid reviewer_id FK
    uuid reviewee_id FK
    integer rating
    text comment
    timestamptz created_at
    uuid listing_id FK
    timestamptz visible_from
  }
```

The columns `ride_id`, `empty_leg_id` and `booking_id` belong to the old tables and leave with them. `listing_events` and `admin_audit_log` store the numbers of jobs and persons without a link, so a deletion never removes a line of the history.

### 11.2 People and papers

```mermaid
erDiagram
  profiles ||--o| admin_users : "user_id (deleted with it)"
  profiles |o--o{ corporate_accounts : "admin_id (link emptied)"
  corporate_accounts ||--o{ corporate_members : "corporate_id (deleted with it)"
  profiles ||--o{ corporate_members : "user_id (deleted with it)"
  required_documents ||--o{ driver_documents : "doc_type (blocks deletion)"
  profiles ||--o{ driver_documents : "driver_id (deleted with it)"
  vehicles |o--o{ driver_documents : "vehicle_id (deleted with it)"
  profiles ||--o{ driver_suspensions : "driver_id (blocks deletion)"
  profiles ||--o| driver_verification : "user_id (deleted with it)"
  profiles ||--o| profile_contacts : "user_id (deleted with it)"
  auth_users ||--o| profiles : "id (deleted with it)"
  profiles ||--o{ trusted_driver_links : "owner_id (deleted with it)"
  profiles ||--o{ trusted_driver_links : "trusted_id (deleted with it)"
  profiles ||--o{ user_blocks : "blocked_id (deleted with it)"
  profiles ||--o{ user_blocks : "blocker_id (deleted with it)"
  profiles ||--o{ vehicles : "owner_id (deleted with it)"
  profiles {
    uuid id PK, FK
    text full_name
    boolean is_driver
    boolean is_verified
    numeric_3_2 rating_avg
    integer rating_count
    text locale
    boolean is_test
    timestamptz closed_at
  }
  profile_contacts {
    uuid user_id PK, FK
    text email
    text phone
    timestamptz phone_verified_at
    timestamptz updated_at
  }
  driver_verification {
    uuid id PK
    uuid user_id FK
    text licence_number
    licence_district licence_district
    taxi_type_enum taxi_type
    verification_status verification_status
    timestamptz verified_at
    text verified_by
  }
  vehicles {
    uuid id PK
    uuid owner_id FK
    text make
    text model
    text plate
    integer seats
    boolean wheelchair_accessible
    boolean is_active
  }
  required_documents {
    text doc_type PK
    text label_el
    text label_en
    date required_from
    text applies_to
  }
  driver_documents {
    uuid id PK
    uuid driver_id FK
    text doc_type FK
    uuid vehicle_id FK
    date expires_on
    boolean approved
    uuid approved_by
    timestamptz approved_at
    timestamptz created_at
    text number
    text file_path
    timestamptz rejected_at
    text rejection_reason
  }
  driver_suspensions {
    uuid id PK
    uuid driver_id FK
    text reason
    uuid created_by
    timestamptz starts_at
    timestamptz ends_at
    timestamptz lifted_at
    uuid lifted_by
  }
  user_blocks {
    uuid blocker_id PK, FK
    uuid blocked_id PK, FK
    timestamptz created_at
  }
  trusted_driver_links {
    uuid owner_id PK, FK
    uuid trusted_id PK, FK
    timestamptz established_at
  }
  corporate_accounts {
    uuid id PK
    text name
    uuid admin_id FK
    boolean is_active
    timestamptz approved_at
    uuid approved_by
  }
  corporate_members {
    uuid corporate_id PK, FK
    uuid user_id PK, FK
    text role
    timestamptz joined_at
  }
  admin_users {
    uuid user_id PK, FK
    text role
    timestamptz created_at
  }
  admin_audit_log {
    bigint id PK
    timestamptz at
    uuid admin_id
    text action
    text target_type
    text target_id
    jsonb details
  }
```

### 11.3 Plans, messages, pass, figures and settings

```mermaid
erDiagram
  profiles ||--o{ driver_activity : "driver_id (deleted with it)"
  message_outbox ||--o{ message_deliveries : "message_id (deleted with it)"
  profiles ||--o{ message_outbox : "recipient_id (deleted with it)"
  profiles ||--o| notification_preferences : "user_id (deleted with it)"
  profiles ||--o{ notifications : "user_id (deleted with it)"
  profiles ||--o{ own_bookings : "driver_id (deleted with it)"
  auth_users |o--o{ product_events : "member_id (deleted with it)"
  saved_routes ||--o{ regular_trips : "route_id (deleted with it)"
  profiles ||--o{ saved_routes : "driver_id (deleted with it)"
  assignments |o--o{ subscription_periods : "first_assignment_id (blocks deletion)"
  profiles ||--o{ subscription_periods : "user_id (blocks deletion)"
  profiles |o--o{ support_tickets : "user_id (blocks deletion)"
  saved_routes {
    uuid id PK
    uuid driver_id FK
    text label
    listing_kind kind
    text origin_place
    licence_district origin_district
    text origin_airport
    text destination_place
    licence_district destination_district
    text destination_airport
    integer duration_min
    integer seats
    integer bags
    boolean alert
    timestamptz created_at
  }
  regular_trips {
    uuid id PK
    uuid route_id FK
    integer[] weekdays
    time local_time
    integer flex_min
    date starts_on
    date ends_on
    boolean paused
    date[] skip_dates
  }
  own_bookings {
    uuid id PK
    uuid driver_id FK
    tstzrange busy
    licence_district start_district
    licence_district end_district
    text note
  }
  message_outbox {
    bigint id PK
    text dedupe_key
    uuid recipient_id FK
    text event
    boolean urgent
    jsonb payload
    timestamptz not_before
    timestamptz expires_at
    timestamptz created_at
  }
  message_deliveries {
    bigint id PK
    bigint message_id FK
    text channel
    text status
    integer attempts
    timestamptz next_attempt_at
    text provider_id
    text last_error
    timestamptz updated_at
  }
  notifications {
    uuid id PK
    uuid user_id FK
    text type
    text title
    jsonb data
    boolean is_read
    timestamptz created_at
  }
  notification_preferences {
    uuid user_id PK, FK
    boolean push_enabled
    boolean email_enabled
    time quiet_hours_start
    time quiet_hours_end
  }
  driver_activity {
    uuid driver_id PK, FK
    date day PK
    boolean acted
  }
  subscription_periods {
    bigint id PK
    uuid user_id FK
    uuid first_assignment_id FK
    timestamptz starts_at
    timestamptz ends_at
    numeric_8_2 price_eur
    timestamptz paid_at
    timestamptz given_back_at
  }
  support_tickets {
    bigint id PK
    uuid user_id FK
    text topic
    timestamptz opened_at
    timestamptz first_answer_at
    timestamptz closed_at
  }
  product_events {
    bigint id PK
    timestamptz at
    text kind
    uuid member_id FK
    uuid listing_id
    text detail
  }
  event_days {
    date day PK
    text kind PK
    text detail PK
    integer n
    integer members
  }
  page_counts {
    date day PK
    text page PK
    text lang PK
    text source PK
    integer n
  }
  job_runs {
    text job
    timestamptz finished_at
    boolean ok
    text note
  }
  platform_rules {
    text name PK
    text value
    text note
    uuid changed_by
    timestamptz changed_at
  }
```

`event_days`, `page_counts`, `job_runs` and `platform_rules` have no link to any table. They hold totals, runs of timers and settings.

### 11.4 The 25 new tables

| Table | One row is | Comes with |
|---|---|---|
| `listings` | A free taxi, a wish for a way home or a job. Five kinds, two amounts, nine states | [07-target-model.sql](07-target-model.sql) |
| `listing_private` | Passenger name, phone, exact address, flight number, note of one job | same |
| `assignments` | One turn: who took the job, who drives, with which car, from when until when | same |
| `listing_events` | One step in the history of a job | same |
| `required_documents` | One kind of paper that is needed, from which date, for a person or a car | same |
| `driver_documents` | One paper of a driver or car, with its end date and the decision | same |
| `driver_suspensions` | One suspension: reason, start, end, who lifted it | same |
| `platform_rules` | One setting that the owner changes without a developer, for example the base area rule | same |
| `reassign_offers` | The question to one colleague "Can you take over my job?" | same |
| `message_outbox` | One message that has to go out | [07-messages.sql](07-messages.sql) |
| `message_deliveries` | One try of one channel: in the app, phone alert, SMS, e-mail | same |
| `saved_routes` | A usual route of a driver | [07-routes-and-plans.sql](07-routes-and-plans.sql) |
| `regular_trips` | "Monday to Friday at 06:00" on a saved route | same |
| `own_bookings` | A job from outside Dromos in the private diary of a driver | same |
| `driver_activity` | Driver and day: opened the app, did something | [07-owner-figures.sql](07-owner-figures.sql) |
| `subscription_periods` | One pass of 30 days, with the job that started it | same |
| `support_tickets` | One question to support, without the text | same |
| `job_runs` | One run of a timer, with its result | same |
| `page_counts` | Visits of one page per day, language and source | [07-measuring.sql](07-measuring.sql) |
| `product_events` | One event of a member that no other table knows. 90 days | same |
| `event_days` | Daily totals of these events | same |
| `places` | One fixed place with three names, district and coordinates | [08-places.sql](08-places.sql) |
| `profile_contacts` | Phone and e-mail of a person | The people module, delivered privately |
| `admin_audit_log` | One decision of the office, with the reason | same |
| `user_blocks` | One person does not want to work with another one | same |
