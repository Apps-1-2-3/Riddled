import type { Campaign, CampaignLevel, Terrain } from '@/data/campaigns';

export type LevelStats = { clues_used: number; elapsed_seconds: number; completed_at: string };
export type CampaignProgress = Partial<Record<number, LevelStats>>;

export function improvesLevel(candidate: LevelStats, saved?: LevelStats) {
  return !saved || candidate.clues_used < saved.clues_used
    || (candidate.clues_used === saved.clues_used && candidate.elapsed_seconds < saved.elapsed_seconds);
}

export function countRiddles(levels: readonly CampaignLevel[]) {
  return levels.reduce((total, level) => total + level.riddles.length, 0);
}

export function maxClues(riddleCount: number) {
  return riddleCount * 3;
}

export function terrainComplete(terrain: Terrain, progress: CampaignProgress) {
  return terrain.levels.every(({ number }) => Boolean(progress[number]));
}

export function levelMastered(level: CampaignLevel, stats?: LevelStats) {
  return stats?.clues_used === level.riddles.length;
}

export function terrainMastered(terrain: Terrain, progress: CampaignProgress) {
  const totalRiddlesInTerrain = countRiddles(terrain.levels);
  const totalCluesUsed = terrain.levels.reduce((total, level) => total + (progress[level.number]?.clues_used ?? 0), 0);
  return totalRiddlesInTerrain > 0 && terrainComplete(terrain, progress) && totalCluesUsed === totalRiddlesInTerrain;
}

export function terrainUnlocked(campaign: Campaign, index: number, progress: CampaignProgress) {
  return campaign.terrains.slice(0, index).every((terrain) => terrainComplete(terrain, progress));
}

export function levelUnlocked(terrain: Terrain, level: CampaignLevel, progress: CampaignProgress) {
  const index = terrain.levels.indexOf(level);
  return index >= 0 && terrain.levels.slice(0, index).every(({ number }) => Boolean(progress[number]));
}

export function campaignAwards(campaign: Campaign, progress: CampaignProgress) {
  return {
    unlockedTerrains: campaign.terrains.flatMap((_, index) => terrainUnlocked(campaign, index, progress) ? [index + 1] : []),
    badgeSlices: campaign.terrains.flatMap((terrain, index) => terrainComplete(terrain, progress) ? [index + 1] : []),
    masteredSlices: campaign.terrains.flatMap((terrain, index) => terrainMastered(terrain, progress) ? [index + 1] : []),
  };
}

export function sanitizeProgress(value: unknown, maxLevel: number): CampaignProgress {
  if (!value || typeof value !== 'object') return {};
  const progress: CampaignProgress = {};
  for (const [key, stat] of Object.entries(value)) {
    const level = Number(key);
    if (!Number.isInteger(level) || level < 1 || level > maxLevel || !stat) continue;
    const { clues_used, elapsed_seconds, completed_at } = stat as Partial<LevelStats>;
    if (typeof clues_used !== 'number' || !Number.isInteger(clues_used) || clues_used < 1 || clues_used > 32_767) continue;
    if (typeof elapsed_seconds !== 'number' || !Number.isInteger(elapsed_seconds) || elapsed_seconds < 0 || elapsed_seconds > 2_147_483_647) continue;
    if (typeof completed_at !== 'string' || !Number.isFinite(Date.parse(completed_at))) continue;
    progress[level] = { clues_used, elapsed_seconds, completed_at };
  }
  return progress;
}
