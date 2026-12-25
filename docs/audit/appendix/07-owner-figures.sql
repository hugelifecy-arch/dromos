-- DROMOS, STEP D: the figures for the owner. Belongs to 07-BACKEND-AUDIT.md, section 12.6.
-- What it is: one function with 26 lines for the 21 figures of the brief. Every line is calculated from stored facts. Test accounts are left out.
-- Days are Cyprus days. p_to is not included: owner_metrics('2027-02-01', '2027-03-01') is February.
-- State: tested only in a local copy of the database structure with invented data, on 24 December 2026. It is NOT part of the product yet.
-- Needs 07-target-model.sql (Step B) and 07-messages.sql (Step C). The North Star, filled returns per week, is in 07-measuring.sql.
create table public.driver_activity (           -- one line per driver and day, written at most once a day. No place, no page, no device.
  driver_id uuid not null references auth.users(id) on delete cascade, day date not null,
  acted boolean not null default false,          -- true = posted, took, answered or wrote. False = only opened the app
  primary key (driver_id, day));
create table public.subscription_periods (       -- one line per pass of 30 days. A pass starts with a job, after two free jobs, and never renews by itself
  id bigint generated always as identity primary key, user_id uuid not null references auth.users(id),
  first_assignment_id uuid references public.assignments(id),        -- the job with which the pass started
  starts_at timestamptz not null, ends_at timestamptz not null check (ends_at > starts_at),
  price_eur numeric(8,2) not null check (price_eur >= 0),            -- including VAT
  paid_at timestamptz,                           -- empty = not paid yet
  given_back_at timestamptz);                    -- the first job was cancelled and no other job took place
create table public.support_tickets (
  id bigint generated always as identity primary key, user_id uuid references auth.users(id), topic text not null,
  opened_at timestamptz not null default now(), first_answer_at timestamptz, closed_at timestamptz);
create table if not exists public.job_runs (job text not null, finished_at timestamptz not null default now(), ok boolean not null, note text);

create or replace function public.owner_metrics(p_from date, p_to date)
returns table (no integer, metric text, value numeric, unit text)
language sql stable security definer set search_path = '' as $$
with t as (select (p_from::timestamp at time zone 'Europe/Nicosia') a, (p_to::timestamp at time zone 'Europe/Nicosia') b, (now() at time zone 'Europe/Nicosia')::date today),
 test as (select p.id from public.profiles p where p.is_test),
 pub as (select l.* from public.listings l, t where l.published_at >= t.a and l.published_at < t.b and l.owner_id not in (select id from test)),
 -- a turn counts as a match when it was confirmed at least once
 turn as (select x.*, l.side, l.published_at listed_at, l.origin_district o, l.destination_district d,
            coalesce((select e.details->>'by' from public.listing_events e where e.assignment_id = x.id and e.event = 'cancelled' limit 1), '') cancelled_by
          from public.assignments x join public.listings l on l.id = x.listing_id
          where l.owner_id not in (select id from test) and x.taker_id not in (select id from test)),
 matched as (select z.* from turn z where z.status in ('confirmed','in_progress','completed','disputed','no_show','reassigned')
             or (z.status = 'cancelled' and exists (select 1 from public.listing_events e where e.assignment_id = z.id and e.event = 'cancelled' and e.details->>'was' = 'confirmed'))),
 closed as (select p.*, exists (select 1 from matched m where m.listing_id = p.id) hit from pub p where p.side = 'job' and (p.window_end < now() or p.status in ('completed','cancelled','expired'))),
 first_match as (select m.listing_id, extract(epoch from min(m.created_at) - min(m.listed_at)) / 60 minutes from matched m join pub p on p.id = m.listing_id group by m.listing_id),
 mper as (select m.* from matched m, t where m.created_at >= t.a and m.created_at < t.b),
 done as (select z.* from turn z, t where z.status = 'completed' and z.ended_at >= t.a and z.ended_at < t.b),
 km as (select least(r.origin_district::text, r.destination_district::text) x, greatest(r.origin_district::text, r.destination_district::text) y, max(r.distance_km) km from public.regulated_meter_rates r group by 1, 2),
 pass as (select s.user_id, s.price_eur, s.paid_at, (s.starts_at at time zone 'Europe/Nicosia')::date first_day, (s.ends_at at time zone 'Europe/Nicosia')::date last_day
          from public.subscription_periods s where s.paid_at is not null and s.given_back_at is null and s.user_id not in (select id from test))
          select 1, 'Registered drivers (all time)', count(*)::numeric, 'people' from public.profiles p where p.is_driver and not p.is_test
