-- DROMOS, STEP B: the target model for jobs and free taxis. Belongs to 07-BACKEND-AUDIT.md, chapters 7 and 8.
-- What it is: one table of listings with a kind and strict checks, passenger details apart, one row per driver who takes a job, one history table,
-- and the functions through which every change goes.
-- State: tested only in a local copy of the database structure with invented data, on 24 December 2026. How it was tested: 07-BACKEND-AUDIT.md,
-- section 8.12. It is NOT part of the product yet.
-- Before it is installed: the first access rules stand. If the prepared repair is in, the one prepared file of the private annex takes it out and installs this file.
-- Money, base area, customer consent and papers follow 10-COMPLIANCE.md. The answers of a lawyer and of the Licensing Authority may change them.
-- Not in this file, still to write: publishing (stores the listing and the passenger details in one transaction), taking a listing back to draft,
-- and offering an agreed job to a colleague (one row in reassign_offers, written only after the job giver agreed). The checks for all three are here.
-- After it come 07-messages.sql (Step C), 07-owner-figures.sql (Step D), 07-routes-and-plans.sql (Step E), 07-measuring.sql, then directly the people part
-- of the security work. No real driver uses these tables before the people part is in. The whole order: 08-DATABASE-AUDIT.md, chapter 15.2.
create extension if not exists btree_gist;

-- Two marks on tables that exist already. Only the office sets them. The rights for it come with the people part.
alter table public.profiles add column if not exists is_test boolean not null default false;              -- a test account is never counted in any figure
alter table public.corporate_accounts add column if not exists approved_at timestamptz;                   -- the agreement is signed. Without a date the company cannot publish
alter table public.corporate_accounts add column if not exists approved_by uuid;

create type public.listing_kind      as enum ('empty_vehicle','return_wanted','passenger_job','cover_request','fleet_job');
create type public.listing_status    as enum ('draft','published','reserved','confirmed','in_progress','completed','expired','cancelled','disputed');
create type public.assignment_status as enum ('reserved','confirmed','in_progress','completed','declined','released','reassigned','cancelled','no_show','disputed');

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  kind public.listing_kind not null,
  side text generated always as (case when kind in ('empty_vehicle','return_wanted') then 'vehicle' else 'job' end) stored,
  owner_id uuid not null references auth.users(id),
  company_id uuid references public.corporate_accounts(id),
  audience text not null default 'all' check (audience in ('all','trusted','company','person')),
  offered_to uuid references auth.users(id),                         -- filled in = only this colleague sees it: the answer to a free taxi or to a wish
  open_to_all_at timestamptz,          -- filled in = the chosen circle sees it first, all verified drivers from this moment
  status public.listing_status not null default 'draft',
  origin_place text not null check (length(btrim(origin_place)) between 2 and 120),
  origin_district public.licence_district not null,
  origin_airport text check (origin_airport in ('LCA','PFO')),
  destination_place text not null check (length(btrim(destination_place)) between 2 and 120),
  destination_district public.licence_district not null,
  destination_airport text check (destination_airport in ('LCA','PFO')),
  window_start timestamptz not null,
  window_end   timestamptz not null,
  duration_min integer not null check (duration_min between 5 and 360),
  seats integer not null check (seats between 1 and 8),
  bags  integer not null default 0 check (bags between 0 and 12),
  child_seats integer not null default 0 check (child_seats between 0 and 4),   -- a job: needed. A free taxi: on board
  accessible_car boolean not null default false,                     -- a job: the passenger needs a car for a wheelchair. A free taxi: the car is one
  -- Money, block 1: the fare of the passenger. It is regulated, so the app only records which fare applies and who collects it.
  fare_kind text check (fare_kind in ('meter','airport_fixed','already_paid','contract')),
  fare_eur numeric(8,2) check (fare_eur > 0 and fare_eur <> 'NaN'),                        -- empty for the meter: nobody knows it before the journey
  fare_collected_by text check (fare_collected_by in ('driver','job_giver')),
  -- Money, block 2: between the two professionals. They agree it freely. No limit and no suggestion from DROMOS.
  between_eur numeric(8,2) check (between_eur >= 0 and between_eur <> 'NaN'),
  between_payer text check (between_payer in ('driver','job_giver')),
  between_due_days integer not null default 0 check (between_due_days between 0 and 30),   -- 0 = on the day of the journey
  -- What stays with the driver, before fuel. Empty = not known before the journey.
  driver_gets_eur numeric(8,2) generated always as (case when between_eur is null then null else
    (case when fare_collected_by = 'driver' then fare_eur else 0 end) + (case between_payer when 'job_giver' then between_eur when 'driver' then -between_eur else 0 end) end) stored,
  customer_agrees_at timestamptz,                                    -- "my customer knows that a colleague drives and agrees"
  auto_confirm boolean not null default false,
  copy_no integer not null default 1 check (copy_no between 1 and 9),
  reserved_until timestamptz,
  answer_by timestamptz,                                             -- "I need an answer by": from this moment the job giver is asked, keep it open or take it back
  asked_giver_at timestamptz,                                        -- filled in by the clean-up job, so that the question comes only once
  publish_request_id uuid not null,
  created_at timestamptz not null default now(),
  published_at timestamptz,                                          -- first moment on the board, filled in by the database. The figures count from here
  updated_at timestamptz not null default now(),
  constraint window_order   check (window_end >= window_start and window_end - window_start <= interval '12 hours'),
  constraint real_trip      check (lower(regexp_replace(btrim(origin_place), '\s+', ' ', 'g')) <> lower(regexp_replace(btrim(destination_place), '\s+', ' ', 'g'))),
  constraint real_places    check (origin_place ~ '[^[:space:][:cntrl:][:punct:]\u00A0\u00AD\u180E\u2000-\u200F\u2028-\u202F\u205F-\u206F\u3000\uFEFF]'       -- not only spaces, dashes or signs that nobody can see. Letters of every script are fine
                              and destination_place ~ '[^[:space:][:cntrl:][:punct:]\u00A0\u00AD\u180E\u2000-\u200F\u2028-\u202F\u205F-\u206F\u3000\uFEFF]'),
  constraint money_by_kind  check (case when kind in ('empty_vehicle','return_wanted') then fare_kind is null and between_eur is null   -- a free taxi and a wish have no price
                                        else fare_kind is not null and fare_collected_by is not null and between_eur is not null end),
  constraint payer_known    check (coalesce(between_eur, 0) = 0 or between_payer is not null),
  constraint fare_known     check (coalesce(fare_kind, '') not in ('airport_fixed','contract') or fare_eur is not null),
  constraint paid_before    check (coalesce(fare_kind, '') <> 'already_paid' or fare_collected_by = 'job_giver'),
  constraint consent_first  check (not auto_confirm or kind not in ('passenger_job','cover_request') or customer_agrees_at is not null),
  constraint one_person     check ((audience = 'person') = (offered_to is not null)),
  constraint fleet_has_firm check ((kind <> 'fleet_job' and audience <> 'company') or company_id is not null),
  constraint reserved_has_deadline check ((status = 'reserved') = (reserved_until is not null)),
  constraint answer_in_time check (answer_by is null or (kind not in ('empty_vehicle','return_wanted') and answer_by <= window_start)),
  constraint same_request_once unique (owner_id, publish_request_id)
);
-- The same trip twice is refused unless the driver says "yes, a second car" (copy_no 2).
create unique index no_accidental_twin on public.listings
  (owner_id, kind, origin_district, destination_district, window_start, copy_no)
  where status in ('published','reserved','confirmed');
