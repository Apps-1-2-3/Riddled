import { createClient } from './client';
import { indexProgress, mergeProgress, progressDelta, type Progress } from '../userProgress';

type Client = NonNullable<ReturnType<typeof createClient>>;
const dailyColumns = 'riddle_id,solved,clues_used,elapsed_seconds,solved_at';
const campaignColumns = 'campaign_slug,terrain_index,level_number,clues_used,elapsed_seconds,completed_at';
const batchSize = 250;

async function fetchAll(query: (from: number, to: number) => PromiseLike<{ data: unknown[] | null; error: unknown }>) {
  const rows: unknown[] = [];
  for (let start = 0; ; start += batchSize) {
    const { data, error } = await query(start, start + batchSize - 1);
    if (error) throw error;
    if (!data) throw new Error('Supabase returned no progress rows');
    rows.push(...data);
    if (data.length < batchSize) return rows;
  }
}

export async function syncProgress(client: Client, userId: string, local: Progress, isCurrent: () => boolean) {
  const [daily, campaigns] = await Promise.all([
    fetchAll((from, to) => client.from('daily_progress').select(dailyColumns).eq('user_id', userId)
      .order('riddle_id').range(from, to)),
    fetchAll((from, to) => client.from('campaign_progress').select(campaignColumns).eq('user_id', userId)
      .order('campaign_slug').order('level_number').range(from, to)),
  ]);
  if (!isCurrent()) return null;
  const cloud = indexProgress(daily, campaigns);
  const merged = mergeProgress(cloud, local);
  const written = await upsertProgress(client, userId, progressDelta(cloud, merged), isCurrent);
  return written ? mergeProgress(written, merged) : null;
}

export async function upsertProgress(client: Client, userId: string, progress: Progress, isCurrent: () => boolean) {
  const dailyRows = Object.values(progress.daily).map((row) => ({ ...row, user_id: userId }));
  const campaignRows = Object.values(progress.campaigns).map((row) => ({ ...row, user_id: userId }));
  const updatedDaily: unknown[] = [];
  const updatedCampaigns: unknown[] = [];

  for (let index = 0; index < dailyRows.length && isCurrent(); index += batchSize) {
    const { data, error } = await client.from('daily_progress')
      .upsert(dailyRows.slice(index, index + batchSize), { onConflict: 'user_id,riddle_id' }).select(dailyColumns);
    if (error) throw error;
    updatedDaily.push(...data);
  }
  for (let index = 0; index < campaignRows.length && isCurrent(); index += batchSize) {
    const { data, error } = await client.from('campaign_progress')
      .upsert(campaignRows.slice(index, index + batchSize), { onConflict: 'user_id,campaign_slug,level_number' }).select(campaignColumns);
    if (error) throw error;
    updatedCampaigns.push(...data);
  }
  if (!isCurrent()) return null;
  if (updatedDaily.length !== dailyRows.length || updatedCampaigns.length !== campaignRows.length) {
    throw new Error('Supabase did not confirm every progress row');
  }
  return indexProgress(updatedDaily, updatedCampaigns);
}
