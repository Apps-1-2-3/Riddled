-- Run this file in Supabase: SQL Editor -> New query -> Run.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  avatar_url text,
  rating integer not null default 1000,
  games_played integer not null default 0,
  games_won integer not null default 0,
  current_streak integer not null default 0,
  max_streak integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profiles are publicly readable" on public.profiles;
create policy "Profiles are publicly readable" on public.profiles
  for select using (true);

drop policy if exists "Users update only their profile" on public.profiles;
create policy "Users update only their profile" on public.profiles
  for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Client-side profile edits can change display details only. Game statistics are
-- server-owned and may only be changed by a request authenticated as service_role.
create or replace function public.protect_profile_stats()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.role() is distinct from 'service_role'
    and (new.rating is distinct from old.rating
      or new.games_played is distinct from old.games_played
      or new.games_won is distinct from old.games_won
      or new.current_streak is distinct from old.current_streak
      or new.max_streak is distinct from old.max_streak) then
    raise exception 'Profile game statistics may only be updated by the server';
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists protect_profile_stats on public.profiles;
create trigger protect_profile_stats
before update on public.profiles
for each row execute function public.protect_profile_stats();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  raw_name text;
  base_username text;
  candidate_username text;
begin
  raw_name := coalesce(
    new.raw_user_meta_data ->> 'display_name',
    new.raw_user_meta_data ->> 'full_name',
    split_part(new.email, '@', 1),
    'player'
  );
  base_username := lower(regexp_replace(raw_name, '[^a-zA-Z0-9]+', '', 'g'));
  if base_username = '' then base_username := 'player'; end if;

  loop
    candidate_username := left(base_username, 24) || '_' || substring(md5(random()::text || clock_timestamp()::text), 1, 4);
    exit when not exists (select 1 from public.profiles where username = candidate_username);
  end loop;

  insert into public.profiles (id, username, display_name, avatar_url)
  values (new.id, candidate_username, raw_name, new.raw_user_meta_data ->> 'avatar_url');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

grant select on public.profiles to anon, authenticated;
grant update (display_name, avatar_url) on public.profiles to authenticated;