create index open_board on public.listings (side, window_start) where status = 'published';

-- Passenger data lives apart, because other people may see it at other moments.
create table public.listing_private (
  listing_id uuid primary key references public.listings(id) on delete cascade,
  passenger_name text check (length(passenger_name) <= 120), passenger_phone text check (length(passenger_phone) <= 40), pickup_detail text check (length(pickup_detail) <= 500),
  dropoff_detail text check (length(dropoff_detail) <= 500), flight_number text check (length(flight_number) <= 40),
  booking_ref text check (length(booking_ref) <= 60),      -- the number at the booking platform. Not in listings: there every approved driver would read it
  notes text check (length(notes) <= 1000)
);

-- One row per turn: somebody takes a job. "Declined" and "reassigned" are results of one turn, not of the listing.
-- taker_id = who tapped "Take it". driver_id = who DRIVES. Today both are the same person. They differ only when a fleet takes a job and names its driver later.
create table public.assignments (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id),
  taker_id   uuid not null references auth.users(id),
  driver_id  uuid references auth.users(id),                        -- empty only while a fleet has not chosen its driver yet
  vehicle_id uuid references public.vehicles(id),
  previous_id uuid references public.assignments(id),
  status public.assignment_status not null default 'reserved',
  busy tstzrange not null,
  request_id uuid not null,
  created_at timestamptz not null default now(),
  ended_at timestamptz,
  end_reason text,
  on_way_home boolean,                                               -- the driver's answer at "Finished": was this on your way home anyway? Empty = no answer
  giver_confirmed_at timestamptz,                                    -- the job giver says: yes, the trip took place. Both together make a filled return
  constraint same_tap_once unique (taker_id, request_id),
  -- the database itself refuses two overlapping journeys for the person who drives
  constraint no_overlap exclude using gist (driver_id with =, busy with &&) where (status in ('reserved','confirmed','in_progress'))
);
-- the database itself refuses two active turns on one listing
create unique index one_active_driver on public.assignments (listing_id) where status in ('reserved','confirmed','in_progress');

create table public.listing_events (
  id bigint generated always as identity primary key,
  listing_id uuid not null, assignment_id uuid, actor_id uuid,
  event text not null, details jsonb not null default '{}', created_at timestamptz not null default now()
);

-- Which papers are needed is a list the owner edits. The law and the Licensing Authority decide it, not the code.
create table public.required_documents (
  doc_type text primary key, label_el text not null, label_en text not null, required_from date not null default current_date,
  applies_to text not null default 'person' check (applies_to in ('person','vehicle'))   -- professional licence: person. Road use licence and insurance: vehicle
);
-- One row per uploaded paper. A renewal is a NEW row: the old paper stays valid until its own date, so an early renewal never blocks a driver.
create table public.driver_documents (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid not null references auth.users(id) on delete cascade,
  doc_type text not null references public.required_documents(doc_type),
  vehicle_id uuid references public.vehicles(id) on delete cascade,                       -- filled in for papers of a car
  expires_on date not null, approved boolean not null default false, approved_by uuid, approved_at timestamptz,
  created_at timestamptz not null default now()
);
create index documents_of_driver on public.driver_documents (driver_id, doc_type, expires_on desc) where approved;
create table public.driver_suspensions (
  id uuid primary key default gen_random_uuid(),
  driver_id uuid not null references auth.users(id), reason text not null, created_by uuid not null,
  starts_at timestamptz not null default now(), ends_at timestamptz, lifted_at timestamptz, lifted_by uuid
);
-- Rules that the owner changes in the admin area, without a developer.
create table public.platform_rules (name text primary key, value text not null, note text not null, changed_by uuid, changed_at timestamptz not null default now());
insert into public.platform_rules (name, value, note) values ('base_area', 'strict', 'strict: the trip starts in the base area of the taxi, or it starts at an airport and ends there. start_or_end: one of both ends. off: no check.');

-- One place decides whether a driver may work. Publish, accept, start and the message bot all call it.
create or replace function public.driver_block_reason(p_driver uuid, p_until timestamptz default now())
returns text language sql stable security definer set search_path = '' as $$
  select case
    when p_driver is null then 'not_signed_in'
    when exists (select 1 from public.driver_suspensions s where s.driver_id = p_driver and s.lifted_at is null
                 and s.starts_at <= now() and (s.ends_at is null or s.ends_at > now())) then 'account_suspended'
    when not exists (select 1 from public.driver_verification v where v.user_id = p_driver
                 and v.verification_status = 'approved') then 'licence_not_approved'
    when exists (select 1 from public.required_documents r where r.applies_to = 'person' and r.required_from <= current_date
                 and not exists (select 1 from public.driver_documents d where d.driver_id = p_driver and d.doc_type = r.doc_type and d.approved
                                 and d.expires_on >= (p_until at time zone 'Europe/Nicosia')::date)) then 'document_missing_or_expired'
  end $$;

-- Today the database keeps only one car per driver active. Somebody with a saloon and a van needs both, so this rule goes.
drop trigger if exists on_vehicle_active_change on public.vehicles;
-- The car for a journey: active, enough seats, room for a wheelchair if needed, all papers of the car valid until the end. The smallest one that fits.
create or replace function public.suitable_vehicle(p_driver uuid, p_seats integer, p_until timestamptz, p_accessible boolean default false)
returns uuid language sql stable security definer set search_path = '' as $$
  select c.id from public.vehicles c
   where c.owner_id = p_driver and c.is_active and c.seats >= p_seats and (not p_accessible or coalesce(c.wheelchair_accessible, false))
     and not exists (select 1 from public.required_documents r where r.applies_to = 'vehicle' and r.required_from <= current_date
                     and not exists (select 1 from public.driver_documents d where d.vehicle_id = c.id and d.doc_type = r.doc_type and d.approved
                                     and d.expires_on >= (p_until at time zone 'Europe/Nicosia')::date))
   order by c.seats, c.id limit 1 $$;

