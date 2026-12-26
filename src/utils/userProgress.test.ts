import { describe, expect, it } from 'vitest';
import { derivePlayerStats } from './playerStats';
import { editionId, indexProgress, mergeProgress, progressDelta, progressPrefix, withoutImportedGuest } from './userProgress';

const timestamp = '2027-03-01T12:00:00.000Z';
const daily = { riddle_id: 96, solved: true, clues_used: 2, elapsed_seconds: 38, solved_at: timestamp };
const campaign = { campaign_slug: 'films', terrain_index: 0, level_number: 1, clues_used: 5, elapsed_seconds: 60, completed_at: timestamp };

describe('cross-device progress', () => {
  it('keeps separate editions when daily riddles repeat', () => {
    expect(editionId('2026-11-26')).toBe(1);
    expect(editionId('2027-02-28')).toBe(95);
    expect(editionId('2027-03-01')).toBe(96);
  });

  it('keeps solves over failures and retains the whole campaign run with fewer clues', () => {
    const guest = indexProgress([daily], [{ ...campaign, clues_used: 4 }]);
    const cloud = indexProgress([
      { ...daily, solved: false, elapsed_seconds: 1 },
      { ...daily, riddle_id: 95 },
    ], [{ ...campaign, elapsed_seconds: 45 }]);
    const merged = mergeProgress(guest, cloud);
    expect(merged.daily[96]).toMatchObject({ solved: true, elapsed_seconds: 38 });
    expect(merged.daily[95]).toBeDefined();
    expect(merged.campaigns['films:1']).toMatchObject({ clues_used: 4, elapsed_seconds: 60 });
    expect(Object.keys(progressDelta(cloud, merged).daily)).toEqual(['96']);
  });

  it('only sends campaign updates for fewer clues or a faster time with equal clues', () => {
    const saved = indexProgress([], [campaign]);
    const later = '2027-03-02T12:00:00.000Z';
    for (const attempt of [
      { ...campaign, clues_used: 6, elapsed_seconds: 30, completed_at: later },
      { ...campaign, elapsed_seconds: 61, completed_at: later },
      { ...campaign, completed_at: later },
    ]) {
      const merged = mergeProgress(saved, indexProgress([], [attempt]));
      expect(merged.campaigns['films:1']).toEqual(campaign);
      expect(progressDelta(saved, merged).campaigns).toEqual({});
    }
    const faster = { ...campaign, elapsed_seconds: 59, completed_at: later };
    const merged = mergeProgress(saved, indexProgress([], [faster]));
    expect(progressDelta(saved, merged).campaigns['films:1']).toEqual(faster);
  });

  it('derives streaks from consecutive solved dates with a one-day grace', () => {
    const history = indexProgress([
      { ...daily, riddle_id: 95 },
      daily,
      { ...daily, riddle_id: 97, solved: false },
      { ...daily, riddle_id: 98 },
    ], []);
    expect(derivePlayerStats(Object.values(history.daily), 99)).toMatchObject({
      totalSolved: 3, gamesPlayed: 4, currentStreak: 1, maxStreak: 2,
    });
    expect(derivePlayerStats(Object.values(history.daily), 100).currentStreak).toBe(0);
  });

  it('clears only imported guest rows and scopes cache keys per user', () => {
    const imported = indexProgress([daily], [campaign]);
    const laterGuest = indexProgress([daily, { ...daily, riddle_id: 97 }], [{ ...campaign, clues_used: 4 }]);
    const remaining = withoutImportedGuest(laterGuest, imported);
    expect(Object.keys(remaining.daily)).toEqual(['97']);
    expect(remaining.campaigns['films:1'].clues_used).toBe(4);
    expect(progressPrefix(null)).toBe('riddled_guest_');
    expect(progressPrefix('a')).not.toBe(progressPrefix('b'));
  });
});
