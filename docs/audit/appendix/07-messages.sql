-- DROMOS, STEP C: the message queue. Belongs to 07-BACKEND-AUDIT.md, chapter 11.
-- What it is: a message is written in the same transaction as the event, a worker on the server sends it, and the same event never creates two messages.
-- State: tested only in a local copy of the database structure with invented data, on 24 December 2026. It is NOT part of the product yet.
-- Not in this file: the sending itself (phone push, SMS, e-mail) and the calls of queue_message for each event. The list of events is the table in section 11.2.
-- Independent of the other steps. It uses the quiet hours that the table notification_preferences already has.
create table public.message_outbox (
  id bigint generated always as identity primary key,
  dedupe_key text not null unique,                     -- for example 'job_confirmed:<turn id>:<person id>'. The same event can never create two messages.
  recipient_id uuid not null references auth.users(id) on delete cascade,
  event text not null,
  urgent boolean not null default false,               -- urgent = ignores quiet hours, may use SMS
  payload jsonb not null default '{}',
  not_before timestamptz not null default now(),       -- quiet hours and reminders move this
  expires_at timestamptz not null default now() + interval '12 hours', -- an old alert is worse than none
  created_at timestamptz not null default now()
);
create table public.message_deliveries (
  id bigint generated always as identity primary key,
  message_id bigint not null references public.message_outbox(id) on delete cascade,
  channel text not null check (channel in ('in_app','push','sms','email','whatsapp')),
  status text not null default 'waiting' check (status in ('waiting','sending','sent','delivered','read','failed')),
  attempts integer not null default 0,
  next_attempt_at timestamptz not null default now(),
  provider_id text, last_error text, updated_at timestamptz not null default now(),
  unique (message_id, channel)
);
create index deliveries_due on public.message_deliveries (next_attempt_at) where status in ('waiting','sending');

-- First moment at which this person may be disturbed, in Cyprus time. Uses the quiet hours that the preferences table already has.
create or replace function public.next_allowed_moment(p_user uuid, p_from timestamptz default now())
returns timestamptz language plpgsql stable security definer set search_path = '' as $$
declare v_s time; v_e time; v_l timestamp := p_from at time zone 'Europe/Nicosia'; v_end timestamp;
begin
  select n.quiet_hours_start, n.quiet_hours_end into v_s, v_e from public.notification_preferences n where n.user_id = p_user;
  if v_s is null or v_e is null or v_s = v_e then return p_from; end if;
  if v_s < v_e then
    if v_l::time < v_s or v_l::time >= v_e then return p_from; end if;
    v_end := v_l::date + v_e;
  else                                                  -- over midnight, for example 22:00 to 06:00
    if v_l::time < v_s and v_l::time >= v_e then return p_from; end if;
    v_end := (case when v_l::time >= v_s then v_l::date + 1 else v_l::date end) + v_e;
  end if;
  return v_end at time zone 'Europe/Nicosia';
end $$;

-- One line for the caller: queue_message(...). Called twice for the same event it changes nothing.
create or replace function public.queue_message(p_key text, p_to uuid, p_event text, p_channels text[], p_urgent boolean default false, p_payload jsonb default '{}', p_at timestamptz default now())
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_id bigint; v_when timestamptz := case when p_urgent then p_at else public.next_allowed_moment(p_to, p_at) end;
begin
  insert into public.message_outbox (dedupe_key, recipient_id, event, urgent, payload, not_before, expires_at)
  values (p_key, p_to, p_event, p_urgent, p_payload, v_when, v_when + interval '12 hours') on conflict (dedupe_key) do nothing returning id into v_id;
  if v_id is null then return false; end if;
  insert into public.message_deliveries (message_id, channel, next_attempt_at) select v_id, c, v_when from unnest(p_channels) c;
  return true;
end $$;

-- The worker asks for a batch. Two workers never get the same row. A worker that dies gives its rows back after two minutes.
create or replace function public.take_deliveries(p_limit integer default 50)
returns setof public.message_deliveries language sql security definer set search_path = '' as $$
  update public.message_deliveries d
     set status = 'sending', attempts = d.attempts + 1, next_attempt_at = now() + interval '2 minutes', updated_at = now()
   where d.id in (select x.id from public.message_deliveries x join public.message_outbox m on m.id = x.message_id
                  where x.status in ('waiting','sending') and x.next_attempt_at <= now() and x.attempts < 5 and m.expires_at > now()
                  order by m.urgent desc, x.next_attempt_at limit p_limit for update of x skip locked)
  returning d.* $$;

-- The worker reports the result. After a failure: again in 30 s, 2 min, 10 min, 30 min, then "failed".
create or replace function public.finish_delivery(p_id bigint, p_ok boolean, p_provider_id text default null, p_error text default null)
returns void language sql security definer set search_path = '' as $$
  update public.message_deliveries d
     set status = case when p_ok then 'sent' when d.attempts >= 5 then 'failed' else 'waiting' end,
         next_attempt_at = case when p_ok then d.next_attempt_at else now() + (array[interval '30 seconds', interval '2 minutes', interval '10 minutes', interval '30 minutes', interval '30 minutes'])[least(d.attempts, 5)] end,
         provider_id = coalesce(p_provider_id, d.provider_id), last_error = p_error, updated_at = now()
   where d.id = p_id and d.status = 'sending' $$;

alter table public.message_outbox enable row level security; alter table public.message_deliveries enable row level security;
revoke all on public.message_outbox, public.message_deliveries from anon, authenticated;
revoke all on function public.next_allowed_moment(uuid, timestamptz), public.queue_message(text, uuid, text, text[], boolean, jsonb, timestamptz), public.take_deliveries(integer), public.finish_delivery(bigint, boolean, text, text) from public, anon, authenticated;
