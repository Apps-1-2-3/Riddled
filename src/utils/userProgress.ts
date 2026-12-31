import type { PlayerState } from '../data/riddles';
import type { Campaign } from '../data/campaigns';
import { campaignAwards, countRiddles, improvesLevel, maxClues, sanitizeProgress, type CampaignProgress, type LevelStats } from './campaignProgress';

export type DailyResult = {
  riddle_id: number;
  solved: boolean;
  clues_used: 1 | 2 | 3;
  elapsed_seconds: number;
  solved_at: string;
};
export type CampaignResult = LevelStats & { campaign_slug: string; terrain_index: number; level_number: number };
export type Progress = { daily: Record<string, DailyResult>; campaigns: Record<string, CampaignResult> };

export const guestPrefix = 'riddled_guest_';
export const originDay = Date.UTC(2026, 10, 26);

export function editionId(date: string) {
  return (Date.parse(date) - originDay) / 86_400_000 + 1;
}

export function progressPrefix(userId: string | null) {
  return userId ? `riddled_user_${userId}_` : guestPrefix;
}

export function emptyProgress(): Progress {
  return { daily: {}, campaigns: {} };
}

export function campaignKey(row: Pick<CampaignResult, 'campaign_slug' | 'level_number'>) {
  return `${row.campaign_slug}:${row.level_number}`;
}

export function campaignLevelProgress(campaign: Campaign, records: Progress['campaigns']): CampaignProgress {
  const levels: CampaignProgress = {};
  for (const terrain of campaign.terrains) {
    for (const level of terrain.levels) {
      const row = records[campaignKey({ campaign_slug: campaign.slug, level_number: level.number })];
      const riddleCount = level.riddles.length;
      if (row && row.clues_used >= riddleCount && row.clues_used <= maxClues(riddleCount)) {
        levels[level.number] = row;
      }
    }
  }
  return levels;
}

export function filmCollectionProgress(campaigns: readonly Campaign[], records: Progress['campaigns']) {
  let completed = 0;
  let mastered = 0;
  let riddles = 0;
  for (const campaign of campaigns) {
    const progress = campaignLevelProgress(campaign, records);
    const awards = campaignAwards(campaign, progress);
    if (awards.badgeSlices.length === campaign.terrains.length) completed++;
    if (awards.masteredSlices.length === campaign.terrains.length) mastered++;
    riddles += countRiddles(campaign.terrains.flatMap(({ levels }) => levels.filter(({ number }) => progress[number])));
  }
  return { completed, mastered, riddles };
}

function earlier(first: string, second: string) {
  return Date.parse(first) <= Date.parse(second) ? first : second;
}

function bestDaily(first: DailyResult, second: DailyResult): DailyResult {
  if (first.solved !== second.solved) return first.solved ? first : second;
  return {
    ...second,
    clues_used: Math.min(first.clues_used, second.clues_used) as DailyResult['clues_used'],
    elapsed_seconds: Math.min(first.elapsed_seconds, second.elapsed_seconds),
    solved_at: earlier(first.solved_at, second.solved_at),
  };
}

export function mergeProgress(first: Progress, second: Progress): Progress {
  const daily = { ...first.daily };
  const campaigns = { ...first.campaigns };
  for (const [key, row] of Object.entries(second.daily)) daily[key] = daily[key] ? bestDaily(daily[key], row) : row;
  for (const [key, row] of Object.entries(second.campaigns)) {
    if (improvesLevel(row, campaigns[key])) campaigns[key] = row;
  }
  return { daily, campaigns };
}

export function dailyResult(round: PlayerState): DailyResult {
  const ended = round.endedAt ?? Date.now();
  return {
    riddle_id: editionId(round.date),
    solved: round.status === 'solved',
    clues_used: round.unlockedClues,
    elapsed_seconds: Math.max(0, Math.floor((ended - (round.startedAt ?? ended)) / 1000)),
    solved_at: new Date(ended).toISOString(),
  };
}

function isDaily(value: unknown): value is DailyResult {
  if (!value || typeof value !== 'object') return false;
  const row = value as DailyResult;
  return Number.isInteger(row.riddle_id) && typeof row.solved === 'boolean' && [1, 2, 3].includes(row.clues_used)
    && Number.isInteger(row.elapsed_seconds) && row.elapsed_seconds >= 0 && row.elapsed_seconds <= 2_147_483_647
    && typeof row.solved_at === 'string' && Number.isFinite(Date.parse(row.solved_at));
}

export function indexProgress(daily: readonly unknown[], campaigns: readonly unknown[]): Progress {
  const result = emptyProgress();
  for (const row of daily) if (isDaily(row)) result.daily[row.riddle_id] = row;
  for (const value of campaigns) {
    if (!value || typeof value !== 'object') continue;
    const row = value as CampaignResult;
    if (typeof row.campaign_slug !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(row.campaign_slug)
      || row.campaign_slug.length > 64 || !Number.isInteger(row.terrain_index) || row.terrain_index < 0) continue;
    if (sanitizeProgress({ [row.level_number]: row }, 32_767)[row.level_number]) result.campaigns[campaignKey(row)] = row;
  }
  return result;
}

export function progressDelta(cloud: Progress, merged: Progress): Progress {
  const delta = emptyProgress();
  for (const [key, row] of Object.entries(merged.daily)) {
    const saved = cloud.daily[key];
    if (!saved || row.solved !== saved.solved || row.clues_used !== saved.clues_used
      || row.elapsed_seconds !== saved.elapsed_seconds || Date.parse(row.solved_at) !== Date.parse(saved.solved_at)) delta.daily[key] = row;
  }
  for (const [key, row] of Object.entries(merged.campaigns)) {
    const saved = cloud.campaigns[key];
    if (improvesLevel(row, saved)) delta.campaigns[key] = row;
  }
  return delta;
}

export function withoutImportedGuest(current: Progress, imported: Progress): Progress {
  const daily = { ...current.daily };
  const campaigns = { ...current.campaigns };
  for (const [key, row] of Object.entries(imported.daily)) {
    if (JSON.stringify(daily[key]) === JSON.stringify(row)) delete daily[key];
  }
  for (const [key, row] of Object.entries(imported.campaigns)) {
    if (JSON.stringify(campaigns[key]) === JSON.stringify(row)) delete campaigns[key];
  }
  return { daily, campaigns };
}
