-- DROMOS, the parts of the database that the official copy leaves out: own steps on the sign-in table, rules of the file storage, the guard for new tables.
-- Belongs to 12-INFRASTRUCTURE.md, chapters 9.2 and 9.3 (finding OPS-06). Place: in the top folder of the private repository of the copy.
-- It only reads. It prints the statements that bring these parts back, as they are in production on that night. So nobody must keep a second list up to date.
-- Use:   psql "$DB_URL" -qAt -v ON_ERROR_STOP=1 -f 12-copy-extras.sql > out/extras.sql
-- State on 25 December 2026: NOT part of the product yet. Tested in a local copy for four states of the database (chapter 9.3).
set search_path = '';

-- 1. Own steps on tables that belong to the provider or to an extension, for example the profile that is made at sign-up
select pg_get_triggerdef(t.oid) || ';'
from pg_trigger t
join pg_class c on c.oid = t.tgrelid
join pg_namespace n on n.oid = c.relnamespace
join pg_proc p on p.oid = t.tgfoid
join pg_namespace own on own.oid = p.pronamespace
where not t.tgisinternal and own.nspname in ('public', 'private')
  and (n.nspname in ('auth', 'storage') or exists (select 1 from pg_depend d where d.classid = 'pg_class'::regclass and d.objid = c.oid and d.deptype = 'e'))
order by 1;

-- 2. Rules of the file storage and of private live channels
select format('create policy %I on %I.%I as %s for %s to %s', policyname, schemaname, tablename, permissive, cmd,
         (select string_agg(quote_ident(r::text), ', ' order by r::text) from unnest(roles) r))
       || coalesce(' using (' || qual || ')', '') || coalesce(' with check (' || with_check || ')', '') || ';'
from pg_policies
where schemaname in ('storage', 'realtime')
order by schemaname, tablename, policyname;

-- 3. The guard that switches the row rules on for every new table. A new project may have it already, or may not allow it: then only a warning
select format('do $guard$ begin if not exists (select 1 from pg_event_trigger where evtname = %L) then create event trigger %I on %s%s execute function %s; end if; '
         'exception when others then raise warning ''The guard for new tables is missing: %%'', sqlerrm; end $guard$;',
         e.evtname, e.evtname, e.evtevent,
         (select ' when tag in (' || string_agg(quote_literal(x), ', ') || ')' from unnest(e.evttags) x), e.evtfoid::regprocedure)
from pg_event_trigger e
join pg_proc p on p.oid = e.evtfoid
join pg_namespace own on own.oid = p.pronamespace
where own.nspname in ('public', 'private')
order by e.evtname;
