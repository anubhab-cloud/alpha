begin;

create table public.organizers (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.organizers enable row level security;
revoke all on public.organizers from anon, authenticated;

create function public.is_organizer()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.organizers where user_id = (select auth.uid())
  );
$$;
revoke all on function public.is_organizer() from public, anon, authenticated;
grant execute on function public.is_organizer() to authenticated;

create table public.registrations (
  id uuid primary key default gen_random_uuid(),
  request_key uuid not null unique,
  reference text not null unique default ('RF-' || upper(left(replace(gen_random_uuid()::text, '-', ''), 16))),
  event_slug text not null check (event_slug ~ '^[a-z0-9-]{1,80}$'),
  user_id uuid references auth.users(id) on delete cascade,
  captain text not null check (char_length(captain) between 1 and 80),
  email text not null check (char_length(email) between 3 and 254 and email = lower(email)),
  team_size smallint not null check (team_size between 1 and 5),
  team_name text not null check (
    (team_size = 1 and team_name = '') or (team_size > 1 and char_length(team_name) between 1 and 80)
  ),
  created_at timestamptz not null default now()
);

create unique index registrations_participant_event on public.registrations (user_id, event_slug)
  where user_id is not null;
create unique index registrations_guest_event on public.registrations (email, event_slug)
  where user_id is null;
create index registrations_event_time on public.registrations (event_slug, created_at desc, id);
create index registrations_recent on public.registrations (created_at desc, id);

alter table public.registrations enable row level security;
revoke all on public.registrations from anon, authenticated;
grant select (id, reference, event_slug, user_id, captain, email, team_size, team_name, created_at)
  on public.registrations to authenticated;
create policy registration_read_own on public.registrations for select to authenticated
  using (user_id = (select auth.uid()));
create policy registration_organizer_read on public.registrations for select to authenticated
  using ((select public.is_organizer()));

create function public.create_demo_registration(
  submission_key uuid,
  chosen_event text,
  participant_id uuid,
  captain_name text,
  contact_email text,
  size smallint,
  squad_name text
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  saved_reference text;
begin
  insert into public.registrations (request_key, event_slug, user_id, captain, email, team_size, team_name)
  values (submission_key, chosen_event, participant_id, captain_name, contact_email, size, squad_name)
  on conflict do nothing
  returning reference into saved_reference;

  if saved_reference is null then
    select r.reference into saved_reference from public.registrations r
    where r.request_key = submission_key and r.event_slug = chosen_event
      and r.user_id is not distinct from participant_id
      and r.captain = captain_name and r.email = contact_email
      and r.team_size = size and r.team_name = squad_name;
  end if;
  return saved_reference;
end;
$$;
revoke all on function public.create_demo_registration(uuid, text, uuid, text, text, smallint, text)
  from public, anon, authenticated;
grant execute on function public.create_demo_registration(uuid, text, uuid, text, text, smallint, text) to service_role;

create function public.organizer_event_totals()
returns table (event_slug text, total bigint)
language sql
stable
security invoker
set search_path = ''
as $$
  select r.event_slug, count(*) from public.registrations r
  where (select public.is_organizer())
  group by r.event_slug
$$;
revoke all on function public.organizer_event_totals() from public, anon, authenticated;
grant execute on function public.organizer_event_totals() to authenticated;

commit;
