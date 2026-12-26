-- DROMOS, STEP E: saved routes, regular trips and the driver's own diary. Belongs to 07-BACKEND-AUDIT.md, section 9.9.
-- What it is: a route that fills the form with one tap, trips that repeat ("Monday to Friday at 06:00"), and a private diary for jobs from outside Dromos.
-- State: tested only in a local copy of the database structure with invented data, on 24 December 2026. It is NOT part of the product yet.
-- Needs 07-target-model.sql (Step B). A free taxi has no price, so a saved route has none either.
create table public.saved_routes (                 -- one tap fills the posting form. The same route can also be a wish: "tell me when a job appears".
  id uuid primary key default gen_random_uuid(),
  driver_id uuid not null references auth.users(id) on delete cascade,
  label text not null check (length(btrim(label)) between 1 and 40),
  kind public.listing_kind not null default 'empty_vehicle' check (kind in ('empty_vehicle','return_wanted')),
  origin_place text not null check (length(btrim(origin_place)) between 2 and 120), origin_district public.licence_district not null, origin_airport text check (origin_airport in ('LCA','PFO')),      -- the same rules as for a listing
  destination_place text not null check (length(btrim(destination_place)) between 2 and 120), destination_district public.licence_district not null, destination_airport text check (destination_airport in ('LCA','PFO')),
  constraint real_trip check (lower(regexp_replace(btrim(origin_place), '\s+', ' ', 'g')) <> lower(regexp_replace(btrim(destination_place), '\s+', ' ', 'g'))),
  constraint real_places check (origin_place ~ '[^[:space:][:cntrl:][:punct:]\u00A0\u00AD\u180E\u2000-\u200F\u2028-\u202F\u205F-\u206F\u3000\uFEFF]' and destination_place ~ '[^[:space:][:cntrl:][:punct:]\u00A0\u00AD\u180E\u2000-\u200F\u2028-\u202F\u205F-\u206F\u3000\uFEFF]'),
  duration_min integer not null check (duration_min between 5 and 360),
  seats integer not null check (seats between 1 and 8), bags integer not null default 0 check (bags between 0 and 12),
  alert boolean not null default true,
  created_at timestamptz not null default now(),
  unique (driver_id, label));
create table public.regular_trips (                -- "Monday to Friday at 06:00"
  id uuid primary key default gen_random_uuid(),
  route_id uuid not null references public.saved_routes(id) on delete cascade,
  weekdays integer[] not null check (weekdays <@ array[1,2,3,4,5,6,7] and cardinality(weekdays) > 0),   -- 1 = Monday, 7 = Sunday
  local_time time not null,                          -- Cyprus time, stays the same when the clocks change
  flex_min integer not null default 30 check (flex_min between 0 and 180),
  starts_on date not null, ends_on date not null, paused boolean not null default false, skip_dates date[] not null default '{}',
  check (ends_on - starts_on between 0 and 90));     -- after 90 days the app asks again, so that forgotten trips do not fill the board
create table public.own_bookings (                 -- jobs from outside Dromos. Private: only this driver reads them.
  id uuid primary key default gen_random_uuid(),
  driver_id uuid not null references auth.users(id) on delete cascade,
  busy tstzrange not null check (not isempty(busy)), start_district public.licence_district not null, end_district public.licence_district not null,
  note text check (length(note) <= 200));

