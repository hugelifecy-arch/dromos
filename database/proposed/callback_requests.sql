-- ============================================
-- DROMOS - Call-back requests (proposed, not applied)
-- ============================================
-- A visitor leaves a phone number on the start page and the office calls back.
--
-- This file is not in the folder supabase on purpose: files there can be applied
-- automatically, and this one waits for the decision of the owner. After the
-- decision it moves to supabase/migrations with the next free number, and the path
-- in src/lib/services/callback/request.test.ts changes with it.
--
-- This file makes three things:
--   1. public.callback_requests: one row per phone number. Only administrators
--      can read the rows, mark one as called and delete it.
--   2. public.request_callback(): the only way in for a visitor. It checks
--      every value, stores the request and has a brake against floods.
--   3. A daily job in the database that deletes rows older than 175 days, so
--      that no number stays longer than six months.
--
-- The app does not use any of this yet. The form and the list for the office
-- stay switched off in the app until this file is applied.
--
-- The app checks the same values before it sends them, see
-- src/lib/services/callback/request.ts. The test next to that file compares the
-- two.
--
-- The whole file is one transaction: either everything is there afterwards or
-- nothing. It needs the extension pg_cron and stops with an error without it.
--
-- Try it on a copy of the database first:
--   psql -v ON_ERROR_STOP=1 -d <copy> -f database/proposed/callback_requests.sql
-- pg_cron works in one database of a server only (setting cron.database_name).
-- On another copy leave out the two statements of part 3 by hand, and in the way
-- back the line with cron.unschedule.
--
-- The way back. It deletes all stored requests. The extension stays, because
-- other jobs may use it:
--   begin;
--   select cron.unschedule('delete-old-callback-requests');
--   drop function public.request_callback(text, text, text, text, text, text);
--   drop table public.callback_requests;
--   commit;

begin;

-- --------------------------------------------
-- 1. Table
-- --------------------------------------------
create table public.callback_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null unique,
  district text not null,
  side text not null,           -- drive: drives a taxi, give: has jobs to give
  language text not null,       -- the language the visitor prefers
  source text,                  -- where the visitor heard of Dromos, may be empty
  created_at timestamptz not null default now(),
  called_at timestamptz,        -- empty until somebody has called

  constraint callback_requests_name_length
    check (char_length(name) between 2 and 80),
  -- No space at the ends, single spaces between words.
  constraint callback_requests_name_spaces
    check (name !~ '^ | $|  '),
  -- No line breaks or other control characters, no marks that turn the direction
  -- of writing, no other kind of space than the plain one. Written as numbers,
  -- because the meaning of \s depends on the settings of the database.
  constraint callback_requests_name_characters
    check (name !~ '[\u0000-\u001f\u007f-\u00a0\u061c\u1680\u2000-\u200a\u200e\u200f\u2028-\u202f\u205f\u2066-\u2069\u3000\ufeff]'),
  -- International form. A number in Cyprus has exactly 8 digits after +357.
  constraint callback_requests_phone_format
    check (phone ~ '^\+(357[0-9]{8}|(?!357)[1-9][0-9]{7,14})$'),
  constraint callback_requests_district_known
    check (district in ('nicosia', 'limassol', 'larnaca', 'paphos', 'famagusta')),
  constraint callback_requests_side_known
    check (side in ('drive', 'give')),
  constraint callback_requests_language_known
    check (language in ('el', 'en', 'ru', 'ka', 'tr', 'other')),
  constraint callback_requests_source_known
    check (source in ('colleague', 'group', 'facebook', 'rank', 'google', 'other'))
);

comment on table public.callback_requests is
  'Phone numbers that visitors left so that the office calls back. Rows older than 175 days are deleted every night.';

-- A database keeps samples of the stored values in its statistics, also after
-- the rows are deleted. That is switched off for names and numbers.
alter table public.callback_requests
  alter column name set statistics 0,
  alter column phone set statistics 0;

