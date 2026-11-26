export type GameItem = {
  id: string;
  name: string;
  image: string;
  fact: string;
};

export type GameConfig = {
  key: 'chronicle' | 'ledger' | 'anchor';
  title: string;
  eyebrow: string;
  instruction: string;
  hint: string;
  items: GameItem[];
  /** Item IDs in their correct left-to-right / top-to-bottom order. */
  correctOrder: string[];
};
