-- DROMOS: the run log, the question "which timer is late?" and four timers. Belongs to 12-INFRASTRUCTURE.md, chapter 12 (finding BE-09).
-- State on 24 December 2026: NOT part of the product yet. Run log, question and the commands inside the timers were tested in a local copy
-- with invented data. The calls of cron.schedule were tested against a stand-in, because the timer extension of Supabase was not there.
-- Needs first: the new model for listings with all its parts, the private people module included (the order stands in 08-DATABASE-AUDIT.md,
-- chapter 15.2), and the extension "Supabase Cron", switched on in the dashboard.
-- 07-owner-figures.sql creates the same table job_runs. Whichever file comes second finds it there and leaves it alone.
-- Not in this file, because their functions are not written yet: reminders before a trip, the reminder before a paper ends, the weekly figures.

-- One line per successful run. No line = the alarm. The job itself never has to report a failure.
create table if not exists public.job_runs (
  job text not null, finished_at timestamptz not null default now(), ok boolean not null, note text);
create index if not exists job_runs_latest on public.job_runs (job, finished_at desc);
alter table public.job_runs enable row level security;
revoke all on public.job_runs from anon, authenticated;

-- Which timer is late? Empty answer = all is well. The minutes say after how much silence the alarm comes.
-- The last three are not timers of this file: the sender (started by the hosting), the twelve questions of the night and the nightly copy write their
-- own lines. Until one of them runs it is reported as late. Take its line out until then, and put it back on the day it starts.
create or replace function public.late_jobs()
returns table (job text, last_success timestamptz, allowed_minutes integer)
language sql stable security definer set search_path = '' as $$
  select w.job, max(r.finished_at) filter (where r.ok), w.allowed
    from (values ('expire_listings', 5), ('people_housekeeping', 45), ('regular_trips', 1800), ('night_clean_up', 1800),
                 ('send_notices', 5), ('night_check', 1800), ('night_backup', 1800)) as w(job, allowed)
    left join public.job_runs r on r.job = w.job
   group by w.job, w.allowed
  having coalesce(max(r.finished_at) filter (where r.ok), '-infinity'::timestamptz) < now() - make_interval(mins => w.allowed)
$$;
revoke all on function public.late_jobs() from public, anon, authenticated;

-- Timers inside the database (Supabase Cron). Times are UTC. Every timer may run twice without harm.

-- Every minute: ends old listings, frees reservations that ran out, closes trips after 24 hours.
select cron.schedule('expire-listings', '* * * * *', $job$
  with r as (select * from public.expire_listings())
  insert into public.job_runs (job, ok, note)
  select 'expire_listings', true, format('released %s, expired %s, closed %s', r.reservations_released, r.listings_expired, r.jobs_closed) from r;
$job$);

-- Every 15 minutes: when a paper has ended, the own entries leave the list, and when a suspension is over, the badge comes back. Passenger names and
-- telephone numbers are deleted after 30 days (90 while a dispute is open), applications without a confirmed e-mail address after 48 hours.
-- Nothing else does this: without this timer the passenger details are hidden after 24 hours, but stay in the database for ever.
select cron.schedule('people-housekeeping', '*/15 * * * *', $job$
  with r as (select public.people_housekeeping() as x)
  insert into public.job_runs (job, ok, note) select 'people_housekeeping', true, r.x::text from r;
$job$);

-- Every night: publishes the regular trips of the next three days.
select cron.schedule('regular-trips', '10 0 * * *', $job$
  with r as (select * from public.publish_regular_trips())
  insert into public.job_runs (job, ok, note) select 'regular_trips', true, coalesce(string_agg(r.outcome || ': ' || r.trips, '; '), 'no regular trips') from r;
$job$);

-- Every night: turns single product events older than 90 days into daily totals, and shortens the two logs.
select cron.schedule('night-clean-up', '40 0 * * *', $job$
  with r as (select public.fold_events() as n)
  insert into public.job_runs (job, ok, note) select 'night_clean_up', true, format('single events folded %s', r.n) from r;
  delete from public.job_runs where finished_at < now() - interval '7 days';
  delete from cron.job_run_details where end_time < now() - interval '7 days';
$job$);

-- Later, the deletion by age (08-retention.sql). Switch it on only when the lawyer has confirmed the periods, and after you have looked for one week at the
-- numbers of "select * from public.apply_retention(true);", which only counts. Then remove the dashes, and add ('retention', 1800) to late_jobs().
-- select cron.schedule('retention', '50 0 * * *', $job$
--   with r as (select * from public.apply_retention(false))
--   insert into public.job_runs (job, ok, note)
--   select 'retention', true, coalesce(string_agg(r.what || ': ' || r.rows_affected, '; ') filter (where r.rows_affected > 0), 'nothing to delete') from r;
-- $job$);
