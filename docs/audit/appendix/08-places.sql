-- DROMOS, PLACES: one fixed list of places, distances, and the question "which job fits my way home?". Belongs to 08-DATABASE-AUDIT.md, chapter 9 and section 10.6.
-- What it is: "Larnaca Airport", "LCA" and the Greek name become one place with coordinates. The own words of the driver stay in the text field.
-- State: tested only in a local copy of the database structure with invented data, on 24 December 2026. It is NOT part of the product yet.
-- Runs after 07-target-model.sql. The list of about 60 places is not in this file: it must be collected, checked on a map and then inserted.
begin;
create schema if not exists private;                                  -- for helpers that nobody calls from outside
grant usage on schema private to authenticated;

create table if not exists public.places (
  id        smallint generated always as identity primary key,
  code      text not null unique,                                     -- LCA, PFO, or an own short code
  kind      text not null check (kind in ('airport','port','city','resort','village')),
  district  public.licence_district not null,
  name_en   text not null,
  name_el   text not null,
  name_ru   text not null,
  lat       double precision not null check (lat between 34.4 and 35.8),   -- a typing error that lands outside Cyprus is refused
  lng       double precision not null check (lng between 32.1 and 34.7),
  is_active boolean not null default true                             -- a place is never deleted, only switched off, because old jobs point to it
);
alter table public.places enable row level security;
revoke all on public.places from anon, authenticated;
grant select on public.places to anon, authenticated;
drop policy if exists places_read on public.places;
create policy places_read on public.places for select to anon, authenticated using (true);   -- a list of towns is public

alter table public.listings
  add column if not exists origin_place_id      smallint references public.places(id),
  add column if not exists destination_place_id smallint references public.places(id);

-- The place decides the district and the airport, so the two can never disagree.
-- Triggers run in the order of their names. This one runs before guard_listing, so the checks of the model see the right values.
create or replace function public.fill_places() returns trigger language plpgsql set search_path = '' as $$
begin
  if new.origin_place_id is not null then
    select p.district, case when p.kind = 'airport' then p.code end, coalesce(nullif(btrim(new.origin_place), ''), p.name_en)
      into strict new.origin_district, new.origin_airport, new.origin_place from public.places p where p.id = new.origin_place_id;
  end if;
  if new.destination_place_id is not null then
    select p.district, case when p.kind = 'airport' then p.code end, coalesce(nullif(btrim(new.destination_place), ''), p.name_en)
      into strict new.destination_district, new.destination_airport, new.destination_place from public.places p where p.id = new.destination_place_id;
  end if;
  return new;
end $$;
drop trigger if exists fill_places on public.listings;
create trigger fill_places before insert or update of origin_place_id, destination_place_id on public.listings
  for each row execute function public.fill_places();
revoke all on function public.fill_places() from public, anon, authenticated;

-- Distance in a straight line, in kilometres. Needs no map extension. Good for sorting, not for prices.
create or replace function public.km_between(a_lat double precision, a_lng double precision, b_lat double precision, b_lng double precision)
returns numeric language sql immutable parallel safe set search_path = '' as $$
  select round((6371 * 2 * asin(sqrt(power(sin(radians(b_lat - a_lat) / 2), 2)
         + cos(radians(a_lat)) * cos(radians(b_lat)) * power(sin(radians(b_lng - a_lng) / 2), 2))))::numeric, 1) $$;

-- The base area rule of the model (table platform_rules, line "base_area"), asked for the signed-in driver only.
-- Without it the search would show jobs that the driver may not accept.
create or replace function private.in_my_base_area(p_from public.licence_district, p_from_airport text, p_to public.licence_district)
returns boolean language sql stable security definer set search_path = '' as $$
  select public.fits_base_area((select auth.uid()), p_from, p_from_airport, p_to) $$;
revoke all on function private.in_my_base_area(public.licence_district, text, public.licence_district) from public, anon;
grant execute on function private.in_my_base_area(public.licence_district, text, public.licence_district) to authenticated;

-- "I am free at this place from this time and want to get home." The function reads with the rights of the driver, so the access rules decide what is visible.
create or replace function public.jobs_on_my_way(
  p_from smallint,                              -- where I am free
  p_home smallint,                              -- where I want to go
  p_free_at timestamptz,
  p_seats integer default 8,                    -- seats of my car
  p_wait interval default '3 hours',            -- how long I would wait
  p_detour_km numeric default 15)               -- how far I would drive to the pickup
returns table (listing_id uuid, window_start timestamptz, origin_place text, destination_place text,
               km_to_pickup numeric, km_closer_to_home numeric, km_left_to_home numeric, driver_gets_eur numeric)
language sql stable set search_path = '' as $$
  select l.id, l.window_start, l.origin_place, l.destination_place,
         x.up, public.km_between(f.lat, f.lng, h.lat, h.lng) - x.rest, x.rest, l.driver_gets_eur
    from public.places f cross join public.places h
    join public.listings l on l.side = 'job' and l.status = 'published' and l.window_end >= p_free_at
                          and l.window_start <= p_free_at + p_wait and l.seats <= p_seats
    join public.places o on o.id = l.origin_place_id
    join public.places d on d.id = l.destination_place_id
    cross join lateral (select public.km_between(f.lat, f.lng, o.lat, o.lng) up, public.km_between(d.lat, d.lng, h.lat, h.lng) rest) x
   where f.id = p_from and h.id = p_home and l.owner_id <> (select auth.uid())
     and case when x.up <= p_detour_km and x.rest < public.km_between(f.lat, f.lng, h.lat, h.lng)   -- "case": the base area is asked only for the few jobs that fit
              then private.in_my_base_area(l.origin_district, l.origin_airport, l.destination_district) else false end
   order by x.rest, l.window_start limit 20 $$;
revoke all on function public.jobs_on_my_way(smallint, smallint, timestamptz, integer, interval, numeric),
  public.km_between(double precision, double precision, double precision, double precision) from public, anon;
grant execute on function public.jobs_on_my_way(smallint, smallint, timestamptz, integer, interval, numeric),
  public.km_between(double precision, double precision, double precision, double precision) to authenticated;
commit;

-- Example: free at Larnaca Airport now, home Paphos, a car with 4 seats.
-- select * from public.jobs_on_my_way((select id from public.places where code = 'LCA'), (select id from public.places where code = 'PAF'), now(), 4);
