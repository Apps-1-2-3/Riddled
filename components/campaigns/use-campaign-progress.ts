'use client';

import { useEffect, useState } from 'react';
import type { ActiveCampaign } from '@/data/campaigns';
import { campaignAwards, levelCount, sanitizeProgress, type CampaignProgress, type LevelStats } from '@/utils/campaignProgress';
import { createClient } from '@/utils/supabase/client';

function storageKey(campaign: ActiveCampaign, userId: string | null) {
  return `riddled:campaign:v1:${campaign.slug}:${userId ?? 'guest'}`;
}

function read(campaign: ActiveCampaign, userId: string | null) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(campaign, userId)) ?? 'null');
    return sanitizeProgress(saved?.levels, levelCount(campaign));
  } catch { return {}; }
}

function persist(campaign: ActiveCampaign, userId: string | null, levels: CampaignProgress) {
  try {
    localStorage.setItem(storageKey(campaign, userId), JSON.stringify({ levels, ...campaignAwards(campaign, levels) }));
  } catch { /* Keep the current session playable when storage is unavailable. */ }
}

export function useCampaignProgress(campaign: ActiveCampaign) {
  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const [progress, setProgress] = useState<CampaignProgress>({});
  const [revision, setRevision] = useState(0);
  const [syncFailed, setSyncFailed] = useState(false);

  useEffect(() => {
    const client = createClient();
    function load(id: string | null) {
      setProgress(id ? { ...read(campaign, null), ...read(campaign, id) } : read(campaign, null));
      setUserId(id);
    }
    if (!client) { load(null); return; }
    let current: string | null | undefined;
    const { data } = client.auth.onAuthStateChange((_event, session) => {
      const id = session?.user.id ?? null;
      if (id !== current) {
        current = id;
        load(id);
      }
    });
    return () => data.subscription.unsubscribe();
  }, [campaign]);

  useEffect(() => {
    if (!userId) return;
    const client = createClient();
    if (!client) return;
    let cancelled = false;
    const guest = read(campaign, null);
    const local = { ...guest, ...read(campaign, userId) };

    async function sync() {
      if (!client || !userId) return;
      const rows = Object.entries(local).flatMap(([number, stats]) => stats ? [{
        ...stats, user_id: userId, campaign_slug: campaign.slug, level_number: Number(number),
      }] : []);
      if (rows.length) {
        const { error } = await client.from('campaign_progress').upsert(rows, {
          onConflict: 'user_id,campaign_slug,level_number', ignoreDuplicates: true,
        });
        if (error) throw error;
      }
      if (cancelled) return;
      const { data, error } = await client.from('campaign_progress')
        .select('level_number, clues_used, elapsed_seconds, completed_at')
        .eq('user_id', userId).eq('campaign_slug', campaign.slug);
      if (cancelled) return;
      if (error) throw error;
      const remote = sanitizeProgress(Object.fromEntries(data.map((row) => [row.level_number, row])), levelCount(campaign));
      const merged = { ...local, ...remote, ...read(campaign, userId) };
      // The first server record wins ties for the same level across devices.
      for (const [number, stats] of Object.entries(remote)) merged[Number(number)] = stats;
      persist(campaign, userId, merged);
      const remainingGuest = read(campaign, null);
      for (const [number, stats] of Object.entries(guest)) {
        const level = Number(number);
        if (remote[level] && remainingGuest[level]?.completed_at === stats?.completed_at) delete remainingGuest[level];
      }
      persist(campaign, null, remainingGuest);
      setProgress(merged);
      setSyncFailed(false);
    }

    void sync().catch(() => { if (!cancelled) setSyncFailed(true); });
    return () => { cancelled = true; };
  }, [campaign, userId, revision]);

  useEffect(() => {
    function retry() { setRevision((value) => value + 1); }
    window.addEventListener('online', retry);
    window.addEventListener('focus', retry);
    return () => {
      window.removeEventListener('online', retry);
      window.removeEventListener('focus', retry);
    };
  }, []);

  function complete(level: number, stats: LevelStats) {
    const scope = userId ?? null;
    const latest = { ...progress, ...read(campaign, scope) };
    const next = { ...latest, [level]: latest[level] ?? stats };
    persist(campaign, scope, next);
    setProgress(next);
    setRevision((value) => value + 1);
  }

  return { ready: userId !== undefined, userId: userId ?? null, progress, complete, syncFailed: Boolean(userId) && syncFailed };
}