union all select 2, 'Drivers who may work today (approved, not suspended, papers valid)', count(*), 'people' from public.profiles p where p.is_driver and not p.is_test and public.driver_block_reason(p.id) is null
union all select 3, 'Applications waiting for approval', count(*), 'people' from public.driver_verification v where v.verification_status = 'pending' and v.user_id not in (select id from test)
union all select 4, 'Active today', count(*), 'people' from public.driver_activity a, t where a.day = t.today and a.driver_id not in (select id from test)
union all select 5, 'Active in the last 7 days', count(distinct a.driver_id), 'people' from public.driver_activity a, t where a.day > t.today - 7 and a.driver_id not in (select id from test)
union all select 6, 'Active in the last 30 days', count(distinct a.driver_id), 'people' from public.driver_activity a, t where a.day > t.today - 30 and a.driver_id not in (select id from test)
union all select 7, 'New registrations in the period', count(*), 'people' from public.profiles p, t where p.is_driver and not p.is_test and p.created_at >= t.a and p.created_at < t.b
union all select 8, 'Free taxis and ways home announced in the period', count(*), 'listings' from pub where side = 'vehicle'
union all select 9, 'Jobs open right now', count(*), 'listings' from public.listings l where l.side = 'job' and l.status = 'published' and l.window_end > now() and l.owner_id not in (select id from test)
union all select 10, 'Agreed jobs in the period (both sides said yes)', count(distinct listing_id), 'listings' from mper
union all select 11, 'Finished jobs in the period', count(*), 'journeys' from done
union all select 12, 'of these closed by the system, because nobody answered', count(*), 'journeys' from done where end_reason = 'closed_by_system'
union all select 13, 'Match success rate (jobs that found a driver / jobs whose time is over)', round(100.0 * count(*) filter (where hit) / nullif(count(*), 0), 1), '%' from closed
union all select 14, 'Time from posting to agreement, median', round((percentile_cont(0.5) within group (order by minutes))::numeric, 1), 'minutes' from first_match
union all select 15, 'Time from posting to agreement, average', round(avg(minutes)::numeric, 1), 'minutes' from first_match
union all select 16, 'Cancelled after the agreement, by the job giver', round(100.0 * count(*) filter (where status = 'cancelled' and cancelled_by = 'poster') / nullif(count(*), 0), 1), '%' from mper
union all select 17, 'Cancelled after the agreement, by the driver', round(100.0 * count(*) filter (where status = 'cancelled' and cancelled_by = 'taker') / nullif(count(*), 0), 1), '%' from mper
union all select 18, 'No-show rate', round(100.0 * count(*) filter (where status = 'no_show') / nullif(count(*), 0), 1), '%' from mper
-- "On the way home anyway": the driver's own answer at "Finished". Without an answer: the driver had announced this way home, two hours more or less.
union all select 19, 'Empty km avoided in the period, estimated (only jobs that were on the way home anyway)', coalesce(sum(k.km), 0), 'km' from done z join km k on k.x = least(z.o::text, z.d::text) and k.y = greatest(z.o::text, z.d::text)
          where coalesce(z.on_way_home, exists (select 1 from public.listings r where r.side = 'vehicle' and r.owner_id = z.driver_id and r.origin_district = z.o and r.destination_district = z.d and tstzrange(r.window_start - interval '2 hours', r.window_end + interval '2 hours') && z.busy))
union all select 20, 'Money for passes received in the period', coalesce(sum(s.price_eur), 0), 'EUR' from pass s, t where s.paid_at >= t.a and s.paid_at < t.b
union all select 21, 'Monthly recurring revenue: passes that run on the last day of the period', coalesce(sum(s.price_eur), 0), 'EUR' from pass s where p_to - 1 between s.first_day and s.last_day
union all select 22, 'Churn: a running pass on the first day, none on the last day', round(100.0 * count(*) filter (where not exists (select 1 from pass e where e.user_id = s.user_id and p_to - 1 between e.first_day and e.last_day)) / nullif(count(*), 0), 1), '%'
          from (select distinct user_id from pass where p_from between first_day and last_day) s
union all select 23, 'Support questions opened in the period', count(*), 'tickets' from public.support_tickets s, t where s.opened_at >= t.a and s.opened_at < t.b
union all select 24, 'First answer, median', round((percentile_cont(0.5) within group (order by extract(epoch from s.first_answer_at - s.opened_at) / 3600))::numeric, 1), 'hours' from public.support_tickets s, t where s.first_answer_at is not null and s.opened_at >= t.a and s.opened_at < t.b
union all select 25, 'Minutes since the clean-up job last succeeded (alarm above 5)', round((extract(epoch from now() - max(j.finished_at)) / 60)::numeric, 0), 'minutes' from public.job_runs j where j.job = 'expire_listings' and j.ok
union all select 26, 'Messages that failed for good in the last 24 hours', count(*), 'messages' from public.message_deliveries d where d.status = 'failed' and d.updated_at > now() - interval '24 hours'
order by 1 $$;

-- Most wanted routes: how many jobs were posted, how many found a driver, how many free taxis were announced.
create or replace function public.owner_routes(p_from date, p_to date)
returns table (route text, jobs bigint, jobs_filled bigint, filled_pct numeric, free_taxis bigint)
language sql stable security definer set search_path = '' as $$
  select l.origin_district || ' to ' || l.destination_district, count(*) filter (where l.side = 'job'), count(*) filter (where l.side = 'job' and m.listing_id is not null),
         round(100.0 * count(*) filter (where l.side = 'job' and m.listing_id is not null) / nullif(count(*) filter (where l.side = 'job'), 0), 1), count(*) filter (where l.side = 'vehicle')
  from public.listings l left join (select distinct a.listing_id from public.assignments a where a.status in ('confirmed','in_progress','completed','disputed','no_show','reassigned')) m on m.listing_id = l.id
  where l.published_at >= (p_from::timestamp at time zone 'Europe/Nicosia') and l.published_at < (p_to::timestamp at time zone 'Europe/Nicosia')
    and not exists (select 1 from public.profiles p where p.id = l.owner_id and p.is_test)
  group by 1 order by 2 desc, 1 limit 10 $$;
alter table public.driver_activity enable row level security; alter table public.subscription_periods enable row level security; alter table public.support_tickets enable row level security; alter table public.job_runs enable row level security;
revoke all on function public.owner_metrics(date, date), public.owner_routes(date, date) from public, anon, authenticated;  -- only the server calls them, after checking that the caller is an admin
