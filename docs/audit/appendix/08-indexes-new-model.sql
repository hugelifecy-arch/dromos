-- DROMOS, INDEXES: sorted extra lists that make the main questions fast. Belongs to 08-DATABASE-AUDIT.md, sections 10.2 to 10.4.
-- What it is: indexes for the new listing model and for the tables that stay, and the removal of 19 indexes that repeat another one or that no question uses.
-- State: tested only in a local copy of the database structure with invented data (up to 50,000 drivers), on 24 December 2026. It is NOT part of the product yet.
-- Order: 07-target-model.sql, 07-messages.sql, 07-owner-figures.sql, 07-routes-and-plans.sql, 07-measuring.sql, the private people module, 08-places.sql, then this file.
-- Now the tables are almost empty, so the whole file may run at once. On a table with many rows run "create index concurrently" instead, one line at a time, outside a transaction.
-- A second run changes nothing. A line for a table that does not exist yet is skipped.
begin;
set local lock_timeout = '5s';

-- 1. The questions that every driver asks all day.
create index if not exists listings_board         on public.listings (window_start) where status = 'published';                                          -- the board, next jobs first
create index if not exists listings_route         on public.listings (origin_district, destination_district, window_start) where status = 'published';   -- one route, one day
create index if not exists listings_mine          on public.listings (owner_id, window_start desc);                                                      -- what I published
create index if not exists assignments_driver     on public.assignments (driver_id, created_at desc);                                                    -- the jobs that I drive
create index if not exists assignments_listing    on public.assignments (listing_id);                                                                    -- who had this job
create index if not exists listing_events_listing on public.listing_events (listing_id, id);                                                             -- history of one job
create index if not exists notifications_newest   on public.notifications (user_id, created_at desc);
create index if not exists messages_newest        on public.messages (conversation_id, created_at desc);
create index if not exists participants_by_user   on public.conversation_participants (user_id, conversation_id);                                        -- without it: 580 instead of 5 milliseconds

-- 2. Links between tables. Without an index the deletion of one row reads the whole table on the other side.
-- Not in the list: the two links from a listing to its places (a place is never deleted), and four links of tables and columns that leave (chapter 16).
do $$ declare r record; begin
  for r in select * from (values
    -- tables of today that stay
    ('fk_messages_sender', 'messages', 'sender_id'),                    ('fk_counter_offers_msg', 'counter_offers', 'message_id'),
    ('fk_counter_offers_by', 'counter_offers', 'proposer_id'),          ('fk_handoff_proposer', 'handoff_proposals', 'proposer_id'),
    ('fk_reviews_reviewee', 'reviews', 'reviewee_id'),                  ('fk_reviews_reviewer', 'reviews', 'reviewer_id'),
    ('fk_reports_reporter', 'reported_content', 'reporter_id'),         ('fk_reports_reviewed_by', 'reported_content', 'reviewed_by'),
    ('fk_transactions_booking', 'transactions', 'booking_id'),          ('fk_feed_comments_author', 'feed_comments', 'author_id'),
    ('fk_feed_likes_user', 'feed_likes', 'user_id'),                    ('fk_concierge_placed_by', 'concierge_bookings', 'placed_by'),
    ('fk_corporate_admin', 'corporate_accounts', 'admin_id'),           ('fk_flight_match_resolver', 'flight_leg_matches', 'resolved_by'),
    ('fk_jcc_booking', 'jcc_transactions', 'booking_id'),               ('fk_wa_active_draft', 'whatsapp_sessions', 'active_draft_id'),
    -- tables and columns of the new model
    ('fk_listings_offered', 'listings', 'offered_to'),                  ('fk_listings_company', 'listings', 'company_id'),
    ('fk_assignments_vehicle', 'assignments', 'vehicle_id'),            ('fk_assignments_previous', 'assignments', 'previous_id'),
    ('fk_reassign_to', 'reassign_offers', 'to_driver'),                 ('fk_reviews_listing', 'reviews', 'listing_id'),
    ('fk_documents_vehicle', 'driver_documents', 'vehicle_id'),         ('fk_documents_type', 'driver_documents', 'doc_type'),
    ('fk_suspensions_driver', 'driver_suspensions', 'driver_id'),       ('fk_diary_driver', 'own_bookings', 'driver_id'),
    ('fk_regular_route', 'regular_trips', 'route_id'),                  ('fk_outbox_person', 'message_outbox', 'recipient_id'),
    ('fk_periods_person', 'subscription_periods', 'user_id'),           ('fk_periods_first_job', 'subscription_periods', 'first_assignment_id'),
    ('fk_tickets_person', 'support_tickets', 'user_id'),                ('fk_events_member', 'product_events', 'member_id')) v(i, t, c)
    where exists (select 1 from information_schema.columns k where k.table_schema = 'public' and k.table_name = v.t and k.column_name = v.c)
  loop
    execute format('create index if not exists %I on public.%I (%I) where %I is not null', r.i, r.t, r.c, r.c);
  end loop;
end $$;

-- 3. Only as long as today's table empty_legs is still in use. The measurements of section 10.2, state "with the new indexes", used these.
create index if not exists legs_board_open     on public.empty_legs (departure_datetime) where status = 'open';
create index if not exists legs_mine_as_seller on public.empty_legs (seller_id, departure_datetime desc);
create index if not exists legs_mine_as_buyer  on public.empty_legs (buyer_id, departure_datetime desc) where buyer_id is not null;
-- The seventh index of that measurement needs a link from empty_legs to the list of places, which the recommended way does not build:
-- create index legs_route_open on public.empty_legs (origin_place_id, departure_datetime, destination_place_id) where status = 'open';

-- 4. Indexes that repeat another one or that no question can use. Each one makes every new row slower.
drop index if exists public.idx_driver_verification_user, public.idx_subscriptions_user, public.idx_tenants_slug, public.idx_tenant_members_tenant,
  public.idx_follows_follower, public.idx_bookings_ride, public.idx_flight_matches_flight, public.idx_flight_watches_user, public.idx_meter_rates_lookup,
  public.idx_messages_conversation, public.idx_notifications_user, public.idx_notifications_created,
  public.idx_empty_legs_seller, public.idx_empty_legs_buyer, public.idx_empty_legs_open_legs, public.idx_empty_legs_status, public.idx_empty_legs_leg_type,
  public.idx_empty_legs_origin, public.idx_empty_legs_destination;
commit;
