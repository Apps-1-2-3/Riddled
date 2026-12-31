import type { CampaignLevel, Terrain } from './index';

const levels: readonly CampaignLevel[] = [
  {
    number: 1,
    riddles: [{
      id: 'music-1',
      answer: "Piano",
      acceptedAliases: ["a piano", "grand piano", "keyboard"],
      clues: [
        "Eighty-eight teeth of ivory and night stand in a gleaming row, yet never bite the gentle hands that make my music flow; press down a key and felt-tipped hammers strike hidden strings inside, filling concert halls with thunder or a whisper soft and wide.",
        "Played with two hands and foot pedals, I have 52 white keys and 36 black keys.",
        "I am the classic keyboard instrument whose keys trigger hammers to strike internal strings.",
      ],
      explanation: "Both a percussion and string instrument, the piano's 88 keys span more than seven octaves.",
    }],
  },
  {
    number: 2,
    riddles: [{
      id: 'music-2',
      answer: "Guitar",
      acceptedAliases: ["a guitar", "acoustic guitar", "electric guitar"],
      clues: [
        "Six tight-drawn wires stretched across a figure-eight of wood, fretted along a slender neck where nimble fingers stood; strum me beside a campfire or plug me in on stage, I carry folk songs, blues, and rock across every modern age.",
        "Usually played with a plectrum (pick) or fingertips over a central sound hole.",
        "I am the six-stringed fretted instrument played by strumming or plucking.",
      ],
      explanation: "From acoustic ballads to amplified rock, the six-string guitar is the world's most popular handheld instrument.",
    }],
  },
  {
    number: 3,
    riddles: [{
      id: 'music-3',
      answer: "Drum",
      acceptedAliases: ["drums", "a drum", "drum kit"],
      clues: [
        "I have no strings to pluck and no brass keys to press, yet every marching army and band relies on my address; stretched tight across a hollow shell, I wake beneath a stick, keeping the steady heartbeat of the song with every hit.",
        "Played with wooden sticks, brushes, or bare hands to set a song's rhythm and tempo.",
        "I am the percussion instrument beaten with sticks to keep the beat.",
      ],
      explanation: "Drums are humanity's oldest rhythmic instruments, anchoring tempo across every musical genre.",
    }],
  },
  {
    number: 4,
    riddles: [{
      id: 'music-4',
      answer: "Microphone",
      acceptedAliases: ["mic", "a microphone"],
      clues: [
        "Crowned in a silver mesh cage at the center of the stage, I drink a singer's quiet breath and turn it into rage; without my cord or wireless wave no stadium could hear a single note whispered into my metal sphere.",
        "Performers hold me on a stand or in hand to amplify vocals through speakers.",
        "I am the device that converts a singer's voice into an amplified audio signal.",
      ],
      explanation: "A microphone acts as a transducer, converting acoustic air vibrations into electrical audio signals.",
    }],
  },
  {
    number: 5,
    riddles: [{
      id: 'music-5',
      answer: "Headphones",
      acceptedAliases: ["earphones", "headset"],
      clues: [
        "Two cushioned cups linked by an arch that bridge across your crown, sealing out the noisy street and turning traffic down; I turn a crowded subway car into a private hall, playing a concert meant for just one listener of all.",
        "Worn over or inside your ears so you can listen to music privately.",
        "I am the pair of wearable speakers placed over the ears for private listening.",
      ],
      explanation: "Headphones direct stereo sound straight to each ear while isolating the listener from outside noise.",
    }],
  },
  {
    number: 6,
    riddles: [{
      id: 'music-6',
      answer: "Vinyl Record",
      acceptedAliases: ["vinyl", "record", "gramophone record", "lp"],
      clues: [
        "A flat black disc of spiral hills spinning round and round, where one microscopic diamond needle reads a canyon full of sound; flip me over for Side B and hear a warm analog hiss that digital files always miss.",
        "Played at 33⅓ or 45 RPM on a turntable.",
        "I am the grooved analog disc played on a record player or turntable.",
      ],
      explanation: "A turntable stylus traces microscopic wavy grooves etched into vinyl to reproduce analog sound.",
    }],
  },
  {
    number: 7,
    riddles: [{
      id: 'music-7',
      answer: "Echo",
      acceptedAliases: ["an echo", "reverberation"],
      clues: [
        "I speak only when spoken to, yet never learn a word; shout across a rocky gorge and my reply is heard; I fade a little softer with every bounce I take, mimicking your voice across the canyon and the lake.",
        "Caused by sound waves reflecting off distant walls, mountains, or empty halls.",
        "I am the repeated reflection of a sound heard after a short delay.",
      ],
      explanation: "An echo occurs when sound waves bounce off a distant surface and return to the listener's ears.",
    }],
  },
  {
    number: 8,
    riddles: [{
      id: 'music-8',
      answer: "Metronome",
      acceptedAliases: ["a metronome"],
      clues: [
        "A pyramid of polished wood with a swinging metal bar, slide my weight up or down to set how fast your fingers are; I never play a melody, yet every student knows my steady 'tick-tock' keeps the band from speeding up the tempo.",
        "Used by musicians during practice to mark exact beats per minute (BPM).",
        "I am the ticking device that keeps a steady musical tempo during practice.",
      ],
      explanation: "Patented in 1815, the metronome gives musicians a precise audible pulse in beats per minute.",
    }],
  },
  {
    number: 9,
    riddles: [{
      id: 'music-9',
      answer: "Violin",
      acceptedAliases: ["a violin", "fiddle"],
      clues: [
        "Tucked beneath a player's chin with scroll of carved maple wood, four tuned strings sing sorrowful or fierce as a human voice could; drawn across with rosin-dusted hair from a horse's tail, I lead the orchestra's front row without a single fret or nail.",
        "Smaller than a cello or viola, played with a bow resting on the left shoulder.",
        "I am the highest-pitched four-stringed wooden instrument played with a bow.",
      ],
      explanation: "Crafted to perfection by masters like Stradivari, the violin is the soprano voice of the string family.",
    }],
  },
  {
    number: 10,
    riddles: [{
      id: 'music-10',
      answer: "Lyrics",
      acceptedAliases: ["song lyrics", "words"],
      clues: [
        "I have no notes upon a staff and make no sound alone, yet when I wed a melody, a song becomes well-known; printed inside album sleeves or sung by crowds at night, I give a tune its story, rhyme, and emotional bite.",
        "Often confused with poetry, I am written to be sung to music.",
        "I am the written words of a song.",
      ],
      explanation: "Derived from the ancient Greek 'lyre,' lyrics give vocal music its narrative and meaning.",
    }],
  },
  {
    number: 11,
    riddles: [{
      id: 'music-11',
      answer: "Orchestra",
      acceptedAliases: ["an orchestra", "symphony orchestra"],
      clues: [
        "A hundred players dressed in black seated in a crescent arc, strings in front and brass behind ready for the spark; woodwinds, timpani, and harp breathe together as one beast, filling grand theaters with sound from west to east.",
        "Divided into four families—strings, woodwinds, brass, and percussion—led by a conductor.",
        "I am the large ensemble of musicians playing classical instruments together.",
      ],
      explanation: "A full symphony orchestra blends up to 100 musicians across four instrumental sections.",
    }],
  },
  {
    number: 12,
    riddles: [{
      id: 'music-12',
      answer: "Conductor's Baton",
      acceptedAliases: ["baton", "conductors baton", "wand"],
      clues: [
        "Slender, lightweight, painted white, gripped in one raised right hand, I make no sound of my own yet rule a hundred-piece band; every sweeping arc and sharp downbeat carved into the air tells strings when to whisper and brass when to blare.",
        "Waved from the podium at the front of an orchestra to keep every player synchronized.",
        "I am the thin white stick used by an orchestra conductor to direct musicians.",
      ],
      explanation: "The baton extends the conductor's gestures so musicians in the back rows can clearly see every beat.",
    }],
  },
  {
    number: 13,
    riddles: [{
      id: 'music-13',
      answer: "Lullaby",
      acceptedAliases: ["a lullaby", "cradle song"],
      clues: [
        "Sung in darkened nurseries when stars begin to peep, a slow and gentle rocking tune that coaxes eyes to sleep; mothers across every tongue have hummed my soothing grace to calm a restless little one into dreamland's quiet embrace.",
        "Brahms composed the world's most famous melody of this kind.",
        "I am a quiet, soothing song sung to help a baby or child fall asleep.",
      ],
      explanation: "Found in every human culture, lullabies use slow, repetitive rhythms to lower heart rate and induce sleep.",
    }],
  },
  {
    number: 14,
    riddles: [{
      id: 'music-14',
      answer: "Chorus",
      acceptedAliases: ["refrain", "the chorus"],
      clues: [
        "Verses tell the verses' tale and change with every line, but I return between them all with hooks that stick and shine; I am the part the radio plays and fans remember best, belted out by thousands with hands upon their chest.",
        "Also called the refrain, I am the repeated, catchiest section of a song.",
        "I am the main repeated section of a song that everyone sings along to.",
      ],
      explanation: "The chorus delivers a song's central hook and emotional peak, repeating after each verse.",
    }],
  },
  {
    number: 15,
    riddles: [{
      id: 'music-15',
      answer: "Symphony",
      acceptedAliases: ["a symphony"],
      clues: [
        "Built in four grand movements—fast, slow, dance, and bold finale—I need no singer on the stage to tell a sweeping story; Beethoven wrote nine of me, even after losing sound, turning silence into joy that echoes the world around.",
        "An extended multi-movement orchestral work perfected by Haydn, Mozart, and Beethoven.",
        "I am a grand, multi-movement musical composition written for a full orchestra.",
      ],
      explanation: "Beethoven's Ninth Symphony remains one of the most celebrated orchestral works ever composed.",
    }],
  },
];

export const musicTerrains: readonly Terrain[] = [
  { levels: levels.slice(0, 5) },
  { levels: levels.slice(5, 10) },
  { levels: levels.slice(10) },
];
