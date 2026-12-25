-- DROMOS, control numbers of the database. The nightly copy writes them down, the restore program counts again and compares.
-- Belongs to 12-INFRASTRUCTURE.md, chapters 9.2 and 9.3 (finding OPS-06). Place: next to 12-copy-extras.sql.
-- It only reads. It shows counts, never the content of a row. State on 25 December 2026: tested in a local copy for four states of the database.
set search_path = '';
select 'tables', count(*) from pg_tables where schemaname in ('public', 'private');
select 'tables with row rules switched on', count(*) from pg_tables where schemaname in ('public', 'private') and rowsecurity;
select 'access rules', count(*) from pg_policies where schemaname in ('public', 'private', 'storage', 'realtime');
-- The number of rules does not show whether the rights on the tables came back. These two lines do
select 'table rights of visitors and members', count(*)
from pg_class c join pg_namespace n on n.oid = c.relnamespace, (values ('anon'), ('authenticated')) r (role), (values ('select'), ('insert'), ('update'), ('delete'), ('truncate')) k (kind)
where n.nspname in ('public', 'private') and c.relkind in ('r', 'v', 'm') and has_table_privilege(r.role, c.oid, k.kind)
  and not exists (select 1 from pg_depend d where d.classid = 'pg_class'::regclass and d.objid = c.oid and d.deptype = 'e');
select 'function rights of visitors and members', count(*)
from pg_proc p join pg_namespace n on n.oid = p.pronamespace, (values ('anon'), ('authenticated')) r (role)
where n.nspname in ('public', 'private') and has_function_privilege(r.role, p.oid, 'execute')
  and not exists (select 1 from pg_depend d where d.classid = 'pg_proc'::regclass and d.objid = p.oid and d.deptype = 'e');
select 'own functions', count(*) from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname in ('public', 'private') and not exists (select 1 from pg_depend d where d.classid = 'pg_proc'::regclass and d.objid = p.oid and d.deptype = 'e');
select 'own automatic steps', count(*) from pg_trigger t join pg_proc p on p.oid = t.tgfoid join pg_namespace n on n.oid = p.pronamespace
where not t.tgisinternal and n.nspname in ('public', 'private');
select 'links between tables', count(*) from pg_constraint o join pg_namespace n on n.oid = o.connamespace where o.contype = 'f' and n.nspname in ('public', 'private');
select 'tables with live updates', count(*) from pg_publication_tables where pubname = 'supabase_realtime';
select 'rows in ' || n.nspname || '.' || c.relname,
       (xpath('/row/n/text()', query_to_xml(format('select count(*) as n from %I.%I', n.nspname, c.relname), false, true, '')))[1]::text::bigint
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where c.relkind = 'r' and (n.nspname in ('public', 'private') or (n.nspname, c.relname) in (('auth', 'users'), ('storage', 'buckets'), ('storage', 'objects')))
  and not exists (select 1 from pg_depend d where d.classid = 'pg_class'::regclass and d.objid = c.oid and d.deptype = 'e')
order by 1;