-- May this taxi take this trip? The strict value is the start value until the Licensing Authority has answered (10-COMPLIANCE.md, chapter 2).
create or replace function public.fits_base_area(p_driver uuid, p_from public.licence_district, p_from_airport text, p_to public.licence_district)
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((select case coalesce((select r.value from public.platform_rules r where r.name = 'base_area'), 'strict')
                            when 'off' then true when 'start_or_end' then v.licence_district in (p_from, p_to)
                            else v.licence_district = p_from or (p_from_airport is not null and v.licence_district = p_to) end
                   from public.driver_verification v where v.user_id = p_driver), false) $$;

-- Who a listing is offered to: everybody, the poster's trusted colleagues, the drivers of one company, or one person.
-- "trusted" is a later choice (19-FEATURE-BACKLOG.md). Then open_to_all_at stands ten minutes after publishing at most, and a job that starts within three hours goes to everybody at once.
create or replace function public.in_audience(p_listing_id uuid, p_driver uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((select l.audience = 'all' or l.open_to_all_at <= now() or l.offered_to = p_driver
      or (l.audience = 'trusted' and exists (select 1 from public.trusted_driver_links t where t.owner_id = l.owner_id and t.trusted_id = p_driver))
      or (l.audience = 'company' and exists (select 1 from public.corporate_members m where m.corporate_id = l.company_id and m.user_id = p_driver))
    from public.listings l where l.id = p_listing_id), false) $$;

-- One place decides whether the person who offers a listing may (still) do so. Publishing, taking, confirming and every way back to the board ask it.
create or replace function public.giver_block_reason(p_owner uuid, p_kind public.listing_kind, p_company uuid, p_until timestamptz)
returns text language sql stable security definer set search_path = '' as $$
  select case when p_kind = 'fleet_job' or (p_kind = 'passenger_job' and p_company is not null) then case
      when public.driver_block_reason(p_owner, p_until) = 'account_suspended' then 'account_suspended'
      when not exists (select 1 from public.corporate_accounts c where c.id = p_company
                       and (c.admin_id = p_owner or exists (select 1 from public.corporate_members m where m.corporate_id = c.id and m.user_id = p_owner))) then 'not_a_member_of_this_company'
      when not exists (select 1 from public.corporate_accounts c where c.id = p_company and c.is_active and c.approved_at is not null) then 'company_not_approved' end
    else public.driver_block_reason(p_owner, p_until) end $$;
-- Two people who do not want to work with each other. The people module replaces the answer with the list of blocks.
create or replace function public.keep_apart(p_a uuid, p_b uuid) returns boolean language sql stable security definer set search_path = '' as $$ select false $$;

-- The database guards two things for every caller (screens, message bot, office): who may publish, and which status may follow which.
-- Free taxi and wish: an approved driver. A job with a passenger: an approved driver, or a member of an approved company, who needs no taxi. Taking a job: approved drivers only.
create or replace function public.guard_listing()
returns trigger language plpgsql security definer set search_path = '' as $$
declare v_no text; v_until timestamptz := new.window_end + make_interval(mins => new.duration_min);
begin
  if tg_op = 'UPDATE' and old.status is distinct from new.status
     and not ((old.status::text || '>' || new.status::text) = any (array[
       'draft>published','draft>cancelled',
       'published>draft','published>reserved','published>confirmed','published>expired','published>cancelled',
       'reserved>published','reserved>confirmed','reserved>cancelled',
       'confirmed>published','confirmed>in_progress','confirmed>completed','confirmed>cancelled','confirmed>disputed',
       'in_progress>completed','in_progress>disputed',
       'completed>disputed','disputed>completed','disputed>cancelled'])) then
    raise exception using errcode = 'P0001', message = 'move_not_allowed: ' || old.status || ' to ' || new.status;
  end if;
  -- A job that comes back (no answer in time, or the driver dropped out) is offered again only while its owner may still publish. Otherwise it waits as a draft.
  -- The same question as at publishing, so a company that was switched off counts as well. And the history says why the listing is gone.
  if tg_op = 'UPDATE' and new.status = 'published' and old.status in ('reserved','confirmed') and public.giver_block_reason(new.owner_id, new.kind, new.company_id, v_until) is not null then
    new.status := 'draft';
    insert into public.listing_events (listing_id, actor_id, event) values (new.id, auth.uid(), 'withdrawn_owner_not_allowed');
  end if;
  if new.status = 'published' and (tg_op = 'INSERT' or old.status = 'draft') then
    if new.window_end <= now() then
      v_no := 'departure_passed';
    else
      v_no := public.giver_block_reason(new.owner_id, new.kind, new.company_id, v_until);
      if v_no is null and new.kind in ('empty_vehicle','return_wanted') and new.company_id is null then     -- the poster drives
        if not public.fits_base_area(new.owner_id, new.origin_district, new.origin_airport, new.destination_district) then v_no := 'outside_base_area';
        elsif public.suitable_vehicle(new.owner_id, new.seats, v_until, new.accessible_car) is null then v_no := 'no_suitable_vehicle'; end if;
      end if;
    end if;
    if v_no is not null then raise exception using errcode = 'P0001', message = v_no; end if;
    new.published_at := coalesce(new.published_at, now());
  end if;
  new.updated_at := now();
  return new;
end $$;
create trigger guard_listing before insert or update on public.listings for each row execute function public.guard_listing();

create or replace function public.accept_listing(p_listing_id uuid, p_request_id uuid)
returns table (won boolean, reason text, assignment_id uuid, reserved_until timestamptz)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare
  v_me  uuid := auth.uid();
  v_l   public.listings%rowtype;
  v_a   public.assignments%rowtype;
  v_no  text;
  v_car uuid;
  v_until timestamptz;
begin
  if v_me is null then return query select false, 'not_signed_in', null::uuid, null::timestamptz; return; end if;

  -- Taps of the same driver are handled one after the other. Different drivers do not wait here. One lock per call, so two calls can never wait for each other.
  perform pg_advisory_xact_lock(hashtextextended('driver:' || v_me::text, 0));

  -- Idempotency: the same request id always gets the same answer.
  -- The same answer only for the same listing and only while the turn is alive. Otherwise the app would show a job that this driver does not have.
  select * into v_a from public.assignments a where a.taker_id = v_me and a.request_id = p_request_id;
  if found then
    if v_a.listing_id is distinct from p_listing_id then return query select false, 'request_id_used_before', null::uuid, null::timestamptz; return; end if;
    if v_a.status not in ('reserved','confirmed','in_progress','completed','disputed') then return query select false, 'turn_is_over', null::uuid, null::timestamptz; return; end if;
    return query select true, 'accepted', v_a.id, (select l.reserved_until from public.listings l where l.id = v_a.listing_id); return;
  end if;

  select * into v_l from public.listings l where l.id = p_listing_id;
  if not found then return query select false, 'not_found', null::uuid, null::timestamptz; return; end if;
  v_until := v_l.window_end + make_interval(mins => v_l.duration_min);
  v_no := public.driver_block_reason(v_me, v_until);
  if v_no is not null then return query select false, v_no, null::uuid, null::timestamptz; return; end if;
  if v_l.owner_id = v_me then return query select false, 'own_listing', null::uuid, null::timestamptz; return; end if;
  if not public.in_audience(p_listing_id, v_me) then return query select false, 'not_found', null::uuid, null::timestamptz; return; end if;
  if (v_l.status = 'published' or (v_l.status = 'reserved' and v_l.reserved_until < now())) and public.giver_block_reason(v_l.owner_id, v_l.kind, v_l.company_id, v_until) is not null then
    return query select false, 'giver_not_available', null::uuid, null::timestamptz; return; end if;
  -- A free taxi or a wish has no price and no passenger yet. Nobody can "take" it: a colleague answers it with a job for this driver.
  if v_l.side = 'vehicle' then return query select false, 'answer_with_a_job', null::uuid, null::timestamptz; return; end if;
  v_car := public.suitable_vehicle(v_me, v_l.seats, v_until, v_l.accessible_car);
  v_no := case when not public.fits_base_area(v_me, v_l.origin_district, v_l.origin_airport, v_l.destination_district) then 'outside_base_area'
               when v_car is not null then null
               when not exists (select 1 from public.vehicles c where c.owner_id = v_me and c.is_active and c.seats >= v_l.seats) then 'no_vehicle_with_enough_seats'
               when v_l.accessible_car and not exists (select 1 from public.vehicles c where c.owner_id = v_me and c.is_active and c.seats >= v_l.seats and c.wheelchair_accessible) then 'no_accessible_car'
               else 'vehicle_papers_missing_or_expired' end;
  if v_no is not null then return query select false, v_no, null::uuid, null::timestamptz; return; end if;

  begin
    -- The decisive statement: it changes the row only if the listing is still free (or its reservation ran out).
    update public.listings l
       set status = (case when l.auto_confirm then 'confirmed' else 'reserved' end)::public.listing_status,
           reserved_until = case when l.auto_confirm then null
                                 when l.window_start < now() + interval '1 hour' then now() + interval '3 minutes'
                                 else now() + interval '10 minutes' end,
           updated_at = now()
     where l.id = p_listing_id and l.window_end > now()
       and (l.status = 'published' or (l.status = 'reserved' and l.reserved_until < now()))
    returning * into v_l;

    if not found then
      select * into v_l from public.listings l where l.id = p_listing_id;
      select * into v_a from public.assignments a where a.listing_id = p_listing_id and a.taker_id = v_me and a.status in ('reserved','confirmed','in_progress');
      if found then return query select true, 'accepted', v_a.id, v_l.reserved_until; return; end if;
      return query select false, case when v_l.window_end <= now() then 'departure_passed' else 'already_taken' end, null::uuid, null::timestamptz; return;
    end if;

    -- a reservation that ran out also ends here, before the clean-up job sees it. The history says so, because the record of the giver counts it
    with gone as (update public.assignments a set status = 'released', ended_at = now(), end_reason = 'reservation_timeout'
                   where a.listing_id = p_listing_id and a.status = 'reserved' returning a.id)
    insert into public.listing_events (listing_id, assignment_id, event) select p_listing_id, g.id, 'reservation_timeout' from gone g;

    insert into public.assignments (listing_id, taker_id, driver_id, vehicle_id, status, busy, request_id)
    values (p_listing_id, v_me, v_me, v_car, v_l.status::text::public.assignment_status,
            tstzrange(v_l.window_start, v_l.window_end + make_interval(mins => v_l.duration_min)), p_request_id)
    returning * into v_a;

    insert into public.listing_events (listing_id, assignment_id, actor_id, event) values (p_listing_id, v_a.id, v_me, 'accepted');
  exception when raise_exception then     -- for example too_many_given_back: a reason that the app can show, not a server error
    return query select false, sqlerrm, null::uuid, null::timestamptz; return;
  when exclusion_violation then
    -- Everything in this block is undone, so the listing is free for the next driver.
    return query select false, 'overlaps_your_other_job', null::uuid, null::timestamptz; return;
  end;
  return query select true, 'accepted', v_a.id, v_l.reserved_until;
end $$;
revoke all on function public.accept_listing(uuid, uuid) from public, anon;
grant execute on function public.accept_listing(uuid, uuid) to authenticated;

-- As soon as a job is agreed, the driver's own free taxi and wishes for the same time leave the board by themselves.
create or replace function public.withdraw_own_offers()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.status = 'confirmed' and new.driver_id is not null then
    with gone as (
      update public.listings l set status = 'draft'
       where l.owner_id = new.driver_id and l.id <> new.listing_id and l.side = 'vehicle' and l.company_id is null and l.status = 'published'
         and tstzrange(l.window_start, l.window_end + make_interval(mins => l.duration_min)) && new.busy
      returning l.id)
    insert into public.listing_events (listing_id, event) select g.id, 'withdrawn_driver_busy' from gone g;
  end if;
  return null;
end $$;
create trigger withdraw_own_offers after insert or update of status on public.assignments for each row execute function public.withdraw_own_offers();

-- The poster answers a reservation. Only the owner, only while it is reserved. A job with a passenger needs the tick "my customer agrees".
create or replace function public.answer_reservation(p_listing_id uuid, p_accept boolean, p_customer_agrees boolean default false)
returns table (done boolean, reason text)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare v_me uuid := auth.uid(); v_l public.listings%rowtype; v_a public.assignments%rowtype; v_yes boolean := coalesce(p_accept, false); v_no text; v_end text := 'declined_by_poster';
begin
  select * into v_l from public.listings l where l.id = p_listing_id and l.owner_id = v_me for update;
  if v_yes and not coalesce(p_customer_agrees, false) and v_l.kind in ('passenger_job','cover_request') and v_l.customer_agrees_at is null then
    return query select false, 'ask_your_customer_first'; return;
  end if;
  if v_l.id is null or v_l.status <> 'reserved' or v_l.reserved_until < now() then return query select false, 'not_waiting_for_your_answer'; return; end if;
  select * into v_a from public.assignments a where a.listing_id = p_listing_id and a.status = 'reserved';
  if v_yes then
    -- Between the tap of the driver and this answer one of the two may have lost the right to work, or one has blocked the other. The telephone numbers and the passenger open with a "yes", so ask again.
    v_no := public.giver_block_reason(v_me, v_l.kind, v_l.company_id, upper(v_a.busy));
    if v_no = 'document_missing_or_expired' and v_l.side = 'job' then v_no := null; end if;      -- the giver of a job does not drive: an ended paper of the giver does not spoil the agreement that is waiting
    if v_no is not null then return query select false, v_no; return; end if;
    if public.driver_block_reason(v_a.taker_id, upper(v_a.busy)) is not null or public.keep_apart(v_me, v_a.taker_id) then
      v_yes := false; v_no := 'released_driver_not_allowed'; v_end := 'driver_not_allowed';     -- the reservation ends, and the job is free for the next one
    end if;
  end if;
  update public.listings l
     set status = (case when v_yes then 'confirmed' else 'published' end)::public.listing_status, reserved_until = null, updated_at = now(),
         customer_agrees_at = coalesce(l.customer_agrees_at, case when v_yes and p_customer_agrees then now() end)
   where l.id = p_listing_id;
  update public.assignments a
     set status = (case when v_yes then 'confirmed' when v_no is null then 'declined' else 'released' end)::public.assignment_status,
         ended_at = case when v_yes then null else now() end, end_reason = case when v_yes then null else v_end end
   where a.id = v_a.id;
  insert into public.listing_events (listing_id, assignment_id, actor_id, event) values (p_listing_id, v_a.id, v_me, case when v_yes then 'confirmed' when v_no is null then 'declined' else v_no end);   -- with the turn it belongs to
  if v_no is not null then return query select false, 'driver_not_available'; return; end if;
  return query select true, case when v_yes then 'confirmed' else 'declined' end;
end $$;

-- Hand a confirmed job to a colleague in ONE transaction. The colleague calls it. Overlaps are refused by the database.
create table public.reassign_offers (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id), to_driver uuid not null references auth.users(id),
  status text not null default 'pending' check (status in ('pending','accepted','declined','expired','cancelled')),
  expires_at timestamptz not null default now() + interval '30 minutes'
);
create unique index one_pending_offer on public.reassign_offers (assignment_id) where status = 'pending';

