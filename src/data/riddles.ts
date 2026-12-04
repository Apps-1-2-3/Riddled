export type Riddle = {
  id: string;
  /** Local publication date in YYYY-MM-DD format. */
  date: string;
  clues: [string, string, string];
  answer: string;
  acceptedAliases: string[];
  explanation: string;
};

export type GameStatus = 'playing' | 'solved' | 'failed';

export type PlayerState = {
  riddleId: string;
  date: string;
  startedAt: number | null;
  /** A riddle remains hidden until the player deliberately begins it. */
  hasStarted: boolean;
  endedAt: number | null;
  status: GameStatus;
  unlockedClues: 1 | 2 | 3;
  guesses: string[];
  score: 0 | 1 | 2 | 3;
  /** Prevents a completed daily game from being counted twice in local stats. */
  statsRecorded?: boolean;
};

export const riddles: Riddle[] = [
  {
    id: 'shadow',
    date: '2026-11-26',
    clues: [
      'I am born the instant light arrives, yet I perish in total darkness.',
      'I mimic your every stride and gesture without weight, warmth, or voice.',
      'On sunny afternoons I stretch long beside your heels on the pavement.',
    ],
    answer: 'Shadow',
    acceptedAliases: ['a shadow', 'shadows', 'your shadow'],
    explanation: 'Light creates a shadow by blocking rays, mimicking your silhouette silently until darkness falls.',
  },
  {
    id: 'echo',
    date: '2026-11-27',
    clues: [
      'I live in hollow halls and rocky valleys, owning neither tongue nor lungs.',
      'I can speak every language ever spoken, yet I never start a conversation.',
      'Shout across a canyon and I will throw your own words back at you.',
    ],
    answer: 'Echo',
    acceptedAliases: ['an echo', 'echoes'],
    explanation: 'An echo is reflected sound returning from distant cliffs or empty walls.',
  },
  {
    id: 'candle',
    date: '2026-11-28',
    clues: [
      'I stand tall in my youth and grow shorter the harder I work.',
      'I weep thick, pale tears while wearing a tiny golden crown.',
      'You strike a match to wake me when the power goes out.',
    ],
    answer: 'Candle',
    acceptedAliases: ['a candle', 'candles', 'wax candle'],
    explanation: 'A burning candle melts down in wax tears as its flame consumes the wick.',
  },
  {
    id: 'mirror',
    date: '2026-11-29',
    clues: [
      'I hold a silent twin who vanishes the moment you step away.',
      'My captive copies every blink and frown, yet confuses your left with your right.',
      'You look into my glass face every morning before leaving the house.',
    ],
    answer: 'Mirror',
    acceptedAliases: ['a mirror', 'mirrors', 'looking glass'],
    explanation: 'A mirror reflects your image horizontally reversed whenever you stand before it.',
  },
  {
    id: 'key',
    date: '2026-11-30',
    clues: [
      'I have iron teeth that never chew and a round head that never thinks.',
      'I live in dark pockets and jingle beside my brothers on a metal ring.',
      'Turn me inside a narrow throat and heavy doors swing open.',
    ],
    answer: 'Key',
    acceptedAliases: ['a key', 'keys', 'house key'],
    explanation: 'A key’s notched teeth align pins inside a lock cylinder to open a door.',
  },
  {
    id: 'river',
    date: '2026-12-01',
    clues: [
      'I run endlessly without legs and stay in my bed yet never sleep.',
      'I begin as a whisper in the hills and grow wide enough to carry ships.',
      'I carve valleys through stone on my journey to meet the salty sea.',
    ],
    answer: 'River',
    acceptedAliases: ['a river', 'rivers', 'stream'],
    explanation: 'A river flows continuously along its riverbed from inland highlands to the ocean.',
  },
  {
    id: 'clock',
    date: '2026-12-02',
    clues: [
      'I wear a round face with thin arms that chase each other in endless circles.',
      'I have no voice, yet I tick away every heartbeat of your day.',
      'Hang me on a wall or strap me to your wrist so you are never late.',
    ],
    answer: 'Clock',
    acceptedAliases: ['a clock', 'clocks', 'watch', 'wristwatch'],
    explanation: 'A clock tracks hours, minutes, and seconds with rotating hands across a numbered dial.',
  },
  {
    id: 'needle',
    date: '2026-12-03',
    clues: [
      'I have a single eye that cannot see and a sharp silver snout.',
      'I dive through woven fields dragging a long cotton tail behind me.',
      'Tailors use me to mend torn seams and fasten loose buttons.',
    ],
    answer: 'Needle',
    acceptedAliases: ['a needle', 'needles', 'sewing needle'],
    explanation: 'A sewing needle carries thread through its eye to stitch fabrics together.',
  },
  {
    id: 'umbrella',
    date: '2026-12-04',
    clues: [
      'I sleep folded thin like a bat until the sky begins to weep.',
      'With one click I bloom into a wide dome stretched over metal ribs.',
      'I shield your head from downpours while keeping a dry patch beneath me.',
    ],
    answer: 'Umbrella',
    acceptedAliases: ['an umbrella', 'umbrellas', 'parasol'],
    explanation: 'An umbrella opens its waterproof canopy on ribbed spokes to block rain.',
  },
  {
    id: 'stamp',
    date: '2026-12-05',
    clues: [
      'I have tiny serrated teeth around my square frame and glue on my back.',
      'I stay glued to a single corner yet travel across oceans and borders.',
      'Stick me on an envelope before dropping your letter into a mailbox.',
    ],
    answer: 'Stamp',
    acceptedAliases: ['a stamp', 'postage stamp', 'stamps'],
    explanation: 'A postage stamp sits in the corner of an envelope to pay for its journey worldwide.',
  },
  {
    id: 'sponge',
    date: '2026-12-06',
    clues: [
      'I am riddled with hundreds of tiny caves and winding tunnels.',
      'Though full of holes, I hold onto water better than a cupped hand.',
      'Squeeze me over a sink and I release everything I drank.',
    ],
    answer: 'Sponge',
    acceptedAliases: ['a sponge', 'sponges', 'kitchen sponge'],
    explanation: 'A sponge’s porous structure traps liquid inside its cavities until wrung out.',
  },
  {
    id: 'bridge',
    date: '2026-12-07',
    clues: [
      'I plant my feet on opposite shores and arch my back above rushing water.',
      'I never take a single step, yet thousands cross over me every day.',
      'Cars and walkers use me to pass safely over rivers and gorges.',
    ],
    answer: 'Bridge',
    acceptedAliases: ['a bridge', 'bridges'],
    explanation: 'A bridge spans obstacles like rivers or valleys so traffic can cross without stopping.',
  },
  {
    id: 'onion',
    date: '2026-12-08',
    clues: [
      'I wear dozens of crisp papery coats wrapped tightly one over another.',
      'Peel away every layer of my armor and you will find no core inside.',
      'Slice me on a cutting board and I will make even brave cooks cry.',
    ],
    answer: 'Onion',
    acceptedAliases: ['an onion', 'onions'],
    explanation: 'An onion consists of concentric layers that release eye-irritating gas when sliced.',
  },
  {
    id: 'seed',
    date: '2026-12-09',
    clues: [
      'I look like a lifeless pebble sleeping in the dark, cold earth.',
      'Inside my hard shell sleeps a giant waiting for rain and spring warmth.',
      'Plant me in soil and I will crack open to send roots down and leaves up.',
    ],
    answer: 'Seed',
    acceptedAliases: ['a seed', 'seeds', 'acorn'],
    explanation: 'A seed holds an embryonic plant dormant until moisture and warmth trigger germination.',
  },
  {
    id: 'compass',
    date: '2026-12-10',
    clues: [
      'I tremble inside a round glass house, answering an invisible pull.',
      'Spin me in circles or carry me through fog, yet my painted tip refuses to turn.',
      'Hikers and sailors trust my needle to always point north.',
    ],
    answer: 'Compass',
    acceptedAliases: ['a compass', 'magnetic compass'],
    explanation: 'A magnetic compass aligns its needle with Earth’s magnetic field to indicate north.',
  },
  {
    id: 'cloud',
    date: '2026-12-11',
    clues: [
      'I drift like sheared wool across blue plains without wings or feathers.',
      'I change shapes in the wind, turning dark gray when my belly grows heavy.',
      'When I can hold no more, I weep rain or snow onto the fields below.',
    ],
    answer: 'Cloud',
    acceptedAliases: ['a cloud', 'clouds', 'raincloud'],
    explanation: 'Clouds are airborne collections of water droplets that release precipitation when saturated.',
  },
  {
    id: 'book',
    date: '2026-12-12',
    clues: [
      'I have a stiff spine that never bends and hundreds of pale leaves.',
      'I hold the voices of strangers and worlds you have never visited.',
      'Open my covers and read my inked lines from left to right.',
    ],
    answer: 'Book',
    acceptedAliases: ['a book', 'books', 'novel'],
    explanation: 'A bound book preserves written stories and knowledge across paper pages.',
  },
  {
    id: 'fire',
    date: '2026-12-13',
    clues: [
      'I dance bright and hungry when fed dry wood, growing taller with every meal.',
      'I breathe air to stay alive, yet a single gulp of water kills me instantly.',
      'Campers gather around my warm orange glow at night.',
    ],
    answer: 'Fire',
    acceptedAliases: ['a fire', 'flame', 'flames', 'campfire'],
    explanation: 'Fire consumes fuel and oxygen to produce heat and light, but is extinguished by water.',
  },
  {
    id: 'coin',
    date: '2026-12-14',
    clues: [
      'I have a head and a tail, yet no neck, ribs, or legs between them.',
      'Stamped from gleaming metal, I pass through thousands of hands over my life.',
      'Flip me in the air to settle a bet, or drop me into a vending machine.',
    ],
    answer: 'Coin',
    acceptedAliases: ['a coin', 'coins', 'penny', 'quarter'],
    explanation: 'A metal coin features an obverse (heads) and reverse (tails) used as currency.',
  },
  {
    id: 'pillow',
    date: '2026-12-15',
    clues: [
      'I lose my plump shape every night under the weight of a heavy thought-filled crown.',
      'I catch silent dreams until dawn without ever closing an eye.',
      'Fluff me back up each morning at the head of your bed.',
    ],
    answer: 'Pillow',
    acceptedAliases: ['a pillow', 'pillows', 'cushion'],
    explanation: 'A pillow cushions your head during sleep and regains its loft when fluffed.',
  },
  {
    id: 'footprint',
    date: '2026-12-16',
    clues: [
      'The more of me you take, the more of me you leave behind.',
      'I appear in wet sand, soft mud, and fresh winter snow.',
      'Trackers follow my trail to see which way you walked.',
    ],
    answer: 'Footprint',
    acceptedAliases: ['a footprint', 'footprints', 'footstep', 'footsteps'],
    explanation: 'Every step you take leaves behind another impression of your sole on soft ground.',
  },
  {
    id: 'anchor',
    date: '2026-12-17',
    clues: [
      'When you need me, you throw me overboard into the dark depths.',
      'When you are ready to leave, you haul me back up dripping wet.',
      'My heavy iron flukes bite the seabed to keep a ship from drifting.',
    ],
    answer: 'Anchor',
    acceptedAliases: ['an anchor', 'anchors', 'ship anchor'],
    explanation: 'A ship’s anchor is dropped to grip the seafloor while moored and raised to set sail.',
  },
  {
    id: 'zipper',
    date: '2026-12-18',
    clues: [
      'Two rows of tiny metal teeth stand facing each other without a mouth.',
      'Pull my tab upward and the teeth lock tightly together in a single track.',
      'You slide me shut every time you put on a jacket or backpack.',
    ],
    answer: 'Zipper',
    acceptedAliases: ['a zipper', 'zippers', 'zip'],
    explanation: 'A zipper’s slider interlocks two opposing tracks of teeth to fasten fabric.',
  },
  {
    id: 'snow',
    date: '2026-12-19',
    clues: [
      'I fall from winter clouds in millions of unique six-sided lace crystals.',
      'I muffle footsteps under a bright white blanket without making a sound.',
      'Hold me in your bare palm and I turn into a drop of cold water.',
    ],
    answer: 'Snow',
    acceptedAliases: ['snowflake', 'snowflakes', 'snowfall'],
    explanation: 'Snow falls as hexagonal ice crystals that blanket the ground and melt upon warming.',
  },
  {
    id: 'map',
    date: '2026-12-20',
    clues: [
      'I hold vast oceans without a single drop of water.',
      'I contain towering mountains without rocks and cities without people.',
      'Fold me into your glovebox or open me on a screen to find your way.',
    ],
    answer: 'Map',
    acceptedAliases: ['a map', 'maps', 'atlas'],
    explanation: 'A map illustrates geographic features, roads, and cities in flat symbolic form.',
  },
  {
    id: 'bell',
    date: '2026-12-21',
    clues: [
      'I wear a hollow bronze skirt and keep a single iron tongue hanging inside.',
      'I remain completely mute until someone swings me or strikes my side.',
      'I ring out from church towers and schoolyards to call people together.',
    ],
    answer: 'Bell',
    acceptedAliases: ['a bell', 'bells', 'church bell'],
    explanation: 'A bell produces resonant chimes when its internal clapper strikes its metal body.',
  },
  {
    id: 'staircase',
    date: '2026-12-22',
    clues: [
      'I climb from floor to floor without ever moving an inch.',
      'I rise when you face upward and descend the moment you turn around.',
      'Count my flat wooden or stone steps between the lobby and the attic.',
    ],
    answer: 'Staircase',
    acceptedAliases: ['stairs', 'a staircase', 'stairway', 'steps'],
    explanation: 'A staircase provides a stationary series of steps connecting different building levels.',
  },
  {
    id: 'magnet',
    date: '2026-12-23',
    clues: [
      'I reach across empty air with invisible hands to pull iron toward my chest.',
      'Wood, glass, and paper ignore me, yet paperclips leap to cling to my ends.',
      'I have a north pole and a south pole—opposites attract while equals push away.',
    ],
    answer: 'Magnet',
    acceptedAliases: ['a magnet', 'magnets', 'bar magnet'],
    explanation: 'A magnet generates a magnetic field that attracts ferromagnetic metals like iron and steel.',
  },
  {
    id: 'lightning',
    date: '2026-12-24',
    clues: [
      'I split dark storm clouds in a jagged flash of blinding silver-white.',
      'I vanish in less than a second, long before my booming voice reaches your ears.',
      'Count the seconds after seeing me to judge how close the thunderstorm is.',
    ],
    answer: 'Lightning',
    acceptedAliases: ['lightning bolt', 'a lightning bolt', 'thunderbolt'],
    explanation: 'Lightning flashes at the speed of light, arriving seconds before the slower sound of thunder.',
  },
  {
    id: 'memory',
    date: '2026-12-25',
    clues: [
      'I am a vast library inside your skull with no shelves, ink, or paper.',
      'I hold childhood summers, familiar faces, and songs from years ago.',
      'Though locked inside your mind, I can fade if never visited.',
    ],
    answer: 'Memory',
    acceptedAliases: ['a memory', 'memories'],
    explanation: 'Memory stores past experiences and knowledge inside the brain without physical pages.',
  },
];
