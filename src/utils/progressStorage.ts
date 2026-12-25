import type { PlayerState } from '../data/riddles';
import { sanitizeProgress } from './campaignProgress';
import { campaignKey, dailyResult, emptyProgress, indexProgress, mergeProgress, progressPrefix, type Progress } from './userProgress';

function parse(key: string): unknown {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return null; }
}

export function readProgress(userId: string | null) {
  const saved = parse(`${progressPrefix(userId)}progress`) as Progress | null;
  return indexProgress(Object.values(saved?.daily ?? {}), Object.values(saved?.campaigns ?? {}));
}

export function writeProgress(userId: string | null, progress: Progress) {
  const key = `${progressPrefix(userId)}progress`;
  try {
    if (Object.keys(progress.daily).length || Object.keys(progress.campaigns).length) {
      localStorage.setItem(key, JSON.stringify(progress));
    } else {
      localStorage.removeItem(key);
    }
    return true;
  } catch { return false; }
}

export function readDraft<T>(key: string, legacyKey?: string): T | null {
  const current = parse(key);
  if (current !== null || !legacyKey) return current as T | null;
  const legacy = parse(legacyKey);
  if (legacy !== null && writeDraft(key, legacy)) removeDraft(legacyKey);
  return legacy as T | null;
}

export function writeDraft(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

export function removeDraft(key: string) {
  try { localStorage.removeItem(key); } catch { /* Data stays available in this tab. */ }
}

export function migrateLegacyProgress(userId: string | null): Progress {
  const legacy = emptyProgress();
  const importedKeys: string[] = [];
  try {
    for (const key of Object.keys(localStorage)) {
      const daily = !userId && /^riddled:v1:state:(\d{4}-\d{2}-\d{2}):/.exec(key);
      if (daily) {
        const round = parse(key) as PlayerState | null;
        if (!round || !['solved', 'failed'].includes(round.status) || !Number.isFinite(round.endedAt)) continue;
        const row = dailyResult({ ...round, date: daily[1] });
        Object.assign(legacy.daily, indexProgress([row], []).daily);
        importedKeys.push(key);
      }
      const campaign = /^riddled:campaign:v1:([a-z0-9-]+):(.+)$/.exec(key);
      if (campaign?.[2] === (userId ?? 'guest')) {
        const value = parse(key) as { levels?: unknown } | null;
        for (const [number, stats] of Object.entries(sanitizeProgress(value?.levels, 32_767))) {
          if (!stats) continue;
          const row = { ...stats, campaign_slug: campaign[1], level_number: Number(number), terrain_index: Math.floor((Number(number) - 1) / 10) };
          legacy.campaigns[campaignKey(row)] = row;
        }
        importedKeys.push(key);
      }
    }
  } catch { /* Storage can be unavailable in private browsing. */ }
  const migrated = mergeProgress(readProgress(userId), legacy);
  if (importedKeys.length && writeProgress(userId, migrated)) importedKeys.forEach(removeDraft);
  return migrated;
}
