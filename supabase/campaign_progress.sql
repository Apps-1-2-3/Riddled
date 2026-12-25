begin;

create table if not exists public.campaign_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  campaign_slug text not null check (campaign_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(campaign_slug) <= 64),
  level_number smallint not null check (level_number > 0),
  clues_used smallint not null check (clues_used between 1 and 32767),
  elapsed_seconds integer not null check (elapsed_seconds >= 0),
  completed_at timestamptz not null default now(),
  primary key (user_id, campaign_slug, level_number)
);

alter table public.campaign_progress enable row level security;
revoke all on table public.campaign_progress from public, anon, authenticated;
grant select, insert on table public.campaign_progress to authenticated;

drop policy if exists "Players read their campaign progress" on public.campaign_progress;
create policy "Players read their campaign progress" on public.campaign_progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Players record their campaign progress" on public.campaign_progress;
create policy "Players record their campaign progress" on public.campaign_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

commit;
