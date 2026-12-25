'use client';

import { useMemo } from 'react';
import type { Campaign } from '@/data/campaigns';
import { maxClues, type CampaignProgress, type LevelStats } from '@/utils/campaignProgress';
import { campaignKey, type CampaignResult } from '@/utils/userProgress';
import { useUserProgress } from '@/components/progress-provider';

export function useCampaignProgress(campaign: Campaign) {
  const { owner, progress: all, ready, syncFailed, save } = useUserProgress();
  const progress = useMemo(() => {
    const levels: CampaignProgress = {};
    for (const terrain of campaign.terrains) {
      for (const level of terrain.levels) {
        const row = all.campaigns[campaignKey({ campaign_slug: campaign.slug, level_number: level.number })];
        if (row && row.clues_used >= level.riddles.length && row.clues_used <= maxClues(level.riddles.length)) {
          levels[level.number] = row;
        }
      }
    }
    return levels;
  }, [campaign, all.campaigns]);

  function complete(level: number, stats: LevelStats) {
    const terrain = campaign.terrains.findIndex((entry) => entry.levels.some(({ number }) => number === level));
    if (terrain < 0 || owner === undefined) return;
    const row: CampaignResult = {
      ...stats, campaign_slug: campaign.slug, terrain_index: terrain, level_number: level,
    };
    save(owner, { daily: {}, campaigns: { [campaignKey(row)]: row } });
  }

  return { ready, userId: owner ?? null, progress, complete, syncFailed };
}
