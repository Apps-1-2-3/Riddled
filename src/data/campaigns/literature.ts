import type { CampaignLevel, Terrain } from './index';

const levels: readonly CampaignLevel[] = [
  {
    number: 1,
    riddles: [{
      id: 'literature-1',
      answer: "Sherlock Holmes",
      acceptedAliases: ["sherlock", "holmes"],
      clues: [
        "From rooms at 221B I read the mud upon your sleeve, noticing every tiny clue that careless eyes will leave; with violin, pipe, and magnifying glass, I solve the darkest crime before the London fog can pass.",
        "Created by Arthur Conan Doyle, I investigate alongside my loyal chronicler Dr. John Watson.",
        "I am the world's most famous fictional consulting detective from Baker Street.",
      ],
      explanation: "Sherlock Holmes pioneered forensic deduction in literature, solving mysteries through observation and logic.",
    }],
  },
  {
    number: 2,
    riddles: [{
      id: 'literature-2',
      answer: "Dracula",
      acceptedAliases: ["count dracula", "vampire"],
      clues: [
        "A pale Transylvanian count who casts no shadow on the wall, sleeping in native castle soil until the night-birds call; I cross the sea on phantom ships and fear the morning sun, defeated only by a stake before my reign's begun.",
        "Bram Stoker's 1897 gothic villain, repelled by garlic, crucifixes, and daylight.",
        "I am the legendary vampire count hunted by Professor Van Helsing.",
      ],
      explanation: "Bram Stoker's Count Dracula defined modern vampire lore in his 1897 epistolary novel.",
    }],
  },
  {
    number: 3,
    riddles: [{
      id: 'literature-3',
      answer: "Frankenstein",
      acceptedAliases: ["frankenstein's monster", "frankensteins monster", "the creature"],
      clues: [
        "Stitched together in a lonely tower from graveyard clay and bone, sparked to life by lightning's bolt yet cursed to walk alone; eight feet tall with yellow eyes and yearning to be loved, I haunt my young creator across frozen seas above.",
        "Written by Mary Shelley in 1818—often mistaken by the name of the scientist who built me.",
        "I am the stitched-together creature brought to life by Victor Frankenstein.",
      ],
      explanation: "Mary Shelley's 1818 classic explores creation and abandonment through Victor Frankenstein and his tragic creature.",
    }],
  },
  {
    number: 4,
    riddles: [{
      id: 'literature-4',
      answer: "Pinocchio",
      acceptedAliases: ["wooden puppet"],
      clues: [
        "Carved from a talking piece of pine by an old woodcarver's hand, I ran away from school to seek a noisy pleasure-land; every honest deed brings flesh and heartbeat closer near, yet every lie I dare to tell grows longer in the mirror.",
        "Created by Carlo Collodi, my wooden nose stretches whenever I tell a falsehood.",
        "I am the wooden puppet boy who dreams of becoming a real boy.",
      ],
      explanation: "In Carlo Collodi's classic tale, Pinocchio's nose grows with every lie until he learns honesty and courage.",
    }],
  },
  {
    number: 5,
    riddles: [{
      id: 'literature-5',
      answer: "Romeo and Juliet",
      acceptedAliases: ["romeo & juliet", "romeo", "juliet"],
      clues: [
        "Two young hearts in fair Verona divided by ancient hate, whispering vows beneath a balcony against their family's fate; a friar's sleeping draught goes wrong inside a silent tomb, turning a secret wedding into tragedy and gloom.",
        "Shakespeare's 'star-crossed lovers' from the rival houses of Montague and Capulet.",
        "We are the famous tragic lovers in William Shakespeare's play set in Verona.",
      ],
      explanation: "Shakespeare's Romeo and Juliet remains the world's best-known tragedy of forbidden young love.",
    }],
  },
  {
    number: 6,
    riddles: [{
      id: 'literature-6',
      answer: "The Metamorphosis",
      acceptedAliases: ["metamorphosis", "gregor samsa", "kafka", "cockroach", "insect"],
      clues: [
        "I went to sleep a weary salesman paying off my family's debt, and woke upon my bedroom sheets a creature none forget; with armored back and waving legs I could not turn the key, locked inside my quiet room while loved ones shrank from me.",
        "Franz Kafka's iconic 1915 story opening with Gregor Samsa waking up transformed.",
        "I am Franz Kafka's famous novella in which a man wakes up transformed into a giant insect.",
      ],
      explanation: "Franz Kafka's 'The Metamorphosis' is a landmark of modern literature about alienation and family duty.",
    }],
  },
  {
    number: 7,
    riddles: [{
      id: 'literature-7',
      answer: "Crime and Punishment",
      acceptedAliases: ["crime & punishment", "raskolnikov", "dostoevsky"],
      clues: [
        "In a cramped St. Petersburg attic, a proud young student plots a crime, believing higher minds stand free above the laws of time; an axe falls on a pawnbroker, yet guilt becomes his cell, until a gentle soul walks with him out of mental hell.",
        "Fyodor Dostoevsky's 1866 psychological masterpiece following Rodion Raskolnikov.",
        "I am Dostoevsky's famous novel about a student tormented by guilt after committing murder.",
      ],
      explanation: "Dostoevsky's 'Crime and Punishment' traces Raskolnikov's psychological collapse and eventual redemption.",
    }],
  },
  {
    number: 8,
    riddles: [{
      id: 'literature-8',
      answer: "The Great Gatsby",
      acceptedAliases: ["gatsby", "jay gatsby", "green light"],
      clues: [
        "Jazz and champagne fill my West Egg mansion every summer night, yet all I truly reach toward is a single distant green light; a self-made millionaire chasing a past he cannot buy, floating face-up in a quiet pool beneath an autumn sky.",
        "F. Scott Fitzgerald's 1925 Roaring Twenties novel narrated by Nick Carraway.",
        "I am the classic American novel about Jay Gatsby's obsession with Daisy Buchanan.",
      ],
      explanation: "Set in 1922 Long Island, Fitzgerald's novel captures the illusion and tragedy of the American Dream.",
    }],
  },
  {
    number: 9,
    riddles: [{
      id: 'literature-9',
      answer: "1984",
      acceptedAliases: ["nineteen eighty-four", "nineteen eighty four", "big brother"],
      clues: [
        "Every wall holds a telescreen that watches while you sleep, and Thought Police patrol the words and memories you keep; two plus two equals whatever the Party says is true, while giant posters warn the streets: Big Brother's watching you.",
        "George Orwell's dystopian novel introducing Newspeak, Doublethink, and Room 101.",
        "I am George Orwell's famous dystopian novel about Winston Smith and Big Brother.",
      ],
      explanation: "Published in 1949, Orwell's '1984' gave the world concepts like Big Brother and the Thought Police.",
    }],
  },
  {
    number: 10,
    riddles: [{
      id: 'literature-10',
      answer: "Don Quixote",
      acceptedAliases: ["quixote", "man of la mancha"],
      clues: [
        "Crazed by dusty books of chivalry, I donned a barber's bowl for helm, riding a bony nag across a sun-baked Spanish realm; where my squire saw turning windmills grinding grain upon the plain, I charged at four-armed giants in my lady's noble name.",
        "Miguel de Cervantes's wandering knight accompanied by his loyal squire Sancho Panza.",
        "I am the Spanish literary hero famous for tilting at windmills.",
      ],
      explanation: "Cervantes's 'Don Quixote' is widely considered the first modern European novel.",
    }],
  },
  {
    number: 11,
    riddles: [{
      id: 'literature-11',
      answer: "The Odyssey",
      acceptedAliases: ["odyssey", "odysseus", "ulysses"],
      clues: [
        "Ten years after Troy lay burning, I sailed a wine-dark angry sea, outwitting one-eyed giants and the Sirens' melody; disguised in beggar's rags at last upon my native shore, I strung the bow no suitor bent and claimed my throne once more.",
        "Homer's ancient Greek epic poem following King Odysseus's long journey home to Ithaca.",
        "I am Homer's epic sequel to the Iliad chronicling Odysseus's ten-year voyage home.",
      ],
      explanation: "Homer's 'The Odyssey' is one of the foundational adventure epics of world literature.",
    }],
  },
  {
    number: 12,
    riddles: [{
      id: 'literature-12',
      answer: "Alice in Wonderland",
      acceptedAliases: ["alice's adventures in wonderland", "wonderland", "alice"],
      clues: [
        "Chasing a waistcoat-wearing rabbit checking watches in a rush, I tumbled down a tunnel into gardens strange and lush; cakes made me tall, potions shrank me small, a grinning cat vanished in air, and a Queen shouted 'Off with their heads!' at a croquet affair.",
        "Lewis Carroll's 1865 fantasy featuring the Mad Hatter, Cheshire Cat, and Queen of Hearts.",
        "I am Lewis Carroll's classic story of a girl who falls down a rabbit hole into a nonsensical world.",
      ],
      explanation: "Lewis Carroll's whimsical masterpiece has delighted readers with logic puzzles and wordplay since 1865.",
    }],
  },
  {
    number: 13,
    riddles: [{
      id: 'literature-13',
      answer: "Moby-Dick",
      acceptedAliases: ["moby dick", "white whale", "captain ahab"],
      clues: [
        "'Call me Ishmael,' begins the tale upon a whaling ship of doom, steered by a peg-legged captain nursing vengeance in the gloom; across every foaming ocean he hunts one scarred leviathan, until ivory jaw and harpoon line drag ship and crew as one.",
        "Herman Melville's 1851 novel featuring Captain Ahab aboard the Pequod.",
        "I am Herman Melville's epic novel about Captain Ahab's obsessive hunt for a giant white whale.",
      ],
      explanation: "Melville's 'Moby-Dick' turns a 19th-century whaling voyage into an allegory of obsession and fate.",
    }],
  },
  {
    number: 14,
    riddles: [{
      id: 'literature-14',
      answer: "The Little Prince",
      acceptedAliases: ["little prince", "le petit prince"],
      clues: [
        "From a tiny asteroid no bigger than a house I fell to earth, tending one vain flower and three volcanoes from my birth; in the Sahara sand a pilot drew a sheep inside a box, while a desert fox taught me the secret: eyes are blind to what the heart unlocks.",
        "Antoine de Saint-Exupéry's beloved illustrated novella from Asteroid B-612.",
        "I am the globally beloved French novella about a young prince who visits Earth and befriends a fox.",
      ],
      explanation: "Translated into over 500 languages, 'The Little Prince' is one of the most-read books in the world.",
    }],
  },
  {
    number: 15,
    riddles: [{
      id: 'literature-15',
      answer: "Hamlet",
      acceptedAliases: ["prince hamlet"],
      clues: [
        "A father's ghost upon the battlements whispers of poison in his ear, leaving a troubled Danish prince paralyzed by grief and fear; holding a jester's hollow skull beside an open grave, I ask whether 'tis nobler to endure or end the wave.",
        "Shakespeare's Prince of Denmark, famous for 'To be, or not to be' and 'Alas, poor Yorick!'",
        "I am William Shakespeare's tragedy about the indecisive Prince of Denmark.",
      ],
      explanation: "Shakespeare's 'Hamlet' is the most-performed and quoted tragedy in English literature.",
    }],
  },
];

export const literatureTerrains: readonly Terrain[] = [
  { levels: levels.slice(0, 5) },
  { levels: levels.slice(5, 10) },
  { levels: levels.slice(10) },
];
