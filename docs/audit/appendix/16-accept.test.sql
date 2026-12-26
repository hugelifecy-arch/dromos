-- DROMOS, one exact test inside the database, as a pattern for all others. Belongs to 16-TESTING-PLAN.md, chapter 7.12 (finding QA-02).
-- What it is: a test for the tool pgTAP. It checks who gets a job, what the others are told, and that nobody can change a listing past the functions.
-- Place in the repository: supabase/tests/accept.test.sql. Run it with "supabase test db". It needs the tables of 07-target-model.sql.
-- State on 24 December 2026: the statements were run in a local copy with those tables, 7 of 7 right. When the function and its rules were broken on
--   purpose, 5 of 7 failed, as they must. pgTAP itself was not installed there, four small functions of the same names took its place.
--   So "supabase test db" was not run. NOT part of the product yet.
begin;
select plan(7);

-- The scene: a job giver, two approved drivers from Paphos with one car each, one open job, and one job whose time has passed. All invented.
insert into auth.users (id, email, aud, role) values
  ('00000000-0000-0000-0000-0000000000f1', 'giver@example.test', 'authenticated', 'authenticated'),
  ('00000000-0000-0000-0000-0000000000d1', 'driver-one@example.test', 'authenticated', 'authenticated'),
  ('00000000-0000-0000-0000-0000000000d2', 'driver-two@example.test', 'authenticated', 'authenticated');
insert into public.driver_verification (user_id, licence_number, licence_district, taxi_type, vehicle_plate, verification_status)
  select id, 'TEST-' || right(id::text, 2), 'paphos', 'urban', 'TEST ' || right(id::text, 2), 'approved' from auth.users where email like '%@example.test';
insert into public.vehicles (owner_id, make, model, year, plate, seats, is_active)
  select id, 'Test', 'Car', 2024, 'TEST ' || right(id::text, 2), 4, true from auth.users where email like 'driver-%@example.test';
insert into public.listings (id, kind, owner_id, status, origin_place, origin_district, destination_place, destination_district, destination_airport,
    window_start, window_end, duration_min, seats, fare_kind, fare_collected_by, between_eur, customer_agrees_at, auto_confirm, publish_request_id)
  select id, 'passenger_job', '00000000-0000-0000-0000-0000000000f1', 'published', 'Paphos', 'paphos', 'Larnaca Airport', 'larnaca', 'LCA',
    now() + days * interval '1 day', now() + days * interval '1 day', 100, 3, 'meter', 'driver', 0, now(), true, gen_random_uuid()
  from (values ('00000000-0000-0000-0000-0000000000a1'::uuid, 3), ('00000000-0000-0000-0000-0000000000a2'::uuid, 5)) as l (id, days);
update public.listings set window_start = now() - interval '1 hour', window_end = now() - interval '1 hour' where id = '00000000-0000-0000-0000-0000000000a2';

-- From here on the database sees driver one, exactly as if they had signed in on their phone.
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000d1","role":"authenticated"}';
select is((select won from public.accept_listing('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-0000000000e1')),
  true, 'an approved driver gets an open job');
select is((select won from public.accept_listing('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-0000000000e1')),
  true, 'the same tap once more gets the same answer');
select is((select reason from public.accept_listing('00000000-0000-0000-0000-0000000000a2', '00000000-0000-0000-0000-0000000000e2')),
  'departure_passed', 'a job whose time has passed is refused, with the reason');
select throws_ok($$ update public.listings set between_eur = 500 $$, '42501', null, 'a driver cannot change a listing past the functions');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000d2","role":"authenticated"}';
select is((select reason from public.accept_listing('00000000-0000-0000-0000-0000000000a1', '00000000-0000-0000-0000-0000000000e3')),
  'already_taken', 'the second driver is told who comes too late');

reset role;
select is((select count(*)::int from public.assignments where listing_id = '00000000-0000-0000-0000-0000000000a1'), 1, 'one turn is stored, not two');
select is((select string_agg(driver_id::text, ' and ') from public.assignments where listing_id = '00000000-0000-0000-0000-0000000000a1'),
  '00000000-0000-0000-0000-0000000000d1', 'the stored driver is the one who was told "yes"');

select * from finish();
rollback;
