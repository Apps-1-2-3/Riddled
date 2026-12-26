import { describe, expect, it, vi } from 'vitest';
import { campaigns } from '../data/campaigns';
import { checkGuess, normaliseGuess } from './checkGuess';
import { campaignAwards, countRiddles, levelMastered, levelUnlocked, maxClues, sanitizeProgress, type CampaignProgress } from './campaignProgress';
import { readProgress, writeProgress } from './progressStorage';
import { campaignLevelProgress, indexProgress, mergeProgress } from './userProgress';

const films = campaigns.find((campaign) => campaign.slug === 'films');
if (!films) throw new Error('Films campaign is missing');

const result = { clues_used: 5, elapsed_seconds: 76, completed_at: '2027-01-02T00:00:00Z' };

describe('Films campaign', () => {
  it('ships 90 unique riddles with playable clues and aliases', () => {
    expect(films.terrains.map((terrain) => terrain.levels.length)).toEqual([10, 10, 10]);
    const riddles = films.terrains.flatMap((terrain) => terrain.levels.flatMap((level) => [...level.riddles]));
    expect(new Set(riddles.map(({ id }) => id)).size).toBe(90);
    expect(new Set(riddles.map(({ answer }) => normaliseGuess(answer))).size).toBe(90);
    for (const riddle of riddles) {
      expect(riddle.clues.filter((clue) => clue.trim())).toHaveLength(3);
      expect(riddle.explanation.trim()).not.toBe('');
      expect(checkGuess(`the ${riddle.answer.replace(/^the /i, '')}`, riddle).kind).toBe('CORRECT');
      for (const alias of riddle.acceptedAliases) expect(checkGuess(alias, riddle).kind).toBe('CORRECT');
    }
  });

  it('unlocks the next level and awards a slice only after a complete terrain', () => {
    const terrain = films.terrains[0];
    const progress: CampaignProgress = {};
    expect(levelUnlocked(terrain, terrain.levels[0], progress)).toBe(true);
    expect(levelUnlocked(terrain, terrain.levels[1], progress)).toBe(false);
    for (let level = 1; level <= 9; level++) progress[level] = result;
    expect(levelUnlocked(terrain, terrain.levels[9], progress)).toBe(true);
    expect(campaignAwards(films, progress)).toEqual({ unlockedTerrains: [1], badgeSlices: [], masteredSlices: [] });
    progress[10] = result;
    expect(campaignAwards(films, progress)).toEqual({ unlockedTerrains: [1, 2], badgeSlices: [1], masteredSlices: [] });
    for (let level = 11; level <= 30; level++) progress[level] = result;
    expect(campaignAwards(films, progress)).toEqual({ unlockedTerrains: [1, 2, 3], badgeSlices: [1, 2, 3], masteredSlices: [] });
  });

  it('drops invalid or out-of-range stored records', () => {
    expect(sanitizeProgress({ 1: result, 2: { ...result, clues_used: -1 }, 31: result }, 30)).toEqual({ 1: result });
  });
});

