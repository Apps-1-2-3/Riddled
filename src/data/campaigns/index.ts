import type { Riddle } from '@/data/riddles';
import { chessTerrains } from './chess';
import { footballTerrains } from './football';
import { heistTerrains } from './midnight-heist';
import { mindBenderTerrains } from './mind-benders';
import { literatureTerrains } from './literature';
import { musicTerrains } from './music';

export type CampaignRiddle = Omit<Riddle, 'date'>;
export type CampaignLevel = { number: number; riddles: readonly [CampaignRiddle, ...CampaignRiddle[]] };
export type Terrain = { levels: readonly CampaignLevel[] };
export type CampaignTheme = 'cinema' | 'chess' | 'football' | 'heist' | 'paradox' | 'literature' | 'music';
export type Campaign = {
  slug: string;
  title: string;
  description: string;
  theme: CampaignTheme;
  badgeTitle: string;
  parentSlug?: 'films';
  terrains: readonly Terrain[];
};

export { filmCampaigns } from './films';

export const campaigns: readonly Campaign[] = [
  {
    slug: 'chess',
    title: 'Chess',
    description: 'Read the board from opening moves to tactical traps and the endgame.',
    theme: 'chess',
    badgeTitle: 'Chess Master Badge',
    terrains: chessTerrains,
  },
  {
    slug: 'football',
    title: 'Football',
    description: 'Follow the match from kickoff skills and tactics to the moments that decide a final.',
    theme: 'football',
    badgeTitle: 'Football Champion Badge',
    terrains: footballTerrains,
  },
  {
    slug: 'midnight-heist',
    title: 'The Midnight Heist',
    description: 'Follow a trail of midnight clues from a shattered display case to the mastermind behind the theft.',
    theme: 'heist',
    badgeTitle: 'Detective Crest',
    terrains: heistTerrains,
  },
  {
    slug: 'mind-benders',
    title: 'Mind-Benders & Paradoxes',
    description: 'Illusions of sight, traps of time, and truths that vanish the moment you name them.',
    theme: 'paradox',
    badgeTitle: 'Paradox Emblem',
    terrains: mindBenderTerrains,
  },
  {
    slug: 'literature',
    title: 'Literature',
    description: "Unravel iconic characters, symbols, and stories from the world's greatest books.",
    theme: 'literature',
    badgeTitle: 'Literary Crest',
    terrains: literatureTerrains,
  },
  {
    slug: 'music',
    title: 'Music',
    description: 'From wooden strings and vinyl grooves to grand symphonies—decode the world of sound.',
    theme: 'music',
    badgeTitle: 'Harmonic Emblem',
    terrains: musicTerrains,
  },
];