alter table public.callback_requests enable row level security;

-- New tables get rights for these two roles automatically. Take all of them
-- away, then give only what the list for the office needs.
revoke all on table public.callback_requests from anon, authenticated;
grant select, delete, update (called_at) on table public.callback_requests to authenticated;

create policy "Admins can view callback requests"
  on public.callback_requests for select
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

create policy "Admins can mark callback requests as called"
  on public.callback_requests for update
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

create policy "Admins can delete callback requests"
  on public.callback_requests for delete
  using (exists (select 1 from public.admin_users where user_id = auth.uid()));

-- --------------------------------------------
-- 2. The way in for a visitor
-- --------------------------------------------
-- Answers 'ok' for a new number and for one that is already there, so the answer
-- does not tell which of the two it was. Answers 'busy' when the brake is on.
create function public.request_callback(
  p_name text,
  p_phone text,
  p_district text,
  p_side text,
  p_language text,
  p_source text default null
) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  wrong_field pg_catalog.text;
begin
  -- The same conditions as in the table. "is not true" also stops a missing
  -- value, only the source may be missing.
  wrong_field := case
    when (pg_catalog.char_length(p_name) between 2 and 80) is not true then 'name'
    when (p_name !~ '^ | $|  ') is not true then 'name'
    when (p_name !~ '[\u0000-\u001f\u007f-\u00a0\u061c\u1680\u2000-\u200a\u200e\u200f\u2028-\u202f\u205f\u2066-\u2069\u3000\ufeff]') is not true then 'name'
    when (p_phone ~ '^\+(357[0-9]{8}|(?!357)[1-9][0-9]{7,14})$') is not true then 'phone'
    when (p_district in ('nicosia', 'limassol', 'larnaca', 'paphos', 'famagusta')) is not true then 'district'
    when (p_side in ('drive', 'give')) is not true then 'side'
    when (p_language in ('el', 'en', 'ru', 'ka', 'tr', 'other')) is not true then 'language'
    when (p_source in ('colleague', 'group', 'facebook', 'rank', 'google', 'other')) is false then 'source'
  end;
  if wrong_field is not null then
    raise exception 'wrong value: %', wrong_field using errcode = '22023';
  end if;

  -- The brake counts all visitors together. The lock lets in one call after the
  -- other, so that the count is right when many come at the same moment.
  lock table public.callback_requests in share row exclusive mode;
  if (select pg_catalog.count(*) from public.callback_requests
      where created_at > pg_catalog.now() - interval '1 hour') >= 60
    or (select pg_catalog.count(*) from public.callback_requests
      where created_at > pg_catalog.now() - interval '24 hours') >= 300
  then
    return 'busy';
  end if;

  insert into public.callback_requests (name, phone, district, side, language, source)
  values (p_name, p_phone, p_district, p_side, p_language, p_source)
  on conflict (phone) do update set
    name = excluded.name,
    district = excluded.district,
    side = excluded.side,
    language = excluded.language,
    source = excluded.source,
    created_at = excluded.created_at,
    called_at = null;
  return 'ok';
end;
$$;

comment on function public.request_callback(text, text, text, text, text, text) is
  'Stores the call-back request of a visitor. Answers ok, or busy when too many came in.';

-- New functions get rights automatically as well. Only visitors may call this one.
revoke all on function public.request_callback(text, text, text, text, text, text)
  from public, anon, authenticated, service_role;
grant execute on function public.request_callback(text, text, text, text, text, text) to anon;

-- --------------------------------------------
-- 3. Automatic deletion
-- --------------------------------------------
create extension if not exists pg_cron with schema pg_catalog;

-- Every night at 03:17 UTC.
select cron.schedule(
  'delete-old-callback-requests',
  '17 3 * * *',
  $$delete from public.callback_requests where created_at < now() - interval '175 days'$$
);

commit;
