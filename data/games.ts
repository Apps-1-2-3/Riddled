import type { GameConfig } from '@/components/game-types';

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

export const chronicle: GameConfig = {
  key: 'chronicle',
  title: 'Chronicle',
  eyebrow: 'Daily history signal',
  instruction: 'Place each event from oldest to newest.',
  hint: 'A living sequence of five pivotal moments.',
  items: [
    { id: 'moon', name: 'Moon Landing', image: photo('photo-1444703686981-a3abbc4d4fe3'), fact: '1969' },
    { id: 'printing', name: 'Printing Press', image: photo('photo-1455390582262-044cdead277a'), fact: 'c. 1440' },
    { id: 'web', name: 'World Wide Web', image: photo('photo-1516321318423-f06f85e504b3'), fact: '1989' },
    { id: 'steam', name: 'Steam Engine', image: photo('photo-1494438639946-1ebd1d20bf85'), fact: '1712' },
    { id: 'dna', name: 'DNA Double Helix', image: photo('photo-1530026405186-ed1f139313f8'), fact: '1953' },
  ],
  correctOrder: ['printing', 'steam', 'dna', 'moon', 'web'],
};

export const ledger: GameConfig = {
  key: 'ledger',
  title: 'Ledger',
  eyebrow: 'Daily value signal',
  instruction: 'Place each object from least expensive to most expensive.',
  hint: 'Think in present-day market value, not sentiment.',
  items: [
    { id: 'watch', name: 'Luxury Watch', image: photo('photo-1524805444758-089113d48a6d'), fact: '~$9,000' },
    { id: 'guitar', name: 'Vintage Guitar', image: photo('photo-1525201548942-d8732f6617a0'), fact: '~$2,000' },
    { id: 'jet', name: 'Private Jet', image: photo('photo-1436491865332-7a61a109cc05'), fact: '~$50M' },
    { id: 'coffee', name: 'Espresso', image: photo('photo-1495474472287-4d71bcdd2085'), fact: '~$4' },
    { id: 'home', name: 'Coastal Home', image: photo('photo-1510798831971-661eb04b3739'), fact: '~$1.5M' },
  ],
  correctOrder: ['coffee', 'guitar', 'watch', 'home', 'jet'],
};

export const anchor: GameConfig = {
  key: 'anchor',
  title: 'Anchor',
  eyebrow: 'Daily mass signal',
  instruction: 'Place each item from lightest to heaviest.',
  hint: 'Trust scale, structure, and material density.',
  items: [
    { id: 'feather', name: 'Falcon Feather', image: photo('photo-1511497584788-876760111969'), fact: '~1 g' },
    { id: 'bicycle', name: 'Road Bicycle', image: photo('photo-1485965120184-e220f721d03e'), fact: '~8 kg' },
    { id: 'piano', name: 'Grand Piano', image: photo('photo-1520523839897-bd0b52f945a0'), fact: '~500 kg' },
    { id: 'whale', name: 'Blue Whale', image: photo('photo-1568430462989-44163eb1752f'), fact: '~150 t' },
    { id: 'meteor', name: 'Meteorite', image: photo('photo-1614728263952-84ea256f9679'), fact: '~2,500 kg' },
  ],
  correctOrder: ['feather', 'bicycle', 'piano', 'meteor', 'whale'],
};
