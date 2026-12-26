-- DROMOS, MEASURING: the North Star and everything that no other table knows. Belongs to 07-BACKEND-AUDIT.md, section 12.7, and to 14-GROWTH-STRATEGY.md.
-- What it is: visits without cookies, eight member events, filled returns per week, groups of drivers by month, health of a direction by time of day.
-- State: tested only in a local copy of the database structure with invented data, on 24 December 2026. It is NOT part of the product yet.
-- Needs 07-target-model.sql (Step B): the answer "on my way home", the second yes of the job giver, and the mark for test accounts are there.
-- Days, weeks and months are Cyprus time. Only the server calls these functions, after checking that the caller is an administrator.

-- 1. Visits of the public pages: one number per day, page, language and source. No cookie, no internet address, no device.
create table public.page_counts (
  day date not null, page text not null, lang text not null, source text not null, n integer not null default 0,
  primary key (day, page, lang, source));
create function public.count_page(p_page text, p_lang text, p_source text) returns void
language sql security definer set search_path = '' as $$
  insert into public.page_counts as c (day, page, lang, source, n)
  select (now() at time zone 'Europe/Nicosia')::date, p_page, p_lang,
         case when p_source ~ '^[a-z0-9-]{1,20}$' then p_source else 'other' end, 1
  where p_page in ('home','join','give-jobs','pricing','help','company','job-link') and p_lang in ('el','en','ru')
  on conflict (day, page, lang, source) do update set n = c.n + 1 $$;

-- 2. The few member events that no other table knows. Single lines live 90 days, then only daily totals stay.
create table public.product_events (
  id bigint generated always as identity primary key, at timestamptz not null default now(),
  kind text not null check (kind in ('registration_started','papers_sent','job_fits','alert_sent','alert_opened','job_opened','job_lost','plan_ended')),
  member_id uuid references auth.users(id) on delete cascade, listing_id uuid, detail text check (length(detail) <= 40));
create index on public.product_events (kind, at);
create table public.event_days (day date, kind text, detail text, n integer not null, members integer not null, primary key (day, kind, detail));
create function public.fold_events() returns integer language sql security definer set search_path = '' as $$
  with old as (delete from public.product_events where at < now() - interval '90 days' returning *),
       ins as (insert into public.event_days select (at at time zone 'Europe/Nicosia')::date, kind, coalesce(detail, ''), count(*), count(distinct member_id) from old group by 1, 2, 3
               on conflict (day, kind, detail) do update set n = event_days.n + excluded.n, members = greatest(event_days.members, excluded.members) returning 1)
  select count(*)::integer from old $$;

-- 3. One definition for all figures: which finished jobs count at all.
-- Never counted: test accounts, the same person on both sides, a driver of the same company, a job with an open problem.
create function public.finished_jobs()
returns table (ended_at timestamptz, giver uuid, driver uuid, home boolean, both_sides boolean, by_system boolean)
language sql stable security definer set search_path = '' as $$
  select a.ended_at, l.owner_id, a.driver_id, coalesce(a.on_way_home, false), a.giver_confirmed_at is not null, coalesce(a.end_reason, '') = 'closed_by_system'
    from public.assignments a join public.listings l on l.id = a.listing_id
    join public.profiles pg on pg.id = l.owner_id join public.profiles pd on pd.id = a.driver_id
   where a.status = 'completed' and not pg.is_test and not pd.is_test and l.owner_id <> a.driver_id
     and not exists (select 1 from public.corporate_members m where m.corporate_id = l.company_id and m.user_id = a.driver_id) $$;

-- 4. North Star per week (Monday to Sunday). p_own = account of the founder's agency.
-- filled = on the way home anyway and confirmed by both sides. for_gates = the same, but at most two of the same two people count.
create function public.filled_returns(p_from date, p_to date, p_own uuid default null)
returns table (week date, filled integer, for_gates integer, one_side_only integer, closed_by_system integer, other_finished integer, drivers integer, job_givers integer, own_agency integer, largest_pair integer)
language sql stable security definer set search_path = '' as $$
  with f as (select date_trunc('week', j.ended_at at time zone 'Europe/Nicosia')::date w, j.giver g, j.driver d, j.by_system,
                    j.home and j.both_sides and not j.by_system yes, j.home and not j.both_sides and not j.by_system half, not j.home and not j.by_system other
               from public.finished_jobs() j
              where j.ended_at >= (p_from::timestamp at time zone 'Europe/Nicosia') and j.ended_at < (p_to::timestamp at time zone 'Europe/Nicosia')),
  pair as (select w, max(n) n, sum(least(n, 2)) two from (select w, count(*) n from f where yes group by w, least(g, d), greatest(g, d)) x group by w)
  select f.w, (count(*) filter (where yes))::integer, coalesce(max(pair.two), 0)::integer, (count(*) filter (where half))::integer,
         (count(*) filter (where f.by_system))::integer, (count(*) filter (where other))::integer,
         (count(distinct d) filter (where yes))::integer, (count(distinct g) filter (where yes))::integer,
         (count(*) filter (where yes and g = p_own))::integer, coalesce(max(pair.n), 0)::integer
  from f left join pair on pair.w = f.w group by f.w order by f.w $$;

