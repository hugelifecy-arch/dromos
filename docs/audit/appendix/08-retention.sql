-- DROMOS, RETENTION: one function that deletes what is older than its period. Belongs to 08-DATABASE-AUDIT.md, chapter 14. The legal reasons are in 10-COMPLIANCE.md, section 9.
-- What it is: a list of tables, each with a period. Works with today's tables and with the new listing model. A table or column that does not exist yet is skipped.
-- State: tested only in a local copy of the database structure with invented data, on 24 December 2026. It is NOT part of the product yet. A lawyer must confirm the periods.
-- Only the server calls it, once per night. Try it first with "select * from public.apply_retention(true);". This only counts and changes nothing.
-- Not deleted here: files (photos of papers), because they are outside the database, passenger details (a clean-up every few minutes), and product events (function fold_events in 07-measuring.sql).
create or replace function public.apply_retention(p_dry_run boolean default true)
returns table (what text, rows_affected bigint) language plpgsql security definer set search_path = '' as $$
declare r record; n bigint;
begin
  for r in select * from (values
    ('messages after 12 months',                         'public.messages',            $q$ created_at < now() - interval '12 months' $q$),
    ('notices after 90 days',                            'public.notifications',       $q$ created_at < now() - interval '90 days' $q$),
    ('price offers after 12 months',                     'public.counter_offers',      $q$ created_at < now() - interval '12 months' $q$),
    ('bot texts after 7 days',                           'public.whatsapp_messages',   $q$ received_at < now() - interval '7 days' $q$),
    ('bot drafts after 7 days',                          'public.whatsapp_draft_legs', $q$ created_at < now() - interval '7 days' $q$),
    ('voice texts after 7 days',                         'public.ai_extractions',      $q$ created_at < now() - interval '7 days' $q$),
    ('phone numbers of non-members after 30 days',       'public.whatsapp_sessions',   $q$ user_id is null and coalesce(last_message_at, created_at) < now() - interval '30 days' $q$),
    ('flight watches 7 days after the flight',           'public.flight_watches',      $q$ flight_date < current_date - 7 $q$),
    ('flights 7 days after arrival',                     'public.tracked_flights',     $q$ scheduled_arrival < now() - interval '7 days' $q$),
    ('closed reports after 12 months',                   'public.reported_content',    $q$ status <> 'pending' and coalesce(reviewed_at, created_at) < now() - interval '12 months' $q$),
    ('listings that nobody took after 24 months',        'public.empty_legs',          $q$ buyer_id is null and departure_datetime < now() - interval '24 months' $q$),
    ('new listings that nobody took after 24 months',    'public.listings',            $q$ window_end < now() - interval '24 months' and not exists (select 1 from public.assignments a where a.listing_id = listings.id) $q$),
    ('sent messages of the waiting list after 30 days',  'public.message_outbox',      $q$ created_at < now() - interval '30 days' $q$),
    ('own diary entries after 12 months',                'public.own_bookings',        $q$ upper(busy) < now() - interval '12 months' $q$),
    ('reviews after 24 months',                          'public.reviews',             $q$ created_at < now() - interval '24 months' $q$),
    ('days of activity after 13 months',                 'public.driver_activity',     $q$ day < (current_date - interval '13 months')::date $q$),
    ('answered support questions after 12 months',       'public.support_tickets',     $q$ closed_at < now() - interval '12 months' $q$),
    ('log of administrator decisions after 3 years',     'public.admin_audit_log',     $q$ at < now() - interval '3 years' $q$),
    ('proof of the licence check 3 years after leaving', 'public.driver_verification', $q$ user_id in (select id from public.profiles where closed_at < now() - interval '3 years') $q$)
  ) as t(label, tab, cond) loop
    if to_regclass(r.tab) is null then continue; end if;
    -- the date on which an account was closed is a column of the new model
    if r.tab = 'public.driver_verification' and not exists (select 1 from information_schema.columns k where k.table_schema = 'public' and k.table_name = 'profiles' and k.column_name = 'closed_at') then continue; end if;
    execute format('select count(*) from %s where %s', r.tab, r.cond) into n;
    if not p_dry_run and n > 0 then execute format('delete from %s where %s', r.tab, r.cond); end if;
    what := r.label; rows_affected := n; return next;
  end loop;

  -- Names and telephone numbers of guests that stand in the row itself: hotel orders, and the journeys of today's table until the new model replaces it. After 30 days they are emptied, the facts stay.
  for r in select * from (values
    ('guests of hotel orders after 30 days (only name, telephone, note)', 'public.concierge_bookings', 'guest_phone', 'pickup_ts', $u$ guest_name = '[deleted]', guest_phone = null, notes = null $u$, $q$ (guest_name <> '[deleted]' or guest_phone is not null or notes is not null) $q$),
    ('passengers of today''s journeys after 30 days (only name, telephone, wishes)', 'public.empty_legs', 'passenger_phone', 'departure_datetime', $u$ passenger_name = null, passenger_phone = null, special_requirements = null $u$, $q$ num_nonnulls(passenger_name, passenger_phone, special_requirements) > 0 $q$)
  ) as t(label, tab, col, at_column, new_values, cond) loop
    if not exists (select 1 from information_schema.columns k where k.table_schema || '.' || k.table_name = r.tab and k.column_name = r.col) then continue; end if;
    execute format('select count(*) from %s where %I < now() - interval ''30 days'' and %s', r.tab, r.at_column, r.cond) into n;
    if not p_dry_run and n > 0 then execute format('update %s set %s where %I < now() - interval ''30 days'' and %s', r.tab, r.new_values, r.at_column, r.cond); end if;
    what := r.label; rows_affected := n; return next;
  end loop;
  -- Free texts inside the job history go after 12 months. The facts (who, what, when, how many hours before) stay.
  -- Two fixed words stay too, because the record of a member looks back 24 months and gives no mark for them (09-SECURITY-PRIVACY.md, section 4).
  if to_regclass('public.listing_events') is not null then
    execute $q$ select count(*) from public.listing_events where created_at < now() - interval '12 months'
      and (details ?| array['text','note'] or (details ? 'reason' and coalesce(details->>'reason','') not in ('flight_cancelled','customer_did_not_agree'))) $q$ into n;
    if not p_dry_run and n > 0 then
      execute $q$ update public.listing_events set details = case when details->>'reason' in ('flight_cancelled','customer_did_not_agree') then details - 'text' - 'note' else details - 'text' - 'note' - 'reason' end
        where created_at < now() - interval '12 months'
          and (details ?| array['text','note'] or (details ? 'reason' and coalesce(details->>'reason','') not in ('flight_cancelled','customer_did_not_agree'))) $q$;
    end if;
    what := 'free texts in the job history after 12 months (only the text)'; rows_affected := n; return next;
  end if;
end $$;
revoke all on function public.apply_retention(boolean) from public, anon, authenticated;

-- It runs every night as a timer of its own: the last lines of 12-timers.sql. They are switched off until the lawyer has confirmed the periods and
-- somebody has looked at the counted numbers for one week.
-- Two other timers delete as well. "night-clean-up" calls fold_events() from 07-measuring.sql (single product events after 90 days). "people-housekeeping"
-- calls people_housekeeping() of the private people module (passenger details 30 days after the trip).
