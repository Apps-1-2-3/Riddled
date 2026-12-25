begin;

-- Upgrade existing projects that already ran sync_user_progress.sql.
-- Films totals remain valid while one-riddle levels can save 1–3 clues.
alter table public.campaign_progress drop constraint if exists campaign_progress_clues_used_check;
alter table public.campaign_progress add constraint campaign_progress_clues_used_check
  check (clues_used between 1 and 32767);

commit;
