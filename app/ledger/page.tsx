import { GameEngine } from '@/components/game-engine';
import { SiteNav } from '@/components/site-nav';
import { ledger } from '@/data/games';

export default function LedgerPage() {
  return <><SiteNav active="ledger" /><GameEngine config={ledger} /></>;
}
