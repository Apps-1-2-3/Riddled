import { describe, expect, it } from 'vitest';
import { campaigns } from '../data/campaigns';
import { checkGuess, normaliseGuess } from './checkGuess';
import { campaignAwards, levelUnlocked, sanitizeProgress, type CampaignProgress } from './campaignProgress';

const films = campaigns.find((campaign) => campaign.slug === 'films');
if (films?.status !== 'active') throw new Error('Films campaign is missing');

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
    expect(campaignAwards(films, progress)).toEqual({ unlockedTerrains: [1], badgeSlices: [] });
    progress[10] = result;
    expect(campaignAwards(films, progress)).toEqual({ unlockedTerrains: [1, 2], badgeSlices: [1] });
    for (let level = 11; level <= 30; level++) progress[level] = result;
    expect(campaignAwards(films, progress)).toEqual({ unlockedTerrains: [1, 2, 3], badgeSlices: [1, 2, 3] });
  });

  it('drops invalid or out-of-range stored records', () => {
    expect(sanitizeProgress({ 1: result, 2: { ...result, clues_used: -1 }, 31: result }, 30)).toEqual({ 1: result });
  });
});
