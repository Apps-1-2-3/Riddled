begin;

-- Keep a single actual run per level. Clues rank first, then elapsed time.
-- Returning the saved values lets a stale device receive the best run
-- through PostgREST's upsert response without changing that run.
create or replace function public.merge_campaign_progress_result()
returns trigger language plpgsql set search_path = '' as $$
begin
  if (new.clues_used, new.elapsed_seconds) >= (old.clues_used, old.elapsed_seconds) then
    return old;
  end if;
  return new;
end;
$$;

drop trigger if exists retain_best_campaign_result on public.campaign_progress;
create trigger retain_best_campaign_result before update on public.campaign_progress
for each row execute function public.merge_campaign_progress_result();

commit;
