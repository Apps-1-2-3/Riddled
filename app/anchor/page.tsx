import { GameEngine } from '@/components/game-engine';
import { SiteNav } from '@/components/site-nav';
import { anchor } from '@/data/games';

export default function AnchorPage() {
  return <><SiteNav active="anchor" /><GameEngine config={anchor} /></>;
}
