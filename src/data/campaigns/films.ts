import type { Campaign, CampaignRiddle } from './index';

const filmStories: { slug: string; title: string; description: string; riddles: CampaignRiddle[] }[] = [
  {
    slug: "harry-potter",
    title: "Harry Potter",
    description: "Follow enchanted objects through the halls of Hogwarts.",
    riddles: [
      {
        id: "harry-potter-1",
        answer: "The Marauder's Map",
        acceptedAliases: [
          "marauders map",
          "marauder's map",
          "map"
        ],
        clues: [
          "Blank parchment to any suspicious eye, yet swear you are up to no good and watch ink multiply; every secret passage and wandering shoe appears in tiny footsteps across my view.",
          "Created by Moony, Wormtail, Padfoot, and Prongs, I wipe myself clean with a tap and 'Mischief Managed.'",
          "I am the magical folding map of Hogwarts that reveals everyone's live whereabouts inside the castle."
        ],
        explanation: "Swearing 'I solemnly swear that I am up to no good' reveals every corridor and moving footprint in Hogwarts."
      },
      {
        id: "harry-potter-2",
        answer: "Time-Turner",
        acceptedAliases: [
          "time turner",
          "hourglass"
        ],
        clues: [
          "A golden hourglass hung on a delicate chain, one spin of my glass winds the sun back again; guard me from sight lest two versions of you collide in the corridor you just walked through.",
          "Each full rotation sends the wearer back sixty minutes into the past.",
          "I am the Ministry necklace Hermione used to attend overlapping classes and rescue Sirius Black."
        ],
        explanation: "One turn equals one hour back—provided the wearer obeys the golden rule of never being seen."
      },
      {
        id: "harry-potter-3",
        answer: "Golden Snitch",
        acceptedAliases: [
          "snitch",
          "the golden snitch"
        ],
        clues: [
          "No larger than a walnut, forged of gleaming gold, with silver wings that dart too fast for eyes to hold; I remember the first fingers that ever brushed my shell, and catching me brings roaring crowds and ends the match as well.",
          "Worth one hundred and fifty points, I am the sole quarry of every Seeker.",
          "I am the tiny winged golden ball in Quidditch whose capture ends the game."
        ],
        explanation: "Enchanted with flesh-memory to identify the first hand that touches it, the Snitch ends any Quidditch match."
      },
      {
        id: "harry-potter-4",
        answer: "Sorting Hat",
        acceptedAliases: [
          "the sorting hat",
          "hat"
        ],
        clues: [
          "Patched, frayed, and dirty, I sit upon a stool, singing once a year before I judge the school; slip me past your ears and I will whisper in your mind, naming the four banners where your kind belongs aligned.",
          "Once owned by Godric Gryffindor, I weigh courage, wit, loyalty, and ambition—and even heed your choice.",
          "I am the talking, battered wizard hat that places new Hogwarts students into their houses."
        ],
        explanation: "Perched atop every first-year's head, the Sorting Hat reads the mind and assigns Gryffindor, Slytherin, Ravenclaw, or Hufflepuff."
      },
      {
        id: "harry-potter-5",
        answer: "Dementor",
        acceptedAliases: [
          "dementors",
          "a dementor"
        ],
        clues: [
          "Cloaked in rotting shadows, gliding without feet, I drink every warm memory until the chill's complete; frost crawls across the windowpane wherever I draw near, and only silver light of joy can drive away my fear.",
          "Former guards of Azkaban, we feed on happiness and administer a soul-stealing Kiss.",
          "I am the hooded, soul-draining creature repelled only by the Patronus Charm."
        ],
        explanation: "Dementors drain peace and happy memories from the air around them until banished by 'Expecto Patronum.'"
      }
    ]
  },
  {
    slug: "lord-of-the-rings",
    title: "Lord of the Rings",
    description: "Travel through Middle-earth with relics, riddles, and unlikely companions.",
    riddles: [
      {
        id: "lord-of-the-rings-1",
        answer: "The One Ring",
        acceptedAliases: [
          "one ring",
          "ring",
          "ruling ring",
          "precious"
        ],
        clues: [
          "Plain band of yellow gold without a single gem, yet fiery letters wake in flame around my rim; slip me on and vanish from mortal eyes in flight, while drawing dark riders straight toward your light.",
          "Forged in the fires of Mount Doom to rule all others, I answer only to my Dark Lord master.",
          "I am Sauron's master ring, carried by Frodo to be unmade in Orodruin."
        ],
        explanation: "One Ring to rule them all—indestructible by any craft save the volcanic fires where it was forged."
      },
      {
        id: "lord-of-the-rings-2",
        answer: "Sting",
        acceptedAliases: [
          "bilbo's sword",
          "frodos sword",
          "elvish blade"
        ],
        clues: [
          "More letter-opener than broadsword in a warrior's hand, yet forged by ancient Elves in a fallen hidden land; no rust can dull my edges and no spider-web can bind, and when dark goblins creep nearby, blue fire lights my spine.",
          "Found in a troll-hoard and named after battling giant spiders in Mirkwood.",
          "I am Bilbo and Frodo's short Elvish blade that glows blue whenever Orcs are close."
        ],
        explanation: "Forged in Gondolin, Sting serves as an early-warning beacon by glowing cold blue near Orcs and Goblins."
      },
      {
        id: "lord-of-the-rings-3",
        answer: "Mithril",
        acceptedAliases: [
          "mithril shirt",
          "mithril coat",
          "true-silver"
        ],
        clues: [
          "Lighter than a feather yet harder than dragon-scale, gleaming like pure moonlight that never grows pale; worth more than the entire Shire with everything inside, I turned a cave-troll's spear-thrust from a young hobbit's side.",
          "Mined deep beneath Khazad-dûm by Dwarves who delved too greedily and too deep.",
          "I am the priceless silver metal from Moria woven into Frodo's protective mail shirt."
        ],
        explanation: "True-silver mined only in Moria, Frodo's dwarven mithril coat saved his life from a lethal spear blow."
      },
      {
        id: "lord-of-the-rings-4",
        answer: "Palantir",
        acceptedAliases: [
          "palantír",
          "seeing-stone",
          "seeing stone"
        ],
        clues: [
          "A smooth dark globe of crystal forged across the western sea, look too long into my depths and dark eyes look at thee; I show far lands and distant towers across the sundered realm, yet bend the mind of any king who dares to take my helm.",
          "Seven seeing-stones were brought to Middle-earth; Saruman and Denethor both fell to their gaze.",
          "I am the dark crystal seeing-stone used to communicate across vast distances—and peer into Mordor."
        ],
        explanation: "Created by Fëanor, the Palantíri allowed long-distance sight but became perilous once Sauron seized the Ithil-stone."
      },
      {
        id: "lord-of-the-rings-5",
        answer: "Gollum",
        acceptedAliases: [
          "smeagol",
          "sméagol"
        ],
        clues: [
          "Pale as bone in cavern dark with eyes like lantern-light, I fish cold pools with naked hands and hate the sun's bright bite; split in two between a wretched guide and scheming thief, I bite the prize I love the most and fall into the deep.",
          "Once a river-folk hobbit named Sméagol, five centuries beneath the Misty Mountains twisted me.",
          "I am the ring-obsessed creature who traded riddles with Bilbo and guided Frodo to Mordor."
        ],
        explanation: "Corrupted for nearly 500 years by the One Ring, Gollum inadvertently fulfills the quest at Mount Doom."
      }
    ]
  },
  {
    slug: "marvel-and-dc",
    title: "Marvel & DC",
    description: "Trace the artifacts that shape the heroes of Marvel and DC.",
    riddles: [
      {
        id: "marvel-and-dc-1",
        answer: "Mjolnir",
        acceptedAliases: [
          "mjölnir",
          "thor's hammer",
          "thors hammer",
          "hammer"
        ],
        clues: [
          "Forged inside a dying star with leather-wrapped short hilt, no giant's strength can lift me if a heart is stained with guilt; spin me fast to ride the storm and call down lightning's roar, and back into one worthy palm I fly forevermore.",
          "Inscribed with Odin's enchantment: 'Whosoever holds this hammer, if he be worthy, shall possess the power...'",
          "I am Thor's enchanted Uru hammer that only the worthy can lift."
        ],
        explanation: "Weight isn't what anchors Mjolnir—Odin's worthiness enchantment decides who may raise it."
      },
      {
        id: "marvel-and-dc-2",
        answer: "Vibranium Shield",
        acceptedAliases: [
          "captain america's shield",
          "shield",
          "captains shield"
        ],
        clues: [
          "Painted red and white and blue around a single star, I bounce off walls and steel alike yet return from afar; forged from rare Wakandan ore, I drink the kinetic blow, standing unbroken where the strongest hammers go.",
          "Crafted by Howard Stark, I absorb vibration and momentum without denting.",
          "I am Captain America's indestructible circular disc shield."
        ],
        explanation: "Because Vibranium absorbs all kinetic energy, the shield deflects immense impacts and ricochets cleanly back."
      },
      {
        id: "marvel-and-dc-3",
        answer: "Bat-Signal",
        acceptedAliases: [
          "bat signal",
          "batsignal",
          "spotlight"
        ],
        clues: [
          "I fire no bullet into night and wear no armored cape, yet cast across low thunderclouds a single winged shape; mounted on a rooftop roof where honest lawmen stand, I summon Gotham's silent ghost without a spoken command.",
          "Commissioner Gordon flips my switch on the GCPD rooftop whenever Gotham is in peril.",
          "I am the giant searchlight projecting a bat emblem onto the night sky to call Batman."
        ],
        explanation: "Both a distress beacon for allies and a psychological warning to criminals across Gotham's skyline."
      },
      {
        id: "marvel-and-dc-4",
        answer: "Kryptonite",
        acceptedAliases: [
          "green kryptonite"
        ],
        clues: [
          "A glowing shard of shattered home fallen through starry space, I turn a god of steel and flight pale-weak within my grace; kept inside a lead-lined box by rivals rich and sly, my emerald radiation makes the Man of Tomorrow die.",
          "Radioactive remnants of Superman's exploded homeworld, famously wielded by Lex Luthor.",
          "I am the glowing green mineral that strips Superman of his powers and weakens him."
        ],
        explanation: "Only lead blocks Kryptonite's radiation, making this glowing shard Superman's greatest physical vulnerability."
      },
      {
        id: "marvel-and-dc-5",
        answer: "Infinity Gauntlet",
        acceptedAliases: [
          "gauntlet",
          "the infinity gauntlet"
        ],
        clues: [
          "A golden glove of dwarven make with six bright sockets set—Space, Mind, Reality, Power, Time, and Soul inside me met; close my fingers into fist and rewrite all that lives, yet every snap exacts a toll no mortal body gives.",
          "Forged on Nidavellir by Eitri to channel all six cosmic singularities at once.",
          "I am the golden glove Thanos used to wipe out half of all life with a snap."
        ],
        explanation: "Channeling all six Infinity Stones grants omnipotence over the universe at a devastating physical cost."
      }
    ]
  },
  {
    slug: "star-wars",
    title: "Star Wars",
    description: "Explore the Jedi, the Empire, and the relics of a distant galaxy.",
    riddles: [
      {
        id: "star-wars-1",
        answer: "Lightsaber",
        acceptedAliases: [
          "a lightsaber",
          "light saber",
          "laser sword"
        ],
        clues: [
          "An elegant weapon from a more civilized age, asleep inside a metal hilt until you spark my rage; hummed alive through crystal heart in emerald, blue, or red, I slice through blast-doors cleanly and deflect the bolts of lead.",
          "Powered by a Kyber crystal that attunes to its Jedi or Sith builder.",
          "I am the iconic plasma-blade sword wielded by Jedi and Sith."
        ],
        explanation: "Built around a focused Kyber crystal, each blade hums with a signature pitch and color."
      },
      {
        id: "star-wars-2",
        answer: "Beskar",
        acceptedAliases: [
          "beskar steel",
          "beskar armor",
          "mandalorian iron"
        ],
        clues: [
          "Hammered in an ancient forge where helmets never part, I turn aside a blaster bolt and lightsabers' burning heart; melted down from plundered bars to plate a warrior's frame, I bear a mudhorn signet and a bounty hunter's name.",
          "Rare iron native only to Mandalore and its moon Concordia, sacred to Mandalorian creed.",
          "I am the nearly indestructible Mandalorian steel forged into Din Djarin's armor."
        ],
        explanation: "Pure Beskar is one of the few materials in the galaxy capable of blocking a direct lightsaber strike."
      },
      {
        id: "star-wars-3",
        answer: "Carbonite",
        acceptedAliases: [
          "carbon freezing",
          "carbon-freezing"
        ],
        clues: [
          "Once meant to pack Tibanna gas for haulers through the stars, Cloud City turned my freezing pit to trap a rogue in bars; sealed in silver stillness with his hands raised in mid-cry, he slept between the living and the dead beneath dark sky.",
          "Darth Vader tested my freezing chamber on Han Solo before transporting him to Jabba the Hutt.",
          "I am the metallic alloy slab used to freeze Han Solo in suspended animation."
        ],
        explanation: "Frozen in carbonite on Bespin, Han Solo survived hibernation sickness after being rescued on Tatooine."
      },
      {
        id: "star-wars-4",
        answer: "The Force",
        acceptedAliases: [
          "force"
        ],
        clues: [
          "I surround you, penetrate you, bind the galaxy as one; unseen by targeting computers when a trench run has begun; calm minds hear my quiet will through light and shadowed side, lifting stones and guiding hands where destiny must ride.",
          "Obi-Wan described me as an energy field created by all living things.",
          "I am the mystical cosmic energy field tapped by Jedi and Sith."
        ],
        explanation: "Flowing through all living beings, the Force grants telekinesis, foresight, and heightened reflexes."
      },
      {
        id: "star-wars-5",
        answer: "Death Star",
        acceptedAliases: [
          "the death star"
        ],
        clues: [
          "Mistaken for a barren moon against the starry deep, a concave dish upon my brow puts whole green worlds to sleep; yet one small thermal exhaust port, two meters wide and bare, lets a single proton torpedo end my reign of fear.",
          "Commanded by Grand Moff Tarkin, this moon-sized battle station destroyed Alderaan.",
          "I am the Empire's planet-destroying battle station blown up by Luke Skywalker."
        ],
        explanation: "Despite housing a planet-killing superlaser, a hidden design flaw let a single shot trigger a chain reaction to its core."
      }
    ]
  },
  {
    slug: "james-bond",
    title: "James Bond",
    description: "Follow the gadgets and signatures of cinema’s most famous spy.",
    riddles: [
      {
        id: "james-bond-1",
        answer: "Aston Martin DB5",
        acceptedAliases: [
          "aston martin",
          "db5",
          "bond car"
        ],
        clues: [
          "Silver birch in polished coat with rotating number plates, machine guns tucked behind my lamps and oil slicks for my mates; Q-Branch wired my dashboard switches, bulletproof my glass, and gave one British secret agent unmatched style and class.",
          "First driven by Sean Connery in 'Goldfinger', I am the most famous spy car in cinema.",
          "I am James Bond's classic silver British sports car outfitted with Q-Branch gadgets."
        ],
        explanation: "Equipped with tire slashers, smoke screens, and revolving plates, the DB5 became Bond's signature ride."
      },
      {
        id: "james-bond-2",
        answer: "The Golden Gun",
        acceptedAliases: [
          "golden gun",
          "scaramanga's gun"
        ],
        clues: [
          "A fountain pen, a lighter, a cufflink, and a case—four harmless luxury trinkets snapped together in one place; loaded with a single gleaming twenty-four-karat round, one shot is all my maker needs to put his target down.",
          "Owned by the three-nippled assassin Francisco Scaramanga, who charges one million dollars per hit.",
          "I am the disassembled gold pistol carried by Scaramanga against 007."
        ],
        explanation: "Disguised as everyday gentleman's accessories, Scaramanga's Golden Gun fires a single custom 24-karat bullet."
      },
      {
        id: "james-bond-3",
        answer: "Martini",
        acceptedAliases: [
          "vodka martini",
          "shaken not stirred",
          "vesper martini"
        ],
        clues: [
          "Served inside a chilled glass stem with lemon twist or brine, never bruised by wooden spoon—just shaken cold and fine; ordered at baccarat tables from Monte Carlo to Macau, three words tell the bartender who sits before him now.",
          "Always requested 'shaken, not stirred'—or named 'Vesper' in Casino Royale.",
          "I am James Bond's signature cocktail."
        ],
        explanation: "'Shaken, not stirred' is 007's most recognizable ordering line across six decades of missions."
      },
      {
        id: "james-bond-4",
        answer: "Ejector Seat",
        acceptedAliases: [
          "passenger ejector seat",
          "ejector"
        ],
        clues: [
          "Hidden underneath a flip-top cap atop the gearstick knob, one press of red unlocks the roof and finishes the job; unwelcome passengers take flight straight through the open sky, leaving only empty leather where a henchman sat nearby.",
          "'You're joking!' — 'I never joke about my work, 007,' Q warned before explaining this button.",
          "I am the hidden roof-launching seat in Bond's car that rockets passengers out."
        ],
        explanation: "Triggered via a red button concealed under the gearshift top, the ejector seat launches unwanted guests skyward."
      },
      {
        id: "james-bond-5",
        answer: "Double-O License",
        acceptedAliases: [
          "007",
          "license to kill",
          "licence to kill",
          "double o"
        ],
        clues: [
          "Two digits set before a third inside MI6's vault, granting discretionary power without judicial halt; earned by two cold executions before the prefix's bestowed, I set a secret agent free above the common code.",
          "Granted by M to top-tier field agents, famously paired with the number 7.",
          "I am the MI6 '00' status granting James Bond a license to kill on mission."
        ],
        explanation: "The '00' prefix designates an elite MI6 operative authorized to use lethal force at their own discretion."
      }
    ]
  },
  {
    slug: "chris-nolan",
    title: "Chris Nolan",
    description: "Untangle the objects and ideas behind Nolan’s films.",
    riddles: [
      {
        id: "chris-nolan-1",
        answer: "Spinning Totem",
        acceptedAliases: [
          "totem",
          "spinning top",
          "top"
        ],
        clues: [
          "Small enough to hide inside a palm or tailored vest, only I know my exact weight and balance at rest; spin me on a tabletop and watch my motion closely—if I never wobble down, the room around is ghostly.",
          "Once belonged to Mal before Dom Cobb kept it spinning at the ambiguous final cut of Inception.",
          "I am the small pewter spinning top Cobb uses to test whether he is awake or dreaming."
        ],
        explanation: "In reality, friction eventually topples the top; inside a dream, it spins endlessly without losing balance."
      },
      {
        id: "chris-nolan-2",
        answer: "Tesseract",
        acceptedAliases: [
          "the tesseract",
          "five-dimensional tesseract"
        ],
        clues: [
          "Built by future beings inside a black hole's heart, turning linear ticking hours into rooms you walk apart; behind a young girl's bedroom wall of books and floating dust, I push the ticking watch-hand with a message forged of trust.",
          "A four-dimensional cube where Cooper encodes quantum data onto Murph's wristwatch using gravity.",
          "I am the extradimensional library construct inside Gargantua in Interstellar."
        ],
        explanation: "Inside the Tesseract, time becomes a physical dimension Cooper traverses to transmit quantum data via gravity."
      },
      {
        id: "chris-nolan-3",
        answer: "Gargantua",
        acceptedAliases: [
          "black hole",
          "the black hole"
        ],
        clues: [
          "A spinning disk of blinding fire around a pitch-black sphere, where gravity bends light itself and steals seven years per hour; orbit too close to Miller's waves and watch your children age while minutes pass upon the shore in cosmic heritage.",
          "The supermassive rotating black hole orbited by Miller's and Mann's planets in Interstellar.",
          "I am the giant black hole whose extreme gravity causes massive time dilation in Interstellar."
        ],
        explanation: "Orbiting near Gargantua's event horizon slows time so severely that one hour on Miller's planet equals seven years on Earth."
      },
      {
        id: "chris-nolan-4",
        answer: "Polaroid",
        acceptedAliases: [
          "polaroid photo",
          "polaroids",
          "instant photo"
        ],
        clues: [
          "Shaken white until the faces slowly bleed into view, scribbled underneath in ink so I remember who is who; when every fifteen minutes wipes my mind completely clean, I am the only memory left of where my steps have been.",
          "Leonard Shelby keeps pockets full of these annotated snapshots—and warns 'Don't believe his lies.'",
          "I am the instant photograph Leonard uses in Memento to track people and clues."
        ],
        explanation: "Unable to form new short-term memories, Leonard relies on annotated Polaroids and tattoos to reconstruct his investigation."
      },
      {
        id: "chris-nolan-5",
        answer: "Inverted Bullet",
        acceptedAliases: [
          "inverted bullets",
          "inversion",
          "entropy bullet"
        ],
        clues: [
          "Don't try to catch me with your hand—just drop me from your palm, and watch me leap back upward into metal calm; my entropy runs backward through a shattered pane of glass, un-firing from the concrete wall before the shooters pass.",
          "Studied by the Protagonist in Tenet's lab—'You're not shooting the bullet, you're catching it.'",
          "I am a bullet whose entropy has been reversed so it travels backward through time."
        ],
        explanation: "In Tenet, inverted objects move backward in time, leaping from bullet holes back into the chamber of a gun."
      }
    ]
  }
];

export const filmCampaigns: readonly Campaign[] = filmStories.map(({ slug, title, description, riddles }) => ({
  slug, title, description,
  theme: 'cinema',
  badgeTitle: `${title} Badge`,
  parentSlug: 'films',
  terrains: [{ levels: riddles.map((riddle, index) => ({ number: index + 1, riddles: [riddle] })) }],
}));