-- Once a day: publish the regular trips of the next days. Running it twice changes nothing, because each trip and day has a fixed request number.
create or replace function public.publish_regular_trips(p_from date default (now() at time zone 'Europe/Nicosia')::date, p_days integer default 3)
returns table (outcome text, trips integer)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare r record; v_start timestamptz; v_busy tstzrange; v_out jsonb := '{}'; v_key text;
begin
  for r in select t.*, s.driver_id, s.kind, s.origin_place, s.origin_district, s.origin_airport, s.destination_place, s.destination_district, s.destination_airport, s.duration_min, s.seats, s.bags, d::date as day
             from public.regular_trips t join public.saved_routes s on s.id = t.route_id
             cross join generate_series(p_from, p_from + p_days - 1, interval '1 day') d
            where not t.paused and d::date between t.starts_on and t.ends_on and extract(isodow from d)::integer = any (t.weekdays) and not d::date = any (t.skip_dates)
            order by t.id, d loop
    v_start := (r.day + r.local_time) at time zone 'Europe/Nicosia';
    v_busy  := tstzrange(v_start, v_start + make_interval(mins => r.flex_min + r.duration_min));
    if v_start <= now() then v_key := 'time already passed';
    elsif exists (select 1 from public.assignments a where a.driver_id = r.driver_id and a.status in ('reserved','confirmed','in_progress') and a.busy && v_busy)
       or exists (select 1 from public.own_bookings b where b.driver_id = r.driver_id and b.busy && v_busy) then v_key := 'driver is busy';
    else
      begin
        insert into public.listings (kind, owner_id, status, origin_place, origin_district, origin_airport, destination_place, destination_district, destination_airport, window_start, window_end, duration_min, seats, bags, publish_request_id)
        values (r.kind, r.driver_id, 'published', r.origin_place, r.origin_district, r.origin_airport, r.destination_place, r.destination_district, r.destination_airport, v_start, v_start + make_interval(mins => r.flex_min), r.duration_min, r.seats, r.bags, md5(r.id::text || r.day::text)::uuid);
        v_key := 'published';
      exception when unique_violation then v_key := 'already there';
                when raise_exception  then v_key := sqlerrm;          -- for example document_missing_or_expired
                when others           then v_key := 'refused by the database: ' || sqlstate;      -- one wrong route of one driver must never stop the regular trips of all the others
      end;
    end if;
    v_out := jsonb_set(v_out, array[v_key], to_jsonb(coalesce((v_out->>v_key)::integer, 0) + 1));
  end loop;
  return query select e.key, e.value::integer from jsonb_each_text(v_out) e order by 1;
end $$;

-- "You will be free at 14:00 in Larnaca. Look for a way home?" Built from confirmed jobs and from the driver's own diary. Three hours without the next job.
create or replace function public.my_next_free_moments()
returns table (free_at timestamptz, from_district public.licence_district, home_district public.licence_district, source text)
language sql stable security definer set search_path = '' as $$
  with home as (select v.licence_district as d from public.driver_verification v where v.user_id = auth.uid()),
  diary as (select a.busy, l.destination_district as d, 'job'::text as s from public.assignments a join public.listings l on l.id = a.listing_id
             where a.driver_id = auth.uid() and a.status in ('confirmed','in_progress')
            union all select b.busy, b.end_district, 'own booking' from public.own_bookings b where b.driver_id = auth.uid())
  select upper(e.busy), e.d, h.d, e.s from diary e, home h
   where e.d <> h.d and upper(e.busy) > now() and upper(e.busy) < now() + interval '48 hours'
     and not exists (select 1 from diary n where n.busy <> e.busy and upper(n.busy) > upper(e.busy) and lower(n.busy) < upper(e.busy) + interval '3 hours')
   order by 1 $$;
revoke all on function public.publish_regular_trips(date, integer) from public, anon, authenticated;
revoke all on function public.my_next_free_moments() from public, anon;  grant execute on function public.my_next_free_moments() to authenticated;

-- These three tables belong to one driver alone, so that driver may write them directly.
alter table public.saved_routes enable row level security; alter table public.regular_trips enable row level security; alter table public.own_bookings enable row level security;
revoke all on public.saved_routes, public.regular_trips, public.own_bookings from anon;
grant select, insert, update, delete on public.saved_routes, public.regular_trips, public.own_bookings to authenticated;
create policy mine_only  on public.saved_routes  for all to authenticated using (driver_id = (select auth.uid())) with check (driver_id = (select auth.uid()));
create policy my_diary   on public.own_bookings  for all to authenticated using (driver_id = (select auth.uid())) with check (driver_id = (select auth.uid()));
create policy my_regular on public.regular_trips for all to authenticated
  using (exists (select 1 from public.saved_routes s where s.id = route_id and s.driver_id = (select auth.uid())))
  with check (exists (select 1 from public.saved_routes s where s.id = route_id and s.driver_id = (select auth.uid())));