create or replace function public.accept_reassignment(p_offer_id uuid)
returns table (done boolean, reason text)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare v_me uuid := auth.uid(); v_o public.reassign_offers%rowtype; v_old public.assignments%rowtype; v_l public.listings%rowtype; v_no text; v_new uuid; v_car uuid;
begin
  if v_me is null then return query select false, 'not_signed_in'; return; end if;
  perform pg_advisory_xact_lock(hashtextextended('driver:' || v_me::text, 0));
  -- The listing first, like every other step of a job. Otherwise a hand-over and a cancellation at the same moment wait for each other until the database stops one of them with an error.
  select l.* into v_l from public.reassign_offers o join public.assignments a on a.id = o.assignment_id join public.listings l on l.id = a.listing_id where o.id = p_offer_id and o.to_driver = v_me for update of l;
  if v_l.id is null then return query select false, 'offer_not_open'; return; end if;
  if v_l.owner_id = v_me then return query select false, 'own_listing'; return; end if;             -- nobody takes the own job and then reviews it
  if public.keep_apart(v_me, v_l.owner_id) then return query select false, 'offer_not_open'; return; end if;
  begin
    update public.reassign_offers o set status = 'accepted'
     where o.id = p_offer_id and o.to_driver = v_me and o.status = 'pending' and o.expires_at > now() returning * into v_o;
    if not found then return query select false, 'offer_not_open'; return; end if;
    update public.assignments a set status = 'reassigned', ended_at = now(), end_reason = 'handed_to_colleague'
     where a.id = v_o.assignment_id and a.status = 'confirmed' returning * into v_old;
    if not found then raise exception using errcode = 'P0001', message = 'job_no_longer_confirmed'; end if;
    if v_me in (v_old.taker_id, v_old.driver_id) then raise exception using errcode = 'P0001', message = 'already_your_job'; end if;
    if v_old.taker_id <> v_old.driver_id and public.keep_apart(v_me, v_old.taker_id) then raise exception using errcode = 'P0001', message = 'offer_not_open'; end if;   -- the job giver of an empty car
    v_car := public.suitable_vehicle(v_me, v_l.seats, upper(v_old.busy), v_l.accessible_car);
    v_no := coalesce(public.driver_block_reason(v_me, upper(v_old.busy)), case
      when not public.fits_base_area(v_me, v_l.origin_district, v_l.origin_airport, v_l.destination_district) then 'outside_base_area'
      when v_car is null then 'no_suitable_vehicle' end);
    if v_no is not null then raise exception using errcode = 'P0001', message = v_no; end if;
    insert into public.assignments (listing_id, taker_id, driver_id, vehicle_id, previous_id, status, busy, request_id)
    values (v_old.listing_id, case when v_old.taker_id = v_old.driver_id then v_me else v_old.taker_id end, v_me, v_car, v_old.id, 'confirmed', v_old.busy, p_offer_id) returning id into v_new;
    insert into public.listing_events (listing_id, assignment_id, actor_id, event) values (v_old.listing_id, v_new, v_me, 'reassigned');
  exception
    when exclusion_violation then return query select false, 'overlaps_your_other_job'; return;
    when raise_exception     then return query select false, sqlerrm; return;
  end;
  return query select true, 'reassigned';
