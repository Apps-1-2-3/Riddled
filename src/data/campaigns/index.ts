import type { Riddle } from '@/data/riddles';
import { filmLevels } from './films';

export type CampaignRiddle = Omit<Riddle, 'date'>;
export type CampaignLevel = { number: number; riddles: readonly [CampaignRiddle, CampaignRiddle, CampaignRiddle] };
export type Terrain = { title: string; levels: readonly CampaignLevel[] };
export type Campaign = {
  slug: string;
  title: string;
  description: string;
} & (
  | { status: 'active'; terrains: readonly Terrain[] }
  | { status: 'coming-soon'; plannedRiddles: number }
);
export type ActiveCampaign = Extract<Campaign, { status: 'active' }>;

export const campaigns: readonly Campaign[] = [
  {
    slug: 'films',
    title: 'Films',
    description: 'From the silver screen to the Oscar vault, follow the clues through familiar scenes and the craft behind them.',
    status: 'active',
    terrains: [
      { title: 'The Silver Screen', levels: filmLevels.slice(0, 10) },
      { title: "Director’s Cut", levels: filmLevels.slice(10, 20) },
      { title: 'The Oscar Vault', levels: filmLevels.slice(20, 30) },
    ],
  },
  {
    slug: 'sports',
    title: 'Sports',
    description: 'A new trail through sporting legends, game-day rituals, and the gear that makes the game.',
    status: 'coming-soon',
    plannedRiddles: 90,
  },
];
