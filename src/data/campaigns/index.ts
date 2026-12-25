import type { Riddle } from '@/data/riddles';
import { filmLevels } from './films';
import { chessTerrains } from './chess';
import { footballTerrains } from './football';

export type CampaignRiddle = Omit<Riddle, 'date'>;
export type CampaignLevel = { number: number; riddles: readonly [CampaignRiddle, ...CampaignRiddle[]] };
export type Terrain = { title: string; levels: readonly CampaignLevel[] };
export type CampaignTheme = 'cinema' | 'chess' | 'football';
export type Campaign = {
  slug: string;
  title: string;
  description: string;
  theme: CampaignTheme;
  badgeTitle: string;
  terrains: readonly Terrain[];
};

export const campaigns: readonly Campaign[] = [
  {
    slug: 'films',
    title: 'Films',
    description: 'From the silver screen to the Oscar vault, follow the clues through familiar scenes and the craft behind them.',
    theme: 'cinema',
    badgeTitle: 'Films Master Badge',
    terrains: [
      { title: 'The Silver Screen', levels: filmLevels.slice(0, 10) },
      { title: "Director’s Cut", levels: filmLevels.slice(10, 20) },
      { title: 'The Oscar Vault', levels: filmLevels.slice(20, 30) },
    ],
  },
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
];