end $$;

-- Start and finish. Only the person who drives. "Finish" also works when nobody pressed start.
-- At "Finished" the driver answers one question: was this on your way home anyway? The answer may also come later, but it can be given only once.
create or replace function public.move_job(p_listing_id uuid, p_step text, p_on_way_home boolean default null)
returns table (done boolean, reason text)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare v_me uuid := auth.uid(); v_l public.listings%rowtype; v_a public.assignments%rowtype; v_no text;
begin
  select * into v_l from public.listings l where l.id = p_listing_id for update;
  select * into v_a from public.assignments a where a.listing_id = p_listing_id and a.driver_id = v_me and a.status in ('confirmed','in_progress','completed');
  if v_a.id is null then return query select false, 'not_your_job'; return; end if;
  if p_step = 'start' then
    if v_l.status = 'in_progress' then return query select true, 'started'; return; end if;
    if v_l.status <> 'confirmed' then return query select false, 'not_confirmed'; return; end if;
    if now() < v_l.window_start - interval '60 minutes' then return query select false, 'too_early'; return; end if;
    v_no := public.driver_block_reason(v_me); if v_no is not null then return query select false, v_no; return; end if;
    update public.listings l set status = 'in_progress' where l.id = p_listing_id;
    update public.assignments a set status = 'in_progress' where a.id = v_a.id;
  elsif p_step = 'complete' then
    if v_l.status = 'completed' then
      update public.assignments a set on_way_home = coalesce(a.on_way_home, p_on_way_home) where a.id = v_a.id;
      return query select true, 'completed'; return;
    end if;
    if v_l.status not in ('confirmed','in_progress') then return query select false, 'not_running'; return; end if;
    if now() < v_l.window_start then return query select false, 'too_early'; return; end if;
    update public.listings l set status = 'completed' where l.id = p_listing_id;
    update public.assignments a set status = 'completed', ended_at = now(), on_way_home = p_on_way_home where a.id = v_a.id;
  else return query select false, 'unknown_step'; return; end if;
  insert into public.listing_events (listing_id, assignment_id, actor_id, event) values (p_listing_id, v_a.id, v_me, p_step);
  return query select true, case p_step when 'start' then 'started' else 'completed' end;
