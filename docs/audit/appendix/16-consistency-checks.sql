-- DROMOS, twelve questions to the database that must all answer 0. Belongs to 16-TESTING-PLAN.md, chapter 7.9.
-- They only read. Nothing is changed. Table names are those of today.
-- When: every night on production and after every test run. An answer above 0 is an alarm, see 12-INFRASTRUCTURE.md, chapter 8.
-- State on 24 December 2026: run in two local copies with the structure of production and invented data. NOT part of the product yet.
--   Copy with the sample data: eleven answered 0. C08 found the three sample listings, because they carry no price limit.
--   Copy with one impossible row for every question: each question found its row. For C07 a rule of the database had to be taken out first,
--   because the database already refuses a price above the stored limit.
-- C07 and C08 go away together with the price limit (finding LEG-02).
-- With the tables of 07-target-model.sql the questions need the new table names. The database itself then refuses the case of C06.
select 'C01 agreed job without a driver' as question, count(*) as must_be_0
  from public.empty_legs
 where status in ('claimed', 'confirmed', 'in_progress') and buyer_id is null
union all
select 'C02 driver and job giver are the same person', count(*)
  from public.empty_legs
 where buyer_id = seller_id
union all
select 'C03 still open 15 minutes after the departure', count(*)
  from public.empty_legs
 where status = 'open' and departure_datetime < now() - interval '15 minutes'
union all
select 'C04 cancelled without a time', count(*)
  from public.empty_legs
 where status = 'cancelled' and cancelled_at is null
union all
select 'C05 the same open listing stored twice', count(*)
  from (select 1 from public.empty_legs where status = 'open'
         group by seller_id, origin, destination, departure_datetime having count(*) > 1) twice
union all
select 'C06 one driver, two agreed jobs within 60 minutes', count(*)
  from public.empty_legs a
  join public.empty_legs b on a.buyer_id = b.buyer_id and a.id < b.id
 where a.status in ('claimed', 'confirmed') and b.status in ('claimed', 'confirmed')
   and abs(extract(epoch from a.departure_datetime - b.departure_datetime)) < 3600
union all
select 'C07 price above the stored limit', count(*)
  from public.empty_legs
 where pricing_ceiling_eur is not null and asking_price > pricing_ceiling_eur
union all
select 'C08 open listing without a stored price limit', count(*)
  from public.empty_legs
 where status = 'open' and pricing_ceiling_eur is null
union all
select 'C09 account without a profile', count(*)
  from auth.users u left join public.profiles p on p.id = u.id
 where p.id is null
union all
select 'C10 agreed job without a conversation', count(*)
  from public.empty_legs e
 where e.status in ('claimed', 'confirmed')
   and not exists (select 1 from public.conversations c where c.empty_leg_id = e.id)
union all
select 'C11 open hand-over offer after its deadline', count(*)
  from public.handoff_proposals
 where status = 'pending' and expires_at < now()
union all
select 'C12 badge and licence decision differ', count(*)
  from public.profiles p join public.driver_verification v on v.user_id = p.id
 where coalesce(p.is_verified, false) <> (v.verification_status = 'approved');
