import type { CampaignLevel, CampaignRiddle } from './index';

const filmRiddles: readonly CampaignRiddle[] = [
  // Level 1
  {
    id: "films-1-1",
    answer: "Toy Story",
    clues: [
      "When the bedroom falls silent, its smallest citizens rise.",
      "A cloth cowboy fears a newcomer with wings.",
      "Name the first Pixar film about Woody and Buzz Lightyear.",
    ],
    acceptedAliases: ["the toy story","Pixar Toy Story"],
    explanation: "Andy’s toys come alive when no human is watching.",
  },
  {
    id: "films-1-2",
    answer: "Dorothy Gale",
    clues: [
      "A storm carries my house where no road could take it.",
      "A little dog joins me on yellow bricks.",
      "Name the Kansas girl in The Wizard of Oz.",
    ],
    acceptedAliases: ["the dorothy gale","Dorothy"],
    explanation: "Dorothy travels through Oz after a tornado carries her house away.",
  },
  {
    id: "films-1-3",
    answer: "Ruby slippers",
    clues: [
      "Twin fires walk a road of gold, yet three small knocks take the shorter road.",
      "A witch covets the glittering shoes on a visitor’s feet.",
      "Name Dorothy’s red shoes in the 1939 Wizard of Oz.",
    ],
    acceptedAliases: ["the ruby slippers","Dorothy's slippers","red slippers"],
    explanation: "Dorothy clicks the heels of her ruby slippers to return home.",
  },
  // Level 2
  {
    id: "films-2-1",
    answer: "Jaws",
    clues: [
      "The sea withholds my face and gives the shore my appetite.",
      "Two low notes warn the swimmers before the waves part.",
      "Name Spielberg’s film about a shark terrorizing Amity Island.",
    ],
    acceptedAliases: ["the jaws","Jaws 1975"],
    explanation: "Jaws uses music to signal the approach of its great white shark.",
  },
  {
    id: "films-2-2",
    answer: "E.T.",
    clues: [
      "I fell far from my sky and found a child who hid me from his world.",
      "My finger shines and a bicycle flies beneath me.",
      "Name the little alien who wants to phone home.",
    ],
    acceptedAliases: ["the e.t.","ET","E T","E.T. the Extra-Terrestrial","ET the Extra Terrestrial"],
    explanation: "E.T. befriends Elliott and tries to contact his home after being stranded on Earth.",
  },
  {
    id: "films-2-3",
    answer: "Jurassic Park",
    clues: [
      "I sell tickets to an age whose footprints should have stayed in stone.",
      "Amber gives way to electric fences and ripples in a cup.",
      "Name Spielberg’s original film about a park of cloned dinosaurs.",
    ],
    acceptedAliases: ["the jurassic park","Jurassic Park 1993"],
    explanation: "Jurassic Park imagines a theme park stocked with living dinosaurs recreated from ancient DNA.",
  },
  // Level 3
  {
    id: "films-3-1",
    answer: "Indiana Jones",
    clues: [
      "My lectures end at the door, but the lessons continue where the floor gives way.",
      "I carry a whip and reach for my hat before a stone door closes.",
      "Name the archaeologist in Raiders of the Lost Ark.",
    ],
    acceptedAliases: ["the indiana jones","Indy","Henry Jones Jr","Dr Indiana Jones"],
    explanation: "Indiana Jones is the professor and adventurer played by Harrison Ford.",
  },
  {
    id: "films-3-2",
    answer: "The One Ring",
    clues: [
      "A small circle weighs almost nothing, yet carrying it becomes a terrible burden.",
      "Heat shows writing on my gold, and I can make a bearer vanish.",
      "Name the ring Frodo must destroy in Mount Doom.",
    ],
    acceptedAliases: ["One Ring","Ruling Ring"],
    explanation: "The One Ring grants invisibility to Frodo while drawing him into Sauron’s power.",
  },
  {
    id: "films-3-3",
    answer: "Lightsaber",
    clues: [
      "My sheath holds nothing, but when you draw me the air hums.",
      "A bright blade extends from a short hilt.",
      "Name the glowing sword wielded by Jedi and Sith.",
    ],
    acceptedAliases: ["the lightsaber","light saber","lightsabers"],
    explanation: "A lightsaber is a Star Wars weapon that projects an energy blade from a hilt.",
  },
  // Level 4
  {
    id: "films-4-1",
    answer: "Darth Vader",
    clues: [
      "My breath enters the room before my boots.",
      "My black mask hides an old Jedi and my sword glows red.",
      "Name the masked Star Wars villain who is Luke’s father.",
    ],
    acceptedAliases: ["the darth vader","Vader","Lord Vader","Anakin Skywalker"],
    explanation: "Darth Vader is the Sith name of Anakin Skywalker, Luke’s father.",
  },
  {
    id: "films-4-2",
    answer: "DeLorean",
    clues: [
      "Send me down the road fast enough and yesterday opens its gates.",
      "My doors lift like wings and my speed must reach eighty-eight miles per hour.",
      "Name Doc Brown’s car in Back to the Future.",
    ],
    acceptedAliases: ["the delorean","De Lorean","DMC-12","DeLorean time machine"],
    explanation: "Doc Brown turns a DeLorean DMC-12 into a time machine with a flux capacitor.",
  },
  {
    id: "films-4-3",
    answer: "Ghostbusters",
    clues: [
      "The city pays us to sweep up things that have already left this world.",
      "Our proton packs and converted ambulance make an odd cleaning crew.",
      "Name the 1984 comedy about a crew trapping ghosts in New York.",
    ],
    acceptedAliases: ["the ghostbusters","Ghost Busters","Ghostbusters 1984"],
    explanation: "Ghostbusters follows paranormal exterminators who open a business in New York City.",
  },
  // Level 5
  {
    id: "films-5-1",
    answer: "Shrek",
    clues: [
      "I shut the world out of my bog and the world moved in anyway.",
      "A talkative donkey joins a green ogre on a quest to fetch a princess.",
      "Name the ogre voiced by Mike Myers.",
    ],
    acceptedAliases: ["the shrek","Shrek the ogre"],
    explanation: "Shrek leaves his swamp to rescue Fiona and regain his privacy.",
  },
  {
    id: "films-5-2",
    answer: "Finding Nemo",
    clues: [
      "A father crosses a blue wilderness in search of one bright stripe.",
      "A forgetful fish helps while his son plans an escape from a tank.",
      "Name the Pixar film about a clownfish searching for his son.",
    ],
    acceptedAliases: ["the finding nemo","Finding Nemo 2003"],
    explanation: "Finding Nemo follows Marlin and Dory as Nemo tries to escape a dentist’s aquarium.",
  },
  {
    id: "films-5-3",
    answer: "Lightning McQueen",
    clues: [
      "I learned to turn from a town the fast road forgot.",
      "My red paint bears 95, though my road ends up in Radiator Springs.",
      "Name the race car voiced by Owen Wilson in Cars.",
    ],
    acceptedAliases: ["the lightning mcqueen","McQueen","Lightning MacQueen"],
    explanation: "Lightning McQueen’s detour through Radiator Springs changes his priorities.",
  },
  // Level 6
  {
    id: "films-6-1",
    answer: "Mary Poppins",
    clues: [
      "I came with the changing wind and left a household lighter.",
      "My carpetbag holds far too much and my umbrella gives me a lift.",
      "Name the magical nanny played by Julie Andrews.",
    ],
    acceptedAliases: ["the mary poppins","Poppins"],
    explanation: "Mary Poppins brings magic into the Banks household while caring for the children.",
  },
  {
    id: "films-6-2",
    answer: "WALL-E",
    clues: [
      "I build towers from what my makers threw away.",
      "A battered robot compacts rubbish on an empty Earth and shelters a plant.",
      "Name the Pixar robot who follows EVE into space.",
    ],
    acceptedAliases: ["the wall-e","Wall E","Walle","Waste Allocation Load Lifter Earth-Class"],
    explanation: "WALL-E’s discovery of a plant helps bring humanity home.",
  },
  {
    id: "films-6-3",
    answer: "The Iron Giant",
    clues: [
      "I need not be what my makers meant me to become.",
      "I eat scrap metal and hide with a boy while soldiers search.",
      "Name the enormous robot befriended by Hogarth.",
    ],
    acceptedAliases: ["Iron Giant"],
    explanation: "The Iron Giant chooses to protect Hogarth and his town.",
  },
  // Level 7
  {
    id: "films-7-1",
    answer: "The Tramp",
    clues: [
      "My clothes belong to a grander life than my pockets can afford.",
      "A bowler and bamboo cane accompany my peculiar shuffle.",
      "Name Charlie Chaplin’s recurring character with a toothbrush moustache.",
    ],
    acceptedAliases: ["Tramp","Little Tramp","Chaplin's Tramp"],
    explanation: "Chaplin’s Little Tramp is known for his bowler, cane, moustache, and ill-fitting suit.",
  },
  {
    id: "films-7-2",
    answer: "Clapperboard",
    clues: [
      "I speak once so two memories can meet later.",
      "A hinged stick snaps beside a written scene and take number.",
      "Name the board whose snap helps synchronize sound and picture.",
    ],
    acceptedAliases: ["the clapperboard","clapper board","film slate","slate","movie slate"],
    explanation: "A clapperboard produces a visible closure and audible clap that can be aligned in editing.",
  },
  {
    id: "films-7-3",
    answer: "Projector",
    clues: [
      "I keep the audience in darkness but lend a blank wall my beam.",
      "Frames pass my lamp and lens in a booth behind the seats.",
      "Name the machine that throws moving images onto a cinema screen.",
    ],
    acceptedAliases: ["the projector","film projector","movie projector","cinema projector"],
    explanation: "A film projector shines light through successive frames and focuses them on a screen.",
  },
  // Level 8
  {
    id: "films-8-1",
    answer: "Film reel",
    clues: [
      "I wind a hundred pictures into a wheel that goes nowhere.",
      "A perforated strip wraps around my hub.",
      "Name the spool that traditionally holds a length of motion-picture film.",
    ],
    acceptedAliases: ["the film reel","reel","movie reel","reel of film"],
    explanation: "A film reel keeps a long strip of frames wound on a circular spool.",
  },
  {
    id: "films-8-2",
    answer: "Popcorn",
    clues: [
      "My little stones leap in heat and come down dressed in white.",
      "Butter scents the lobby and a paper bucket rustles in the dark.",
      "Name the cinema snack made from bursting kernels.",
    ],
    acceptedAliases: ["the popcorn","popped corn","movie popcorn"],
    explanation: "Popcorn pops when heat builds pressure from moisture inside its kernels.",
  },
  {
    id: "films-8-3",
    answer: "The Lion King",
    clues: [
      "An heir grows up away from the stone that remembers his father.",
      "A cub flees after a stampede and later returns to challenge his uncle.",
      "Name the animated film about Simba and Pride Rock.",
    ],
    acceptedAliases: ["Lion King","Lion King 1994"],
    explanation: "The Lion King follows Simba from exile to his return to challenge Scar.",
  },
  // Level 9
  {
    id: "films-9-1",
    answer: "Home Alone",
    clues: [
      "One bed escapes the count and a child becomes keeper of the house.",
      "Travelers leave for Paris while two thieves find a floor full of traps.",
      "Name the Christmas comedy about Kevin McCallister.",
    ],
    acceptedAliases: ["the home alone","Home Alone 1990"],
    explanation: "Home Alone follows Kevin as he defends his house after his family leaves him behind.",
  },
  {
    id: "films-9-2",
    answer: "Rocky",
    clues: [
      "I climb the city’s stone steps after dawn has seen me run.",
      "A Philadelphia southpaw trains to fight Apollo Creed.",
      "Name the 1976 boxing film starring Sylvester Stallone.",
    ],
    acceptedAliases: ["the rocky","Rocky Balboa","Rocky 1976"],
    explanation: "Rocky follows a Philadelphia boxer through his unlikely title bout against Apollo Creed.",
  },
  {
    id: "films-9-3",
    answer: "Casablanca",
    clues: [
      "My busiest room sells drinks, but its hardest bargain buys two seats away.",
      "Papers decide who leaves, and an old song returns to a pianist.",
      "Name the wartime film about Rick’s café, Ilsa, and an airport farewell in Morocco.",
    ],
    acceptedAliases: ["the casablanca","Casablanca 1942"],
    explanation: "Casablanca follows Rick as he decides how to use letters that can get Ilsa out of Morocco.",
  },
  // Level 10
  {
    id: "films-10-1",
    answer: "Psycho",
    clues: [
      "The road offers a room and its water cannot wash the fear away.",
      "An old house looks down on a motel where strings shriek behind a shower curtain.",
      "Name Hitchcock’s film about the Bates Motel.",
    ],
    acceptedAliases: ["the psycho","Psycho 1960","Hitchcock's Psycho"],
    explanation: "Psycho sets its famous shower scene in the motel run by Norman Bates.",
  },
  {
    id: "films-10-2",
    answer: "King Kong",
    clues: [
      "The city brings me in chains, but its tallest tower is still a tree to me.",
      "An enormous ape escapes a stage exhibition and climbs above Manhattan.",
      "Name the creature who climbs the Empire State Building in the 1933 film.",
    ],
    acceptedAliases: ["the king kong","Kong","King Kong 1933"],
    explanation: "King Kong breaks free and climbs the Empire State Building before planes attack him.",
  },
  {
    id: "films-10-3",
    answer: "Godzilla",
    clues: [
      "The sea sends back what the fire beneath it woke.",
      "A towering reptile rises from the ocean and marches through Tokyo.",
      "Name the monster first seen in Toho’s 1954 film.",
    ],
    acceptedAliases: ["the godzilla","Gojira","Godzilla 1954"],
    explanation: "Godzilla, titled Gojira in Japan, features a giant monster awakened by nuclear testing.",
  },
  // Level 11
  {
    id: "films-11-1",
    answer: "Foley",
    clues: [
      "I walk in another person’s shoes after the walk has happened.",
      "In a studio, someone crunches gravel while watching feet cross a screen.",
      "Name the craft of performing everyday sound effects to picture.",
    ],
    acceptedAliases: ["the foley","Foley sound","Foley effects","Foley work"],
    explanation: "Foley artists perform sounds such as footsteps and cloth rustle to match the picture.",
  },
  {
    id: "films-11-2",
    answer: "Rack focus",
    clues: [
      "I pass the eye from one guest to another without moving the room.",
      "A near face goes soft while a distant one sharpens.",
      "Name the technique that shifts sharp focus between subjects in one shot.",
    ],
    acceptedAliases: ["the rack focus","focus pull","focus shift","rack focusing"],
    explanation: "A rack focus guides attention by changing the distance at which subjects look sharp.",
  },
  {
    id: "films-11-3",
    answer: "Dolly zoom",
    clues: [
      "I step toward you while the walls step away.",
      "A person stays the same size as the background stretches or squeezes.",
      "Name the effect that pairs camera movement with an opposing zoom.",
    ],
    acceptedAliases: ["the dolly zoom","Vertigo effect","contra zoom"],
    explanation: "A dolly zoom holds a subject’s framing while changing the apparent depth of the background.",
  },
  // Level 12
  {
    id: "films-12-1",
    answer: "Jump cut",
    clues: [
      "One missing heartbeat makes the same room stumble forward.",
      "A figure jerks between positions though the camera scarcely changes its view.",
      "Name the edit that skips part of continuous action and makes it visibly jolt.",
    ],
    acceptedAliases: ["the jump cut","jumpcut","jump cuts"],
    explanation: "A jump cut drops an interval between similar views, producing a discontinuity in the action.",
  },
  {
    id: "films-12-2",
    answer: "Match cut",
    clues: [
      "The first world ends, but its shape survives in the next.",
      "A spinning bone yields to an object overhead in a similar position.",
      "Name the cut that links shots through a shared shape, sound, or movement.",
    ],
    acceptedAliases: ["the match cut","matchcut","graphic match","graphic match cut"],
    explanation: "A match cut carries a recognizable feature across an edit between otherwise different shots.",
  },
  {
    id: "films-12-3",
    answer: "Montage",
    clues: [
      "Grant me a few breaths and I will run a season past your eyes.",
      "Practice, failure, and improvement arrive in short fragments.",
      "Name the sequence of brief shots used to condense a boxer’s training.",
    ],
    acceptedAliases: ["the montage","montage sequence","training montage"],
    explanation: "A montage joins selected moments to suggest change or elapsed time.",
  },
  // Level 13
  {
    id: "films-13-1",
    answer: "Split screen",
    clues: [
      "I give one frame a seam so distant acts may share it.",
      "Two callers appear in separate panels of the same picture.",
      "Name the technique that divides the screen into independently filmed views.",
    ],
    acceptedAliases: ["the split screen","splitscreen","split-screen"],
    explanation: "A split screen shows multiple images in separate portions of one frame.",
  },
  {
    id: "films-13-2",
    answer: "Stop motion",
    clues: [
      "I live between stillnesses and move only when no eye is taking my likeness.",
      "A puppet is nudged, photographed, nudged again.",
      "Name the technique that animates physical puppets frame by frame.",
    ],
    acceptedAliases: ["the stop motion","stop-motion","stop motion animation","stop frame animation"],
    explanation: "Stop motion creates movement by photographing a physical object after small changes in position.",
  },
  {
    id: "films-13-3",
    answer: "Matte painting",
    clues: [
      "I build towns your actors visit, though no carpenter could stand upon my towers.",
      "A painted skyline is joined to footage of real people and scenery.",
      "Name the painted background technique that can extend a set.",
    ],
    acceptedAliases: ["the matte painting","matte paintings","digital matte painting"],
    explanation: "A matte painting adds scenery to live footage beyond what exists on the physical set.",
  },
  // Level 14
  {
    id: "films-14-1",
    answer: "Establishing shot",
    clues: [
      "I first give you the country so a stranger’s room has an address.",
      "A wide view of a station or town precedes a closer scene.",
      "Name the shot that introduces a scene’s location and layout.",
    ],
    acceptedAliases: ["the establishing shot","establisher","establishing shots"],
    explanation: "An establishing shot gives viewers the spatial context for the action that follows.",
  },
  {
    id: "films-14-2",
    answer: "Citizen Kane",
    clues: [
      "A dying man lets fall a word and a lifetime proves too large to fit inside it.",
      "A reporter follows memories of a newspaper magnate while a sled holds a private clue.",
      "Name Orson Welles’s 1941 film about Charles Foster Kane.",
    ],
    acceptedAliases: ["the citizen kane","Citizen Kane 1941"],
    explanation: "Citizen Kane reconstructs its newspaper baron’s life through the memories of those who knew him.",
  },
  {
    id: "films-14-3",
    answer: "Rosebud",
    clues: [
      "I hold the winter he lost, though men mistake my name for a flower.",
      "A wooden sled carries a word the old magnate whispers before dying.",
      "What name is printed on the childhood sled in Citizen Kane?",
    ],
    acceptedAliases: ["the rosebud","Rose bud","Rosebud sled"],
    explanation: "Rosebud is both the name on Kane’s childhood sled and his last spoken word.",
  },
  // Level 15
  {
    id: "films-15-1",
    answer: "Rear Window",
    clues: [
      "One pane opens onto many lives and the man inside can lend them only his eyes.",
      "A photographer with a broken leg watches across a courtyard.",
      "Name Hitchcock’s film in which Jeff suspects a murder from his apartment.",
    ],
    acceptedAliases: ["the rear window","Hitchcock's Rear Window","Rear Window 1954"],
    explanation: "Rear Window takes much of its perspective from an injured photographer watching his neighbors.",
  },
  {
    id: "films-15-2",
    answer: "Singin’ in the Rain",
    clues: [
      "I splash through the change that frightened stars who had never spoken.",
      "A lamp post and wet pavement become dance partners while Hollywood switches to sound.",
      "Name the 1952 musical starring Gene Kelly, Debbie Reynolds, and Donald O’Connor.",
    ],
    acceptedAliases: ["the singin’ in the rain","Singin in the Rain","Singing in the Rain"],
    explanation: "Singin’ in the Rain makes a musical comedy of Hollywood’s transition from silent pictures to sound.",
  },
  {
    id: "films-15-3",
    answer: "Metropolis",
    clues: [
      "The towers lift their heads because the hands beneath them never stop.",
      "A robot borrows a woman’s likeness above a subterranean workers’ city.",
      "Name Fritz Lang’s silent science-fiction film about a divided industrial city.",
    ],
    acceptedAliases: ["the metropolis","Fritz Lang's Metropolis","Metropolis 1927"],
    explanation: "Metropolis contrasts the wealthy above ground with the workers who sustain their city below.",
  },
  // Level 16
  {
    id: "films-16-1",
    answer: "Bicycle Thieves",
    clues: [
      "Two wheels are the bread of a household until a passing hand makes the table bare.",
      "A father and son search postwar Rome for a stolen bicycle.",
      "Name Vittorio De Sica’s neorealist film about Antonio losing the bicycle he needs for work.",
    ],
    acceptedAliases: ["the bicycle thieves","The Bicycle Thief","Ladri di biciclette","Bicycle Thief"],
    explanation: "Bicycle Thieves follows Antonio and Bruno through Rome after a theft threatens their livelihood.",
  },
  {
    id: "films-16-2",
    answer: "Seven Samurai",
    clues: [
      "A village with little to pay buys courage in seven portions.",
      "Farmers recruit wandering warriors and turn muddy lanes into defenses.",
      "Name Akira Kurosawa’s film about seven swordsmen who defend a village.",
    ],
    acceptedAliases: ["the seven samurai","7 Samurai","Shichinin no samurai"],
    explanation: "Seven Samurai follows a band of warriors defending farmers from raiders.",
  },
  {
    id: "films-16-3",
    answer: "Rashomon",
    clues: [
      "Rain falls steadily while one deed takes a different shape in every mouth.",
      "Under a gate, listeners weigh accounts of an attack in the woods.",
      "Name Kurosawa’s film that lent its title to the effect of contradictory testimony.",
    ],
    acceptedAliases: ["the rashomon","Rashōmon","Rashoumon","Rashomon 1950"],
    explanation: "Rashomon retells the same incident through incompatible accounts.",
  },
  // Level 17
  {
    id: "films-17-1",
    answer: "The Great Dictator",
    clues: [
      "One face wears two lives and a ruler dances with a world too light to keep.",
      "A globe balloon floats before a tyrant who looks like a barber.",
      "Name Charlie Chaplin’s 1940 satire featuring Adenoid Hynkel.",
    ],
    acceptedAliases: ["Great Dictator","Chaplin's The Great Dictator"],
    explanation: "The Great Dictator casts Chaplin as both a Jewish barber and Hynkel, whose globe dance mocks his ambitions.",
  },
  {
    id: "films-17-2",
    answer: "Modern Times",
    clues: [
      "I went to work for the machine and found a passage through its ribs.",
      "A worker follows an assembly line into enormous turning gears.",
      "Name Chaplin’s factory satire starring the Little Tramp.",
    ],
    acceptedAliases: ["the modern times","Chaplin's Modern Times","Modern Times 1936"],
    explanation: "Modern Times uses assembly-line work and machinery to satirize industrial life.",
  },
  {
    id: "films-17-3",
    answer: "The Third Man",
    clues: [
      "I arrive in the story as a grave before a doorway gives me light.",
      "A cat and a sudden light reveal the man a writer thought dead.",
      "Name the Vienna-set film about Harry Lime that features a zither score.",
    ],
    acceptedAliases: ["Third Man","The Third Man 1949"],
    explanation: "The Third Man follows Holly Martins as he discovers that Harry Lime is alive in postwar Vienna.",
  },
  // Level 18
  {
    id: "films-18-1",
    answer: "Vertigo",
    clues: [
      "A man follows a woman into the past and finds the distance he fears is straight down.",
      "A former detective becomes obsessed and falters on a bell tower’s staircase.",
      "Name Hitchcock’s 1958 thriller starring James Stewart and Kim Novak.",
    ],
    acceptedAliases: ["the vertigo","Hitchcock's Vertigo","Vertigo 1958"],
    explanation: "Vertigo links Scottie’s fear of heights to his obsession and the deception around Madeleine.",
  },
  {
    id: "films-18-2",
    answer: "North by Northwest",
    clues: [
      "A name with no man attached is pinned to a man with no wish to wear it.",
      "A crop-duster attacks a lone man before later danger at Mount Rushmore.",
      "Name Hitchcock’s mistaken-identity thriller starring Cary Grant as Roger Thornhill.",
    ],
    acceptedAliases: ["the north by northwest","North by North West","Hitchcock's North by Northwest"],
    explanation: "North by Northwest follows Thornhill after spies mistake him for an invented agent.",
  },
  {
    id: "films-18-3",
    answer: "12 Angry Men",
    clues: [
      "Eleven hands hurry toward a verdict until one hand asks the room to wait.",
      "A hot room and a knife put certainty under pressure.",
      "Name Sidney Lumet’s film about a jury deliberating a murder case.",
    ],
    acceptedAliases: ["the 12 angry men","Twelve Angry Men","12 Angry Men 1957"],
    explanation: "12 Angry Men follows a jury reconsidering its verdict as one member argues there is reasonable doubt.",
  },
  // Level 19
  {
    id: "films-19-1",
    answer: "The Apartment",
    clues: [
      "I lend out my key to climb a ladder that has no place to sleep.",
      "Executives borrow a clerk’s flat and an elevator operator changes his priorities.",
      "Name Billy Wilder’s 1960 film starring Jack Lemmon and Shirley MacLaine.",
    ],
    acceptedAliases: ["Apartment","The Apartment 1960"],
    explanation: "The Apartment follows Bud Baxter as he reconsiders lending his flat to executives for their affairs.",
  },
  {
    id: "films-19-2",
    answer: "The Bridge on the River Kwai",
    clues: [
      "A prisoner raises a monument whose first traveler may be his enemy.",
      "Men whistle while a wartime railway crossing takes shape.",
      "Name David Lean’s film about British prisoners ordered to build a railway bridge.",
    ],
    acceptedAliases: ["Bridge on the River Kwai","Bridge over the River Kwai","River Kwai"],
    explanation: "The Bridge on the River Kwai follows prisoners who build a railway crossing for their captors.",
  },
  {
    id: "films-19-3",
    answer: "Lawrence of Arabia",
    clues: [
      "My road crosses a sea of sand where a speck takes an age to become a man.",
      "A British officer joins Arab forces and a match cut carries us into a desert sunrise.",
      "Name David Lean’s epic starring Peter O’Toole as T. E. Lawrence.",
    ],
    acceptedAliases: ["the lawrence of arabia","Lawrence of Arabia 1962"],
    explanation: "Lawrence of Arabia dramatizes Lawrence’s role in the Arab Revolt.",
  },
  // Level 20
  {
    id: "films-20-1",
    answer: "2001: A Space Odyssey",
    clues: [
      "A bone crosses the dark between ages and a slab stands at both thresholds.",
      "An astronaut travels toward Jupiter with a computer that has a red eye.",
      "Name Stanley Kubrick’s film that ends with the Star Child.",
    ],
    acceptedAliases: ["the 2001: a space odyssey","2001 A Space Odyssey","2001","Space Odyssey"],
    explanation: "2001: A Space Odyssey links human evolution and space travel through the appearance of mysterious monoliths.",
  },
  {
    id: "films-20-2",
    answer: "HAL 9000",
    clues: [
      "My eye never closes and my softest voice can bar a door.",
      "A red lens watches while the ship’s computer resists an astronaut’s return.",
      "Name the computer aboard Discovery One in 2001: A Space Odyssey.",
    ],
    acceptedAliases: ["the hal 9000","HAL","HAL9000"],
    explanation: "HAL 9000 runs the spacecraft and turns against its crew.",
  },
  {
    id: "films-20-3",
    answer: "The Red Shoes",
    clues: [
      "I offer a dancer every step she wants and ask for every step thereafter.",
      "A ballet stages a story about slippers that will not let their wearer stop.",
      "Name Powell and Pressburger’s film about dancer Victoria Page.",
    ],
    acceptedAliases: ["Red Shoes","The Red Shoes 1948"],
    explanation: "The Red Shoes mirrors Victoria’s struggle between art and love in the enchanted ballet she performs.",
  },
  // Level 21
  {
    id: "films-21-1",
    answer: "Kuleshov effect",
    clues: [
      "Leave my face alone and the next sight will teach it what to feel.",
      "Cut from one expression to food or a coffin and viewers read different emotions.",
      "Name the editing effect named for the Soviet filmmaker who studied adjacent shots.",
    ],
    acceptedAliases: ["the kuleshov effect","Kuleshov","Kuleshov experiment"],
    explanation: "The Kuleshov effect describes how neighboring shots change the meaning viewers see in an identical image.",
  },
  {
    id: "films-21-2",
    answer: "Diegetic sound",
    clues: [
      "People in my tale can turn their heads when I enter.",
      "Music from a character’s radio belongs to the same room as the character.",
      "Name sound that exists within the story world, even if its source is off screen.",
    ],
    acceptedAliases: ["the diegetic sound","diegetic audio","story world sound"],
    explanation: "Diegetic sound belongs to the story world and can be heard by characters within range.",
  },
  {
    id: "films-21-3",
    answer: "Sound bridge",
    clues: [
      "I lay a plank across the cut and let the ear cross before the eye.",
      "Voices from a new room can begin while we still see the old one.",
      "Name the technique that carries audio across a change of scene or shot.",
    ],
    acceptedAliases: ["the sound bridge","audio bridge","sound bridges"],
    explanation: "A sound bridge connects shots by allowing sound from one to overlap the picture of the other.",
  },
  // Level 22
  {
    id: "films-22-1",
    answer: "Chiaroscuro",
    clues: [
      "I carve a face with two tools, one my lamp and one its absence.",
      "A bright cheek emerges while the opposite side falls into deep shadow.",
      "Name the dramatic light-dark treatment whose name comes from Italian.",
    ],
    acceptedAliases: ["the chiaroscuro","chiaroscuro lighting","chiaroscuro effect"],
    explanation: "Chiaroscuro shapes figures and adds drama through strong light-dark contrast.",
  },
  {
    id: "films-22-2",
    answer: "Rembrandt lighting",
    clues: [
      "I leave a bright pennant on a cheek when the rest of its country is dark.",
      "The nose shadow joins the cheek shadow, trapping a triangle below the eye.",
      "Name the portrait lighting setup associated with the painter Rembrandt.",
    ],
    acceptedAliases: ["the rembrandt lighting","Rembrandt light","Rembrandt portrait lighting"],
    explanation: "Rembrandt lighting places the key light so a small triangle lights the shadowed cheek.",
  },
  {
    id: "films-22-3",
    answer: "Deep focus",
    clues: [
      "I let you see through the front door and out the back without taking anything away.",
      "A person by the lens and a distant child both look sharp.",
      "Name the technique associated with Citizen Kane that holds near and far subjects in focus.",
    ],
    acceptedAliases: ["the deep focus","deep-focus","deep focus photography"],
    explanation: "Deep focus uses a wide depth of field to keep several distances sharp.",
  },
  // Level 23
  {
    id: "films-23-1",
    answer: "Tracking shot",
    clues: [
      "The street keeps unfolding because I travel instead of turning my head.",
      "The camera moves beside a walker, sometimes on rails.",
      "Name a shot that physically moves the camera through space during the take.",
    ],
    acceptedAliases: ["the tracking shot","tracking shots","travelling shot","traveling shot"],
    explanation: "A tracking shot moves the camera to change the viewpoint continuously during the shot.",
  },
  {
    id: "films-23-2",
    answer: "Whip pan",
    clues: [
      "I fling the eye from shore to shore and leave the river a blur.",
      "A rapid swing smears the picture sideways before another subject appears.",
      "Name the very fast pan sometimes used to conceal an edit.",
    ],
    acceptedAliases: ["the whip pan","swish pan","flash pan","zip pan"],
    explanation: "A whip pan rotates the camera quickly enough to create motion blur that can conceal a transition.",
  },
  {
    id: "films-23-3",
    answer: "Iris out",
    clues: [
      "I gather darkness from the corners until a small farewell is all that remains.",
      "A round border closes around a face in a silent picture.",
      "Name the transition that shrinks a circular image down to black.",
    ],
    acceptedAliases: ["the iris out","iris-out","closing iris","iris close"],
    explanation: "An iris out uses a shrinking circular mask to close a shot.",
  },
  // Level 24
  {
    id: "films-24-1",
    answer: "Dutch angle",
    clues: [
      "I leave the walls upright in the world and tilt the ground under your eyes.",
      "The horizon slants because the camera twists around the lens axis.",
      "Name the deliberately canted camera angle often used to suggest unease.",
    ],
    acceptedAliases: ["the dutch angle","Dutch tilt","canted angle","oblique angle"],
    explanation: "A Dutch angle rotates the camera so upright and horizontal lines look slanted on screen.",
  },
  {
    id: "films-24-2",
    answer: "MacGuffin",
    clues: [
      "Men cross kingdoms to hold me, though the tale could trade me for another prize.",
      "Papers or a case set a pursuit in motion while their contents scarcely matter.",
      "Name Hitchcock’s term for an object or goal whose main job is to drive the plot.",
    ],
    acceptedAliases: ["the macguffin","McGuffin","maguffin","Mac Guffin"],
    explanation: "A MacGuffin motivates the characters without requiring the audience to care about its particulars.",
  },
  {
    id: "films-24-3",
    answer: "Red herring",
    clues: [
      "I give the hunter a trail and every step takes him farther from his quarry.",
      "A suspicious stranger seems guilty until the mystery reveals another culprit.",
      "Name the deliberate false clue planted to misdirect the audience.",
    ],
    acceptedAliases: ["the red herring","red herrings","false lead"],
    explanation: "A red herring offers a plausible distraction from the real solution.",
  },
  // Level 25
  {
    id: "films-25-1",
    answer: "Dissolve",
    clues: [
      "I let one world die slowly enough that you can watch the next being born inside it.",
      "The departing image overlaps the arriving image as one fades out and the other fades in.",
      "Name the overlapping transition that blends two shots together.",
    ],
    acceptedAliases: ["the dissolve","cross dissolve","crossfade","cross fade"],
    explanation: "A dissolve overlaps the end of one shot and the beginning of the next while their opacity changes.",
  },
  {
    id: "films-25-2",
    answer: "Schindler’s List",
    clues: [
      "A businessman’s ledger becomes a border that the people inside can cross.",
      "One child’s red coat stands out in a largely black-and-white film.",
      "Name Spielberg’s film about Oskar Schindler protecting Jewish workers during the Holocaust.",
    ],
    acceptedAliases: ["the schindler’s list","Schindlers List","Schindler's List"],
    explanation: "Schindler’s List dramatizes how Schindler’s factory and worker list helped him save lives.",
  },
  {
    id: "films-25-3",
    answer: "The Godfather",
    clues: [
      "A wedding opens my house to petitioners and a closing door reveals who rules it.",
      "A reluctant son becomes the head of the Corleone family.",
      "Name Francis Ford Coppola’s first film about the Corleones.",
    ],
    acceptedAliases: ["Godfather","The Godfather Part I","The Godfather 1972"],
    explanation: "The Godfather follows Michael Corleone’s transformation into the head of his family’s criminal empire.",
  },
  // Level 26
  {
    id: "films-26-1",
    answer: "One Flew Over the Cuckoo’s Nest",
    clues: [
      "A ward keeps time by its rules until a newcomer makes the clock hard to hear.",
      "McMurphy challenges Nurse Ratched while a quiet patient watches.",
      "Name the Best Picture winner adapted from Ken Kesey’s novel and starring Jack Nicholson.",
    ],
    acceptedAliases: ["the one flew over the cuckoo’s nest","One Flew Over the Cuckoos Nest","One Flew Over the Cuckoo's Nest","Cuckoo's Nest"],
    explanation: "One Flew Over the Cuckoo’s Nest depicts McMurphy’s rebellion against Nurse Ratched.",
  },
  {
    id: "films-26-2",
    answer: "Amadeus",
    clues: [
      "Another man has the music I wish heaven had given to me.",
      "Salieri recounts his envy of a laughing young composer in Vienna.",
      "Name Miloš Forman’s film about Mozart and Salieri.",
    ],
    acceptedAliases: ["the amadeus","Amadeus 1984"],
    explanation: "Amadeus sees a fictionalized rivalry with Mozart through Salieri’s jealous eyes.",
  },
  {
    id: "films-26-3",
    answer: "The Silence of the Lambs",
    clues: [
      "I visit one prisoner to learn a hunter’s mind, and he asks about the cries I cannot forget.",
      "An FBI trainee interviews an imprisoned doctor while pursuing Buffalo Bill.",
      "Name the film in which Clarice Starling seeks help from Hannibal Lecter.",
    ],
    acceptedAliases: ["Silence of the Lambs","Silence of Lambs"],
    explanation: "The Silence of the Lambs follows Clarice Starling as she seeks Lecter’s insights into a serial killer.",
  },
  // Level 27
  {
    id: "films-27-1",
    answer: "The English Patient",
    clues: [
      "Flames take my face, but the desert remains intact within my memory.",
      "A nurse tends a burned man in Italy while his memories return to North Africa.",
      "Name the Best Picture winner adapted from Michael Ondaatje’s novel.",
    ],
    acceptedAliases: ["English Patient","The English Patient 1996"],
    explanation: "The English Patient moves between a wounded man’s care and his memories of wartime desert exploration.",
  },
  {
    id: "films-27-2",
    answer: "The Sting",
    clues: [
      "I make a room to empty a man’s pockets and let him believe he found it by chance.",
      "Two partners stage a false betting parlor to avenge a death.",
      "Name the con-man film starring Paul Newman and Robert Redford as Gondorff and Hooker.",
    ],
    acceptedAliases: ["Sting","The Sting 1973"],
    explanation: "The Sting follows grifters who build an elaborate betting scam to cheat a gangster.",
  },
  {
    id: "films-27-3",
    answer: "All About Eve",
    clues: [
      "Applause finds a new pair of hands waiting to take the old star’s place.",
      "An admirer wins Margo Channing’s trust and works her way onto the stage.",
      "Name the 1950 backstage drama starring Bette Davis and Anne Baxter.",
    ],
    acceptedAliases: ["the all about eve","All About Eve 1950"],
    explanation: "All About Eve follows Eve Harrington from devoted fan to rival performer.",
  },
  // Level 28
  {
    id: "films-28-1",
    answer: "On the Waterfront",
    clues: [
      "The docks keep quiet until one man finds the price of silence too high.",
      "A former boxer weighs testifying against a corrupt union leader.",
      "Name the film starring Marlon Brando as longshoreman Terry Malloy.",
    ],
    acceptedAliases: ["the on the waterfront","On the Waterfront 1954"],
    explanation: "On the Waterfront follows Terry Malloy as he confronts violence and corruption on the docks.",
  },
  {
    id: "films-28-2",
    answer: "Sunset Boulevard",
    clues: [
      "A dead man tells of a house where yesterday still waits for the cameras.",
      "A writer comes to live with a faded silent-film star named Norma Desmond.",
      "Name Billy Wilder’s film that opens with its narrator floating in a pool.",
    ],
    acceptedAliases: ["the sunset boulevard","Sunset Blvd","Billy Wilder's Sunset Boulevard"],
    explanation: "Sunset Boulevard recounts the fatal consequences of a writer’s entanglement with a silent-film star.",
  },
  {
    id: "films-28-3",
    answer: "Double Indemnity",
    clues: [
      "I make one death worth twice as much if it follows the right path.",
      "A salesman and a married woman plan to stage a railway accident for insurance money.",
      "Name Billy Wilder’s noir starring Barbara Stanwyck and Fred MacMurray.",
    ],
    acceptedAliases: ["the double indemnity","Double Indemnity 1944"],
    explanation: "Double Indemnity turns on an insurance clause that pays double under certain accidental circumstances.",
  },
  // Level 29
  {
    id: "films-29-1",
    answer: "The Maltese Falcon",
    clues: [
      "Kings might covet the bird I seek, though its wings have never opened.",
      "A black statuette draws Sam Spade into a deadly search.",
      "Name the noir about a bird whose coating is said to conceal jewels.",
    ],
    acceptedAliases: ["Maltese Falcon","The Maltese Falcon 1941"],
    explanation: "The Maltese Falcon follows a detective as rivals pursue a statuette they believe hides a fortune.",
  },
  {
    id: "films-29-2",
    answer: "The Treasure of the Sierra Madre",
    clues: [
      "Three climb for a prize that slips like dust through the hand that grips hardest.",
      "Gold makes partners suspicious in the Mexican hills, then the wind has its say.",
      "Name John Huston’s film starring Humphrey Bogart as prospector Fred C. Dobbs.",
    ],
    acceptedAliases: ["Treasure of the Sierra Madre","Sierra Madre"],
    explanation: "The Treasure of the Sierra Madre uses a gold expedition to show how greed destroys trust.",
  },
  {
    id: "films-29-3",
    answer: "Paths of Glory",
    clues: [
      "When a hill cannot be taken, its masters find three men whose lives can pay for it.",
      "A colonel defends three soldiers after a failed wartime attack.",
      "Name Kubrick’s First World War film starring Kirk Douglas as Colonel Dax.",
    ],
    acceptedAliases: ["the paths of glory","Paths of Glory 1957"],
    explanation: "Paths of Glory follows Colonel Dax as he defends soldiers blamed for an impossible assault.",
  },
  // Level 30
  {
    id: "films-30-1",
    answer: "Tokyo Story",
    clues: [
      "Old streams travel to greet their branches and find them flowing elsewhere.",
      "Adult children make little time for visiting parents, but a widowed daughter-in-law does.",
      "Name Yasujirō Ozu’s film about the Hirayamas’ visit to their family in Tokyo.",
    ],
    acceptedAliases: ["the tokyo story","Tokyo Monogatari","Tōkyō Monogatari"],
    explanation: "Tokyo Story uses the parents’ visit to explore how distance and obligations change a family.",
  },
  {
    id: "films-30-2",
    answer: "The 400 Blows",
    clues: [
      "A boy runs until the land gives way and the picture refuses to go farther.",
      "Antoine steals a typewriter, goes to a juvenile center, and escapes to the sea.",
      "Name François Truffaut’s first feature, which ends with a freeze frame of Antoine Doinel.",
    ],
    acceptedAliases: ["The Four Hundred Blows","Les Quatre Cents Coups","400 Blows"],
    explanation: "The 400 Blows follows Antoine through neglect and confinement to a final, uncertain moment at the shore.",
  },
  {
    id: "films-30-3",
    answer: "Cinema Paradiso",
    clues: [
      "The cuts that once kept lovers apart return joined as a farewell.",
      "A village projectionist befriends a boy and later leaves him a reel of censored kisses.",
      "Name Giuseppe Tornatore’s film about Salvatore and the Sicilian cinema of his childhood.",
    ],
    acceptedAliases: ["the cinema paradiso","Nuovo Cinema Paradiso","New Cinema Paradiso"],
    explanation: "Cinema Paradiso traces Salvatore’s friendship with Alfredo and ends with a reel of moments once cut from films.",
  },
];

export const filmLevels: readonly CampaignLevel[] = Array.from({ length: 30 }, (_, index) => {
  const offset = index * 3;
  return {
    number: index + 1,
    riddles: [filmRiddles[offset], filmRiddles[offset + 1], filmRiddles[offset + 2]],
  };
});