end $$;

-- The job giver confirms that the trip took place. A second tap changes nothing.
create or replace function public.confirm_trip(p_listing_id uuid)
returns table (done boolean, reason text)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare v_me uuid := auth.uid(); v_a uuid; v_first boolean;
begin
  select a.id, a.giver_confirmed_at is null into v_a, v_first from public.assignments a join public.listings l on l.id = a.listing_id
   where l.id = p_listing_id and l.owner_id = v_me and l.status = 'completed' and a.status = 'completed' for update of a;
  if v_a is null then return query select false, 'not_your_finished_job'; return; end if;
  if v_first then
    update public.assignments a set giver_confirmed_at = now() where a.id = v_a;
    insert into public.listing_events (listing_id, assignment_id, actor_id, event) values (p_listing_id, v_a, v_me, 'giver_confirmed');
  end if;
  return query select true, 'confirmed';
end $$;

-- Cancel before the journey. The poster ends the listing. A taker who drops out gives it back to the board at once.
-- The database writes down how many hours were left, nobody has to argue about "late" afterwards.
create or replace function public.cancel_job(p_listing_id uuid, p_reason text)
returns table (done boolean, reason text, hours_before numeric)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare v_me uuid := auth.uid(); v_l public.listings%rowtype; v_a public.assignments%rowtype; v_h numeric; v_new public.listing_status;
begin
  select * into v_l from public.listings l where l.id = p_listing_id for update;
  select * into v_a from public.assignments a where a.listing_id = p_listing_id and a.status in ('reserved','confirmed');
  if v_l.id is null or v_me is null or not (v_l.owner_id = v_me or coalesce(v_a.taker_id = v_me or v_a.driver_id = v_me, false)) then
    return query select false, 'not_your_job', null::numeric; return; end if;
  if v_l.status not in ('draft','published','reserved','confirmed') then return query select false, 'already_started_or_closed', null::numeric; return; end if;
  -- When the agreed time is over there is nothing left to cancel: the driver finishes, or one side reports a problem. Otherwise the giver makes a driven job vanish, and the driver loses the telephone number,
  -- the review and the way to report it. And a driver who did not come would turn the no-show into a cancellation.
  if v_l.status = 'confirmed' and v_l.window_end <= now() then return query select false, 'too_late_report_a_problem', null::numeric; return; end if;
  if length(btrim(coalesce(p_reason, ''))) < 3 then return query select false, 'reason_missing', null::numeric; return; end if;
  v_h := round(extract(epoch from v_l.window_start - now()) / 3600, 1);
  v_new := case when v_l.owner_id = v_me or v_l.window_end <= now() then 'cancelled' else 'published' end;
  update public.assignments a set status = 'cancelled', ended_at = now(), end_reason = case when v_l.owner_id = v_me then 'cancelled_by_poster' else 'cancelled_by_taker' end where a.id = v_a.id;
  update public.listings l set status = v_new, reserved_until = null where l.id = p_listing_id returning l.status into v_new;
  insert into public.listing_events (listing_id, assignment_id, actor_id, event, details)
  values (p_listing_id, v_a.id, v_me, 'cancelled', jsonb_build_object('by', case when v_l.owner_id = v_me then 'poster' else 'taker' end, 'drives', coalesce(v_a.driver_id = v_me, false), 'reason', left(p_reason, 300), 'hours_before', v_h, 'was', v_l.status));
  return query select true, v_new::text, v_h;
end $$;

-- "The other side did not come." From 15 minutes after the agreed time, for 24 hours. Who offered a job may ask for another driver in the same tap.
create or replace function public.report_no_show(p_listing_id uuid, p_find_other boolean default false)
returns table (done boolean, reason text)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare v_me uuid := auth.uid(); v_l public.listings%rowtype; v_a public.assignments%rowtype; v_again boolean; v_against text; v_no text;
begin
  select * into v_l from public.listings l where l.id = p_listing_id for update;
  select * into v_a from public.assignments a where a.listing_id = p_listing_id and a.status in ('confirmed','in_progress');
  if v_a.id is null or v_me is null or not (v_l.owner_id = v_me or v_a.taker_id = v_me or v_a.driver_id = v_me) then return query select false, 'not_your_job'; return; end if;
  if now() < v_l.window_end + interval '15 minutes' then return query select false, 'too_early'; return; end if;
  if now() > v_l.window_end + interval '24 hours'   then return query select false, 'too_late'; return; end if;
  v_against := case when v_a.driver_id = v_me then 'passenger' else 'driver' end;
  v_no := public.giver_block_reason(v_l.owner_id, v_l.kind, v_l.company_id, now() + interval '30 minutes' + make_interval(mins => v_l.duration_min));
  v_again := p_find_other and v_l.owner_id = v_me and v_l.side = 'job' and v_l.status = 'confirmed' and v_no is null;       -- otherwise the office looks for the other driver
  if v_again then
    update public.assignments a set status = 'no_show', ended_at = now(), end_reason = 'driver_did_not_come' where a.id = v_a.id;
    update public.listings l set status = 'published', window_start = now(), window_end = now() + interval '30 minutes', answer_by = null where l.id = p_listing_id;
  else
    update public.assignments a set status = 'disputed', end_reason = v_against || '_did_not_come' where a.id = v_a.id;
    update public.listings l set status = 'disputed' where l.id = p_listing_id;
  end if;
  insert into public.listing_events (listing_id, assignment_id, actor_id, event, details)
  values (p_listing_id, v_a.id, v_me, 'no_show_reported', jsonb_build_object('against', v_against, 'answer_until', now() + interval '24 hours'));
  return query select true, case when v_again then 'published_again' else 'disputed' end;
