import type { Terrain } from './index';

export const heistTerrains: readonly Terrain[] = [
  {
    title: "The Crime Scene",
    levels: [
      {
        number: 1,
        riddles: [{
          id: 'midnight-heist-1',
          answer: "Broken Watch",
          acceptedAliases: ["watch","pocket watch","wristwatch","stopped watch","clock"],
          clues: [
            "Struck down in the scuffle beside shattered glass, my golden hands froze as the thief hurried past; I no longer march through the hours of night, yet I betray the exact minute of flight.",
            "Worn on a wrist or chained to a vest, a single hard blow put my ticking to rest.",
            "I am the shattered timepiece left at the scene that stopped at the exact time of the crime.",
          ],
          explanation: "Evidence #1: Stopped at 12:14 AM during the struggle, pinpointing the exact moment the vault was breached.",
        }],
      },
      {
        number: 2,
        riddles: [{
          id: 'midnight-heist-2',
          answer: "Footprint",
          acceptedAliases: ["a footprint","footprints","bootprint","shoeprint","footstep"],
          clues: [
            "The thief took the diamond and vanished in rain, yet left his own measure pressed deep in the lane; the further he fled through the mud of the yard, the longer the trail that he left for the guard.",
            "Tread-patterned, heel-heavy, pointing toward the gate—a silent witness to his stride and his weight.",
            "I am the muddy shoe impression left behind on the ground as the culprit fled.",
          ],
          explanation: "Evidence #2: A size-10 boot impression in the garden mud outside the gallery window leads toward the alley.",
        }],
      },
      {
        number: 3,
        riddles: [{
          id: 'midnight-heist-3',
          answer: "Fingerprint",
          acceptedAliases: ["a fingerprint","fingerprints","thumbprint","print"],
          clues: [
            "Whorls, loops, and arches spun finer than thread, invisible grease where bare fingers have bled; dust me with silver and lift me with tape—no two living souls share the curves of my shape.",
            "Even identical twins carry different swirls on the tips of their hands.",
            "I am the unique ridge pattern left by a bare fingertip on the glass case.",
          ],
          explanation: "Evidence #3: A smudged thumbprint on the inner glass proves the thief briefly removed a glove.",
        }],
      },
      {
        number: 4,
        riddles: [{
          id: 'midnight-heist-4',
          answer: "Alibi",
          acceptedAliases: ["an alibi"],
          clues: [
            "From Latin for 'elsewhere,' I shield a suspect's name—a ticket stub, a bartender, a midnight poker game; prove I am solid and handcuffs fall away, prove I am crooked and truth wins the day.",
            "Every suspect builds me to show they were miles from the scene when the clock struck twelve.",
            "I am the proof or claim that a suspect was somewhere else when the crime took place.",
          ],
          explanation: "Evidence #4: Three suspects claim to have been across town at 12:14 AM—one of their stories has a hole.",
        }],
      },
      {
        number: 5,
        riddles: [{
          id: 'midnight-heist-5',
          answer: "Skeleton Key",
          acceptedAliases: ["master key","key","a skeleton key"],
          clues: [
            "Stripped to my spine with a single ward tooth, I need not match tumblers to open the truth; no crowbar was swung and no iron was bent—I turned every bolt where the night-prowler went.",
            "Named for the bare-bones shape of my bit, I unlock old doors that were never meant to admit.",
            "I am a master key filed down to open multiple locks without forcing them.",
          ],
          explanation: "Evidence #5: Zero forced locks means the thief carried an insider's master key to the East Wing.",
        }],
      },
    ],
  },
  {
    title: "The Trail of Clues",
    levels: [
      {
        number: 6,
        riddles: [{
          id: 'midnight-heist-6',
          answer: "Cipher",
          acceptedAliases: ["a cipher","code","secret code","cryptogram"],
          clues: [
            "I wear plain letters in masquerade dress, turning a confession to readable mess; shift every symbol by three or by nine, and secrets step out from a scrambled line.",
            "Caesar and Enigma both relied on my art to hide orders in plain sight.",
            "I am a secret algorithm or coded message that scrambles text until you have the key.",
          ],
          explanation: "Evidence #6: Found in the thief's coat pocket, a shifted-alphabet note names a midnight drop point.",
        }],
      },
      {
        number: 7,
        riddles: [{
          id: 'midnight-heist-7',
          answer: "Hollow Book",
          acceptedAliases: ["a hollow book","book safe","carved book"],
          clues: [
            "Leather-bound wisdom sits quiet on the shelf, yet all of my chapters were carved from myself; page after page turned to rectangular cave, hiding the loot that the mastermind craved.",
            "From the outside I look like Dickens or Law, inside I'm a box with a velvet-lined floor.",
            "I am a hardcover book with its pages cut out inside to form a secret hiding compartment.",
          ],
          explanation: "Evidence #7: Behind a false edition of 'Great Expectations' sits the velvet pouch from the museum vault.",
        }],
      },
      {
        number: 8,
        riddles: [{
          id: 'midnight-heist-8',
          answer: "Invisible Ink",
          acceptedAliases: ["secret ink","lemon juice"],
          clues: [
            "Written in citrus or milk on blank white, my message sleeps hidden in broad daylight; hold me above a warm candle's breath, and brown letters rise from apparent death.",
            "Spies from the Revolution to Cold War drops used heat or UV light to wake my words.",
            "I am the clear liquid used to write secret notes that stay unseen until warmed or illuminated.",
          ],
          explanation: "Evidence #8: Warming the blank margin of the ledger reveals a bank account number in faint brown script.",
        }],
      },
      {
        number: 9,
        riddles: [{
          id: 'midnight-heist-9',
          answer: "Poison",
          acceptedAliases: ["a poison","venom","toxin"],
          clues: [
            "One drop in the crystal decanter of wine, tasteless as water and subtle as time; no dagger is drawn and no pistol is fired, yet the guard at the doorway grows suddenly tired.",
            "Hemlock, arsenic, or nightshade—a silent weapon measured in milligrams.",
            "I am a toxic substance slipped into food or drink to incapacitate or kill.",
          ],
          explanation: "Evidence #9: A trace of sleeping tincture in the night watchman's teacup explains why the alarm never rang.",
        }],
      },
      {
        number: 10,
        riddles: [{
          id: 'midnight-heist-10',
          answer: "Red Herring",
          acceptedAliases: ["a red herring","false lead","decoy"],
          clues: [
            "Once dragged across trails to throw hounds off the scent, I am planted on purpose where eyes will be sent; chase after me and the real trail grows cold while the culprit escapes with the museum's gold.",
            "Named after smoked, pungent fish used to train hunting dogs, I am mystery fiction's favorite trap.",
            "I am a misleading clue deliberately planted to distract detectives from the true culprit.",
          ],
          explanation: "Evidence #10: The monogrammed handkerchief by the gate belonged to an innocent rival—planted to stall the chase.",
        }],
      },
    ],
  },
  {
    title: "The Mastermind",
    levels: [
      {
        number: 11,
        riddles: [{
          id: 'midnight-heist-11',
          answer: "Disguise",
          acceptedAliases: ["a disguise","costume","mask"],
          clues: [
            "Grey beard of spirit-gum, spectacles, cane—I walk past the constables down the main lane; borrow a uniform, alter a stride, and the face on the poster walks freely outside.",
            "Actors and fugitives wear me to become someone nobody looks at twice.",
            "I am a false appearance worn to conceal a person's true identity.",
          ],
          explanation: "Evidence #11: Security footage shows the 'janitor' leaving at 12:20 AM was three inches taller than the real custodian.",
        }],
      },
      {
        number: 12,
        riddles: [{
          id: 'midnight-heist-12',
          answer: "Blackmail",
          acceptedAliases: ["extortion"],
          clues: [
            "I hold no pistol to anyone's head, yet bend honest people through terror instead; 'pay for my silence or secrets go free'—a chain forged of shame and a quiet decree.",
            "Originating from borderland tribute paid to Scottish raiders, I turn a hidden scandal into leverage.",
            "I am the crime of demanding money or favors in exchange for not revealing a damaging secret.",
          ],
          explanation: "Evidence #12: The curator didn't steal for greed—letters in the safe prove someone was extorting him for the vault code.",
        }],
      },
      {
        number: 13,
        riddles: [{
          id: 'midnight-heist-13',
          answer: "Witness",
          acceptedAliases: ["a witness","eyewitness"],
          clues: [
            "I stood at the window across the dark street, watching two shadows in rain-slicked retreat; I stole not a penny and carried no blade, yet my memory shatters the fortress they made.",
            "Sworn on the stand to tell all that they saw, my testimony turns suspicion to law.",
            "I am a person who saw the crime happen and can identify the culprit.",
          ],
          explanation: "Evidence #13: The late-night baker across the square saw a silver sedan idling with its headlights off at 12:12 AM.",
        }],
      },
      {
        number: 14,
        riddles: [{
          id: 'midnight-heist-14',
          answer: "Motive",
          acceptedAliases: ["a motive","reason"],
          clues: [
            "Means gave the weapon and chance gave the hour, yet I am the spark that ignited the power; answer 'why' in the quietest room, and the shadow steps forward to face its own doom.",
            "Greed, vengeance, fear, or love—every detective completes the triangle with me.",
            "I am the underlying reason or driving cause that explains why a suspect committed the crime.",
          ],
          explanation: "Evidence #14: Tracing the extortion debt leads straight to a bankrupt art collector facing foreclosure at dawn.",
        }],
      },
      {
        number: 15,
        riddles: [{
          id: 'midnight-heist-15',
          answer: "Accomplice",
          acceptedAliases: ["an accomplice","partner in crime","insider"],
          clues: [
            "One climbed the skylight and one killed the light, two halves of a shadow that moved in the night; catch the lone thief with the loot in his hand, and I am the partner who helped it be planned.",
            "Never a lone wolf—every clean heist needs a second pair of hands on the inside.",
            "I am the hidden partner who assisted the main culprit in carrying out the crime.",
          ],
          explanation: "Case Closed: With the insider curator cornered and the collector's getaway car tracked, the midnight heist is solved.",
        }],
      },
    ],
  },
];