-- 5. Cohorts: drivers by the month of their FIRST filled return, and how many have one again in each later month.
create function public.return_cohorts() returns table (first_month date, month_no integer, drivers integer, again integer)
language sql stable security definer set search_path = '' as $$
  with m as (select distinct j.driver d, date_trunc('month', j.ended_at at time zone 'Europe/Nicosia')::date mo from public.finished_jobs() j where j.home and j.both_sides and not j.by_system),
       f as (select d, min(mo) first from m group by d),
       size as (select first, count(*) n from f group by first),
       step as (select s.first, g.k from size s, lateral (select generate_series(0, ((extract(year from (now() at time zone 'Europe/Nicosia')) - extract(year from s.first)) * 12 + extract(month from (now() at time zone 'Europe/Nicosia')) - extract(month from s.first))::integer) k) g)
  select st.first, st.k, s.n::integer, (count(m.d))::integer
  from step st join size s on s.first = st.first left join f on f.first = st.first left join m on m.d = f.d and m.mo = (st.first + make_interval(months => st.k))::date
  group by st.first, st.k, s.n order by 1, 2 $$;

-- 6. Health per direction and time of day. Colour only from 20 jobs that are over, otherwise grey.
-- free_cars = announced ways home. cars_with_job = the driver of such a car got a job in the same direction, two hours more or less.
create function public.direction_health(p_from date, p_to date)
returns table (direction text, part_of_day text, jobs integer, filled integer, filled_pct numeric, free_cars integer, cars_with_job integer, median_minutes numeric, job_givers integer, largest_giver_pct numeric, colour text)
language sql stable security definer set search_path = '' as $$
  with x as (
    select coalesce(l.origin_airport, l.origin_district::text) || ' > ' || coalesce(l.destination_airport, l.destination_district::text) dir, l.side, l.owner_id, l.id,
      case when h < 6 then '22-06' when h < 10 then '06-10' when h < 14 then '10-14' when h < 18 then '14-18' when h < 22 then '18-22' else '22-06' end part,
      case when l.side = 'job' then (select min(extract(epoch from a.created_at - l.published_at) / 60) from public.assignments a where a.listing_id = l.id and a.status in ('confirmed','in_progress','completed','disputed','no_show')) end mins,
      l.side = 'vehicle' and exists (select 1 from public.assignments a join public.listings j on j.id = a.listing_id
        where a.driver_id = l.owner_id and a.status in ('confirmed','in_progress','completed','disputed') and j.origin_district = l.origin_district and j.destination_district = l.destination_district
          and a.busy && tstzrange(l.window_start - interval '2 hours', l.window_end + interval '2 hours')) got_one
    from public.listings l join public.profiles p on p.id = l.owner_id, lateral (select extract(hour from l.window_start at time zone 'Europe/Nicosia') h) t
    where not p.is_test and l.published_at is not null and l.window_end < now() and l.window_start >= (p_from::timestamp at time zone 'Europe/Nicosia') and l.window_start < (p_to::timestamp at time zone 'Europe/Nicosia')),
  giver as (select dir, part, max(n) n from (select dir, part, owner_id, count(*) n from x where side = 'job' group by 1, 2, 3) y group by 1, 2),
  s as (select x.dir, x.part, count(*) filter (where side = 'job') j, count(mins) f, count(*) filter (where side = 'vehicle') c, count(*) filter (where got_one) cj,
          percentile_cont(0.5) within group (order by mins) med, count(distinct owner_id) filter (where side = 'job') g from x group by 1, 2)
  select s.dir, s.part, s.j::integer, s.f::integer, round(100.0 * s.f / nullif(s.j, 0), 0), s.c::integer, s.cj::integer, round(s.med::numeric, 0), s.g::integer, round(100.0 * giver.n / nullif(s.j, 0), 0),
         case when s.j < 20 then 'grey' when s.f >= 0.4 * s.j then 'green' when s.f >= 0.2 * s.j then 'yellow' else 'red' end
  from s left join giver on giver.dir = s.dir and giver.part = s.part order by s.j desc, 1, 2 $$;

alter table public.page_counts enable row level security; alter table public.product_events enable row level security; alter table public.event_days enable row level security;
revoke all on function public.count_page(text, text, text), public.fold_events(), public.finished_jobs(), public.filled_returns(date, date, uuid), public.return_cohorts(), public.direction_health(date, date) from public, anon, authenticated;