end $$;

-- "Something went wrong": either side, from one hour before the start until seven days after the planned end. The job stops and an administrator sees it.
-- Passengers still have to travel: the job giver publishes a new job from the place where they stand. The old one is not in the way.
create or replace function public.report_problem(p_listing_id uuid, p_kind text)
returns table (done boolean, reason text)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare v_me uuid := auth.uid(); v_l public.listings%rowtype; v_a public.assignments%rowtype;
begin
  select * into v_l from public.listings l where l.id = p_listing_id for update;
  select * into v_a from public.assignments a where a.listing_id = p_listing_id and a.status in ('confirmed','in_progress','completed') order by a.created_at desc limit 1;
  if v_a.id is null or v_me is null or not (v_l.owner_id = v_me or v_a.taker_id = v_me or v_a.driver_id = v_me) then return query select false, 'not_your_job'; return; end if;
  if p_kind not in ('car_broke_down','accident','customer_refused','other') then return query select false, 'unknown_kind'; return; end if;   -- only the kind: no health data, no photos
  if now() < v_l.window_start - interval '60 minutes' then return query select false, 'too_early_use_cancel'; return; end if;
  if now() > v_l.window_end + make_interval(mins => v_l.duration_min) + interval '7 days' then return query select false, 'too_late'; return; end if;
  update public.assignments a set status = 'disputed', end_reason = p_kind where a.id = v_a.id;
  update public.listings l set status = 'disputed' where l.id = p_listing_id;
  insert into public.listing_events (listing_id, assignment_id, actor_id, event, details)
  values (p_listing_id, v_a.id, v_me, 'problem_reported', jsonb_build_object('kind', p_kind, 'was', v_l.status, 'answer_until', now() + interval '24 hours'));
  return query select true, 'disputed';
end $$;

-- Both sides write down what happened, in their own words. The app decides nothing.
create or replace function public.answer_problem(p_listing_id uuid, p_text text)
returns table (done boolean, reason text)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare v_me uuid := auth.uid(); v_a public.assignments%rowtype;
begin
  select a.* into v_a from public.assignments a join public.listings l on l.id = a.listing_id
   where a.listing_id = p_listing_id and a.status = 'disputed' and l.status = 'disputed' and v_me in (l.owner_id, a.taker_id, a.driver_id);
  if v_a.id is null then return query select false, 'no_open_problem'; return; end if;
  if length(btrim(coalesce(p_text, ''))) < 3 then return query select false, 'text_missing'; return; end if;
  -- both sides and the office read every answer: five of each person for one problem are enough
  if (select count(*) from public.listing_events e where e.listing_id = p_listing_id and e.assignment_id = v_a.id and e.actor_id = v_me and e.event = 'problem_answer') >= 5 then return query select false, 'too_many_answers'; return; end if;
  insert into public.listing_events (listing_id, assignment_id, actor_id, event, details) values (p_listing_id, v_a.id, v_me, 'problem_answer', jsonb_build_object('text', left(p_text, 500)));
  return query select true, 'stored';
end $$;

-- An administrator closes it, with a note. The result counts for the reliability of the driver. It says nothing about money.
create or replace function public.close_problem(p_listing_id uuid, p_result text, p_note text)
returns table (done boolean, reason text)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare v_me uuid := auth.uid(); v_a uuid;
begin
  if not exists (select 1 from public.admin_users u where u.user_id = v_me) then return query select false, 'not_allowed'; return; end if;
  if p_result not in ('completed','cancelled','no_show') then return query select false, 'unknown_result'; return; end if;
  if length(btrim(coalesce(p_note, ''))) < 3 then return query select false, 'note_missing'; return; end if;
  update public.listings l set status = (case p_result when 'completed' then 'completed' else 'cancelled' end)::public.listing_status where l.id = p_listing_id and l.status = 'disputed';
  if not found then return query select false, 'no_open_problem'; return; end if;
  update public.assignments a set status = p_result::public.assignment_status, ended_at = now() where a.listing_id = p_listing_id and a.status = 'disputed' returning a.id into v_a;
  insert into public.listing_events (listing_id, assignment_id, actor_id, event, details) values (p_listing_id, v_a, v_me, 'problem_closed', jsonb_build_object('result', p_result, 'note', left(p_note, 500)));
  return query select true, p_result;
end $$;

