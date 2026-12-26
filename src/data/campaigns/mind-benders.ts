import type { Terrain } from './index';

export const mindBenderTerrains: readonly Terrain[] = [
  {
    title: "Tricks of the Eye",
    levels: [
      {
        number: 1,
        riddles: [{
          id: 'mind-benders-1',
          answer: "Reflection",
          acceptedAliases: ["a reflection","mirror image","image"],
          clues: [
            "I copy your smile without muscles or skin, and live inside water, polished silver, or tin; turn off the lantern and instant I die, yet step to the glass and I stare in your eye.",
            "Narcissus fell for me in a still forest pool; I reverse left and right without breaking a rule.",
            "I am the likeness of yourself you see bouncing back from a mirror or calm lake.",
          ],
          explanation: "A reflection exists only as bounced light—present whenever observed, gone the instant darkness falls.",
        }],
      },
      {
        number: 2,
        riddles: [{
          id: 'mind-benders-2',
          answer: "Horizon",
          acceptedAliases: ["the horizon","skyline"],
          clues: [
            "Sail for a lifetime toward where I appear, yet I stay the exact same distance from here; the place where the ocean seems stitched to the sky, a line you can see but can never walk by.",
            "Climb a tall mast and I retreat further out; stand on the shore and I circle about.",
            "I am the apparent line where the earth or sea meets the sky in the distance.",
          ],
          explanation: "Because Earth curves away from every observer, the horizon recedes with every step you take toward it.",
        }],
      },
      {
        number: 3,
        riddles: [{
          id: 'mind-benders-3',
          answer: "Mirage",
          acceptedAliases: ["a mirage","fata morgana"],
          clues: [
            "Born where hot desert sands shimmer and bake, I promise cool water that no thirst can slake; walk toward my shoreline and watch me dissolve—an optical riddle that sunbeams evolve.",
            "I happen when bent light rays mirror the sky onto scorching asphalt or dunes.",
            "I am the illusory pool of water seen shimmering over hot sand or highways.",
          ],
          explanation: "A mirage is not a hallucination—it is real blue sky light refracted upward by layers of superheated air near the ground.",
        }],
      },
      {
        number: 4,
        riddles: [{
          id: 'mind-benders-4',
          answer: "Shadow",
          acceptedAliases: ["a shadow","shadows"],
          clues: [
            "Only one color, yet shifting in size, I cling to your heels beneath sunny skies; I cannot be lifted, folded, or weighed, and vanish completely the moment there's shade.",
            "I grow into a giant at sunset and shrink beneath your boots at high noon.",
            "I am the dark silhouette cast on the ground when your body blocks a light source.",
          ],
          explanation: "A shadow is simply the absence of direct light behind an opaque object, changing length with the angle of the sun.",
        }],
      },
      {
        number: 5,
        riddles: [{
          id: 'mind-benders-5',
          answer: "Darkness",
          acceptedAliases: ["the dark","dark"],
          clues: [
            "The more of me there is, the less you can see; no blade can divide me, no cage holds me free; I weigh nothing at all yet fill every room, and flee at the spark of a match in the gloom.",
            "Put me inside a sealed barrel and it actually grows lighter, not heavier.",
            "I am the total absence of visible light.",
          ],
          explanation: "Darkness has no physical substance of its own—it is simply what remains wherever photons are absent.",
        }],
      },
    ],
  },
  {
    title: "Traps of Time",
    levels: [
      {
        number: 6,
        riddles: [{
          id: 'mind-benders-6',
          answer: "Tomorrow",
          acceptedAliases: ["the future"],
          clues: [
            "Always approaching yet never quite here, promised each evening and always one near; the moment I finally step through your door, I instantly change both my name and my lore.",
            "Everyone plans for me, yet nobody has ever lived a single second inside me.",
            "I am the day after today—which becomes 'today' the moment midnight passes.",
          ],
          explanation: "Tomorrow is the classic temporal paradox: perpetually 24 hours away until it arrives as today.",
        }],
      },
      {
        number: 7,
        riddles: [{
          id: 'mind-benders-7',
          answer: "Yesterday",
          acceptedAliases: ["the past"],
          clues: [
            "I stood where you stand just a heartbeat ago, now locked behind doors where no footsteps can go; you can read all my pages and weep at my cost, yet never alter one word that I've lost.",
            "Always behind you and growing each night, I exist only in records, ruins, and sight.",
            "I am the day immediately before today.",
          ],
          explanation: "Yesterday is fixed forever—accessible through memory and history, yet unreachable by any clock.",
        }],
      },
      {
        number: 8,
        riddles: [{
          id: 'mind-benders-8',
          answer: "Memory",
          acceptedAliases: ["a memory","memories"],
          clues: [
            "I carry dead summers and voices long stilled inside a small fortress no mason can build; I fade if neglected, grow bright when retold, and keep childhood warm when your temples turn gold.",
            "A scent of wet earth or an old melody can unlock me without warning.",
            "I am the mind's stored recollection of past experiences, faces, and moments.",
          ],
          explanation: "Memory lets humans revisit vanished moments internally long after the physical scene has disappeared.",
        }],
      },
      {
        number: 9,
        riddles: [{
          id: 'mind-benders-9',
          answer: "Age",
          acceptedAliases: ["your age","growing old"],
          clues: [
            "I climb every year and I never come down, whether you rule from a cottage or crown; you cannot sell me or leave me behind, yet everyone carries my count in their mind.",
            "Candles on cakes mark my steady ascent—one number that rises wherever you've went.",
            "I am the number of years a person has been alive, which goes up but never goes down.",
          ],
          explanation: "Unlike weight, height, or fortune, your age moves strictly in one direction for your entire life.",
        }],
      },
      {
        number: 10,
        riddles: [{
          id: 'mind-benders-10',
          answer: "Eternity",
          acceptedAliases: ["forever","infinity"],
          clues: [
            "I have no beginning and never an end; an ocean of moments no hourglass can spend; a thousand lifetimes inside me are brief as the fall of a single autumn leaf.",
            "Poets and mathematicians both trace me as a loop with no start or finish.",
            "I am endless, infinite time without beginning or end.",
          ],
          explanation: "Eternity represents boundless time beyond all clocks, calendars, and mortal lifespans.",
        }],
      },
    ],
  },
  {
    title: "The Unspoken",
    levels: [
      {
        number: 11,
        riddles: [{
          id: 'mind-benders-11',
          answer: "Silence",
          acceptedAliases: ["quiet","stillness"],
          clues: [
            "I am so fragile that whispering my name shatters me instantly into thin air; I fill empty cathedrals and snowy midnight woods, yet vanish the second a footstep intrudes.",
            "Golden in proverbs and heavy in tense rooms, I speak louder than shouting when trust leaves the room.",
            "I am the complete absence of sound—broken the moment you speak.",
          ],
          explanation: "Silence is the classic riddle paradox: merely naming it out loud destroys it.",
        }],
      },
      {
        number: 12,
        riddles: [{
          id: 'mind-benders-12',
          answer: "Secret",
          acceptedAliases: ["a secret","secrets"],
          clues: [
            "If you keep me, I stay safe and whole; if you share me with one, I slip out of control; too heavy for one chest to carry alone, yet dead the exact second everyone's known.",
            "Benjamin Franklin warned that three may keep me only if two of them are dead.",
            "I am confidential information meant to be kept hidden from others.",
          ],
          explanation: "A secret survives only while concealed—sharing it multiplies its keepers until it ceases to be a secret.",
        }],
      },
      {
        number: 13,
        riddles: [{
          id: 'mind-benders-13',
          answer: "Promise",
          acceptedAliases: ["a promise","vow","oath"],
          clues: [
            "I have no glass body and no wooden frame, yet I can be kept or be broken all the same; forged out of breath and a handshake of trust, I weigh more than iron yet turn quickly to dust.",
            "Easier made in excitement than kept in hard weather—words binding tomorrow to today.",
            "I am a solemn pledge or commitment that someone can keep or break without touching.",
          ],
          explanation: "A promise is pure spoken trust—intangible yet capable of being 'broken' through inaction.",
        }],
      },
      {
        number: 14,
        riddles: [{
          id: 'mind-benders-14',
          answer: "Lie",
          acceptedAliases: ["a lie","falsehood","untruth"],
          clues: [
            "I travel halfway round the world while truth still laces boots; I wear a mask of honest words to hide my crooked roots; feed me one excuse to live and ten more must be spun.",
            "Short-legged in old proverbs, I unravel the moment two witnesses compare notes.",
            "I am an intentionally false statement told to deceive someone.",
          ],
          explanation: "A lie requires constant invention to sustain, whereas the truth stands without reinforcement.",
        }],
      },
      {
        number: 15,
        riddles: [{
          id: 'mind-benders-15',
          answer: "Nothing",
          acceptedAliases: ["zero","void","emptiness"],
          clues: [
            "Greater than gods and more wicked than fiends, the poor have me plenty, the rich lack my means; eat me and starve before winter is through—the answer that sits where there's zero in view.",
            "I weigh less than a feather, cost zero coins, and fit inside an empty pocket.",
            "I am the absence of anything—what the poor have, the rich need, and if you eat me, you die.",
          ],
          explanation: "One of the oldest classic riddles: 'nothing' satisfies every contradiction because it represents total absence.",
        }],
      },
    ],
  },
];