describe.each(['chess', 'football', 'midnight-heist', 'mind-benders'])('%s campaign', (slug) => {
  const campaign = campaigns.find((entry) => entry.slug === slug);
  if (!campaign) throw new Error(`Missing campaign ${slug}`);

  it('ships three five-level terrains with one riddle per level', () => {
    const levels = campaign.terrains.flatMap((terrain) => terrain.levels);
    expect(campaign.terrains.map(({ levels }) => countRiddles(levels))).toEqual([5, 5, 5]);
    expect(levels.map(({ number }) => number)).toEqual(Array.from({ length: 15 }, (_, i) => i + 1));
    expect(levels.every(({ riddles }) => riddles.length === 1 && riddles[0].clues.length === 3)).toBe(true);
    expect(new Set(levels.map(({ riddles }) => riddles[0].id)).size).toBe(15);
    expect(maxClues(countRiddles(campaign.terrains[0].levels))).toBe(15);
    for (const { riddles: [riddle] } of levels) {
      expect(riddle.clues.every((clue) => clue.trim())).toBe(true);
      expect(riddle.explanation.trim()).not.toBe('');
      for (const alias of riddle.acceptedAliases) expect(checkGuess(alias, riddle).kind).toBe('CORRECT');
    }
  });

  it('restores one- and two-clue wins and unlocks terrain after level five and ten', () => {
    const progress: CampaignProgress = {};
    for (let level = 1; level <= 15; level++) {
      const row = { ...result, campaign_slug: slug, level_number: level, terrain_index: Math.floor((level - 1) / 5), clues_used: level % 2 + 1 };
      progress[level] = indexProgress([], [row]).campaigns[`${slug}:${level}`];
      expect(progress[level]?.clues_used).toBe(row.clues_used);
      if (level === 4) expect(campaignAwards(campaign, progress).unlockedTerrains).toEqual([1]);
      if (level === 5) expect(campaignAwards(campaign, progress)).toEqual({ unlockedTerrains: [1, 2], badgeSlices: [1], masteredSlices: [] });
      if (level === 10) expect(campaignAwards(campaign, progress)).toEqual({ unlockedTerrains: [1, 2, 3], badgeSlices: [1, 2], masteredSlices: [] });
    }
    expect(campaignAwards(campaign, progress).badgeSlices).toEqual([1, 2, 3]);
  });
});

it.each(campaigns)('requires a full Clue-1 sweep to master each $title terrain', (campaign) => {
  const progress: CampaignProgress = {};
  const opening = campaign.terrains[0];
  expect(campaign.terrains.map(({ levels }) => countRiddles(levels))).toEqual(campaign.slug === 'films' ? [30, 30, 30] : [5, 5, 5]);
  for (const level of opening.levels.slice(1)) progress[level.number] = { ...result, clues_used: level.riddles.length };
  expect(campaignAwards(campaign, progress).masteredSlices).toEqual([]);
  const first = opening.levels[0];
  progress[first.number] = { ...result, clues_used: first.riddles.length + 1 };
  expect(campaignAwards(campaign, progress)).toMatchObject({ badgeSlices: [1], masteredSlices: [] });
  progress[first.number] = { ...result, clues_used: first.riddles.length };
  expect(campaignAwards(campaign, progress).masteredSlices).toEqual([1]);
  for (const terrain of campaign.terrains.slice(1)) {
    for (const level of terrain.levels) progress[level.number] = { ...result, clues_used: level.riddles.length };
  }
  expect(campaignAwards(campaign, progress).masteredSlices).toEqual([1, 2, 3]);
});

it.each(campaigns)('restores $title mastery from saved runs and sign-in data', (campaign) => {
  const [opening, second] = campaign.terrains;
  const sweep = [...opening.levels, ...second.levels].map((level) => ({
    ...result,
    campaign_slug: campaign.slug,
    terrain_index: 0, // Older records can have the original terrain index.
    level_number: level.number,
    clues_used: level.riddles.length,
  }));
  const first = opening.levels[0];
  const [lastOpeningLevel] = opening.levels.slice(-1);
  const storage = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  try {
    const guest = indexProgress([], sweep.slice(0, opening.levels.length - 1));
    expect(writeProgress(null, guest)).toBe(true);
    const cached = readProgress(null);
    const beforeSignIn = campaignLevelProgress(campaign, cached.campaigns);
    expect(campaignAwards(campaign, beforeSignIn).masteredSlices).toEqual([]);
    expect(levelMastered(first, beforeSignIn[first.number])).toBe(true);
    expect(levelMastered(lastOpeningLevel, beforeSignIn[lastOpeningLevel.number])).toBe(false);

    const cloud = indexProgress([], [{ ...sweep[0], clues_used: first.riddles.length + 1 }, ...sweep.slice(opening.levels.length - 1)]);
    const signedIn = campaignLevelProgress(campaign, mergeProgress(cloud, cached).campaigns);
    expect(campaignAwards(campaign, signedIn).masteredSlices).toEqual([1, 2]);
    expect(levelMastered(lastOpeningLevel, signedIn[lastOpeningLevel.number])).toBe(true);
    expect(levelMastered(first, cloud.campaigns[`${campaign.slug}:${first.number}`])).toBe(false);
  } finally {
    vi.unstubAllGlobals();
  }
});