-- Called every minute by the scheduler. Running it twice, late or in parallel does no harm.
create or replace function public.expire_listings()
returns table (reservations_released integer, listings_expired integer, jobs_closed integer, givers_asked integer)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare v_r integer; v_e integer; v_c integer; v_q integer;
begin
  with freed as (
    update public.listings l set status = 'published', reserved_until = null, updated_at = now()
     where l.id in (select x.id from public.listings x where x.status = 'reserved' and x.reserved_until < now() for update skip locked)
    returning l.id),
  rel as (
    update public.assignments a set status = 'released', ended_at = now(), end_reason = 'reservation_timeout'
      from freed f where a.listing_id = f.id and a.status = 'reserved' returning a.listing_id, a.id, a.driver_id)
  , ev as (insert into public.listing_events (listing_id, assignment_id, actor_id, event) select r.listing_id, r.id, null::uuid, 'reservation_timeout' from rel r returning 1)
  select count(*) into v_r from ev;
  with gone as (
    update public.listings l set status = 'expired', updated_at = now()
     where l.id in (select x.id from public.listings x where x.status = 'published' and x.window_end < now() for update skip locked)
    returning l.id)
  , ev as (insert into public.listing_events (listing_id, event) select g.id, 'expired' from gone g returning 1)
  select count(*) into v_e from ev;
  -- 24 hours after the planned end nobody has said anything: the journey counts as done, marked as closed by the system.
  with done as (
    update public.listings l set status = 'completed'
     where l.id in (select x.id from public.listings x where x.status in ('confirmed','in_progress')
                    and x.window_end + make_interval(mins => x.duration_min) + interval '24 hours' < now() for update skip locked)
    returning l.id)
  , turn as (update public.assignments a set status = 'completed', ended_at = now(), end_reason = 'closed_by_system' from done d where a.listing_id = d.id and a.status in ('confirmed','in_progress') returning a.listing_id, a.id)
  , ev as (insert into public.listing_events (listing_id, assignment_id, event) select t.listing_id, t.id, 'completed_by_system' from turn t returning 1)
  select count(*) into v_c from ev;
  -- "I need an answer by" has passed and no driver took the job: ask the job giver once, keep it open or take it back.
  with due as (
    update public.listings l set asked_giver_at = now()
     where l.id in (select x.id from public.listings x where x.status = 'published' and x.answer_by <= now() and x.asked_giver_at is null for update skip locked)
       and l.asked_giver_at is null
    returning l.id)
  , ev as (insert into public.listing_events (listing_id, event) select d.id, 'no_driver_in_time' from due d returning 1)
  select count(*) into v_q from ev;
  return query select v_r, v_e, v_c, v_q;
end $$;
revoke all on function public.answer_reservation(uuid, boolean, boolean), public.accept_reassignment(uuid), public.expire_listings(),
  public.move_job(uuid, text, boolean), public.confirm_trip(uuid), public.cancel_job(uuid, text), public.report_no_show(uuid, boolean),
  public.report_problem(uuid, text), public.answer_problem(uuid, text), public.close_problem(uuid, text, text) from public, anon;
revoke all on function public.expire_listings(), public.guard_listing(), public.withdraw_own_offers(), public.driver_block_reason(uuid, timestamptz), public.in_audience(uuid, uuid),
  public.giver_block_reason(uuid, public.listing_kind, uuid, timestamptz), public.keep_apart(uuid, uuid),
  public.suitable_vehicle(uuid, integer, timestamptz, boolean), public.fits_base_area(uuid, public.licence_district, text, public.licence_district) from public, anon, authenticated;
grant execute on function public.answer_reservation(uuid, boolean, boolean), public.accept_reassignment(uuid),
  public.move_job(uuid, text, boolean), public.confirm_trip(uuid), public.cancel_job(uuid, text), public.report_no_show(uuid, boolean),
  public.report_problem(uuid, text), public.answer_problem(uuid, text), public.close_problem(uuid, text, text) to authenticated;

-- Who may READ what. Nobody writes to these tables directly: every change goes through the functions above or the server.
-- The helper runs with the owner's rights, so the rules never ask each other in a circle.
create or replace function public.my_part(p_listing_id uuid)
returns text language sql stable security definer set search_path = '' as $$
  select case
    when exists (select 1 from public.listings l where l.id = p_listing_id and l.owner_id = auth.uid()) then 'poster'
    when exists (select 1 from public.assignments a where a.listing_id = p_listing_id and auth.uid() in (a.taker_id, a.driver_id)
                 and a.status in ('confirmed','in_progress','completed','disputed')) then 'other_side'
    when exists (select 1 from public.assignments a where a.listing_id = p_listing_id and auth.uid() in (a.taker_id, a.driver_id)) then 'former_or_waiting' end $$;
create or replace function public.i_may_see(p_listing_id uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select public.driver_block_reason(auth.uid()) is null and public.in_audience(p_listing_id, auth.uid()) $$;
revoke all on function public.my_part(uuid), public.i_may_see(uuid) from public, anon;
grant execute on function public.my_part(uuid), public.i_may_see(uuid) to authenticated;

alter table public.listings enable row level security;          alter table public.listing_private enable row level security;
alter table public.assignments enable row level security;       alter table public.listing_events enable row level security;
alter table public.driver_documents enable row level security;  alter table public.driver_suspensions enable row level security;
alter table public.reassign_offers enable row level security;     alter table public.required_documents enable row level security;
alter table public.platform_rules enable row level security;     -- no rule for normal accounts: only the server reads and changes it
revoke all on public.platform_rules, public.required_documents, public.listings, public.listing_private, public.assignments, public.listing_events, public.driver_documents, public.driver_suspensions, public.reassign_offers from anon, authenticated;
grant select on public.required_documents, public.listings, public.listing_private, public.assignments, public.listing_events, public.driver_documents, public.driver_suspensions, public.reassign_offers to authenticated;

create policy board_or_mine   on public.listings           for select to authenticated using (public.my_part(id) is not null or (status = 'published' and window_end > now() and public.i_may_see(id)));
-- Passenger details: the poster who typed them, and the other side from the confirmation until 24 hours after the journey, longer only during a dispute. A clean-up job deletes them after 30 days.
create policy both_sides_only on public.listing_private    for select to authenticated using (public.my_part(listing_id) = 'poster' or (public.my_part(listing_id) = 'other_side'
  and exists (select 1 from public.listings l where l.id = listing_id and (l.status = 'disputed' or l.window_end + make_interval(mins => l.duration_min) + interval '24 hours' > now()))));
create policy my_turns        on public.assignments        for select to authenticated using ((select auth.uid()) in (taker_id, driver_id) or public.my_part(listing_id) = 'poster');
-- The giver reads the whole history of the listing. The other side reads the own turn: why an earlier driver gave the job back (illness, telephone numbers in a free text) is not the next driver's business.
create policy both_sides      on public.listing_events     for select to authenticated using (case public.my_part(listing_id) when 'poster' then true
  when 'other_side' then actor_id = (select auth.uid()) or assignment_id in (select a.id from public.assignments a where (select auth.uid()) in (a.taker_id, a.driver_id)) else false end);
create policy papers_list     on public.required_documents for select to authenticated using (true);
create policy my_documents    on public.driver_documents   for select to authenticated using (driver_id = (select auth.uid()));
create policy my_suspensions  on public.driver_suspensions for select to authenticated using (driver_id = (select auth.uid()));
create policy my_offers       on public.reassign_offers    for select to authenticated using (to_driver = (select auth.uid())
  or exists (select 1 from public.assignments a where a.id = assignment_id and a.driver_id = (select auth.uid())));
