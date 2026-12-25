begin;

-- riddle_id identifies a calendar edition (#1 = 2026-11-26), including repeat cycles.
create table if not exists public.daily_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  riddle_id int not null,
  solved boolean not null,
  clues_used int not null check (clues_used between 1 and 3),
  elapsed_seconds int not null check (elapsed_seconds >= 0),
  solved_at timestamptz not null default now(),
  primary key (user_id, riddle_id)
);

create table if not exists public.campaign_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  campaign_slug text not null check (campaign_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(campaign_slug) <= 64),
  terrain_index int not null check (terrain_index >= 0),
  level_number int not null check (level_number > 0),
  clues_used int not null check (clues_used between 1 and 32767),
  elapsed_seconds int not null check (elapsed_seconds >= 0),
  completed_at timestamptz not null default now(),
  primary key (user_id, campaign_slug, level_number)
);

-- Upgrade installs that already ran campaign_progress.sql. Films was the only
-- previously playable campaign, and it has ten levels per terrain.
alter table public.campaign_progress add column if not exists terrain_index int;
update public.campaign_progress
set terrain_index = case when campaign_slug = 'films' then (level_number - 1) / 10 else 0 end
where terrain_index is null;
alter table public.campaign_progress alter column terrain_index set not null;
alter table public.campaign_progress drop constraint if exists campaign_progress_terrain_index_check;
alter table public.campaign_progress add constraint campaign_progress_terrain_index_check check (terrain_index >= 0);
alter table public.campaign_progress drop constraint if exists campaign_progress_clues_used_check;
alter table public.campaign_progress add constraint campaign_progress_clues_used_check check (clues_used between 1 and 32767);

-- Protect best results when different devices upsert the same row at once.
create or replace function public.merge_daily_progress_result()
returns trigger language plpgsql set search_path = '' as $$
begin
  if old.solved and not new.solved then
    new.solved := true;
    new.clues_used := old.clues_used;
    new.elapsed_seconds := old.elapsed_seconds;
    new.solved_at := old.solved_at;
  elsif old.solved = new.solved then
    new.clues_used := least(old.clues_used, new.clues_used);
    new.elapsed_seconds := least(old.elapsed_seconds, new.elapsed_seconds);
    new.solved_at := least(old.solved_at, new.solved_at);
  end if;
  return new;
end;
$$;

create or replace function public.merge_campaign_progress_result()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.clues_used := least(old.clues_used, new.clues_used);
  new.elapsed_seconds := least(old.elapsed_seconds, new.elapsed_seconds);
  new.completed_at := least(old.completed_at, new.completed_at);
  return new;
end;
$$;

drop trigger if exists retain_best_daily_result on public.daily_progress;
create trigger retain_best_daily_result before update on public.daily_progress
for each row execute function public.merge_daily_progress_result();

drop trigger if exists retain_best_campaign_result on public.campaign_progress;
create trigger retain_best_campaign_result before update on public.campaign_progress
for each row execute function public.merge_campaign_progress_result();

alter table public.daily_progress enable row level security;
alter table public.campaign_progress enable row level security;

do $$
declare
  progress_table text;
begin
  foreach progress_table in array array['daily_progress', 'campaign_progress'] loop
    execute format('revoke all on public.%I from public, anon, authenticated', progress_table);
    execute format('grant select, insert, update on public.%I to authenticated', progress_table);
    execute format('drop policy if exists own_progress_select on public.%I', progress_table);
    execute format('drop policy if exists own_progress_insert on public.%I', progress_table);
    execute format('drop policy if exists own_progress_update on public.%I', progress_table);
    execute format('create policy own_progress_select on public.%I for select to authenticated using ((select auth.uid()) = user_id)', progress_table);
    execute format('create policy own_progress_insert on public.%I for insert to authenticated with check ((select auth.uid()) = user_id)', progress_table);
    execute format('create policy own_progress_update on public.%I for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', progress_table);
  end loop;
end;
$$;

drop policy if exists "Players read their campaign progress" on public.campaign_progress;
drop policy if exists "Players record their campaign progress" on public.campaign_progress;

commit;
