import type { Terrain } from './index';

export const footballTerrains: readonly Terrain[] = [
  {
    title: "The Kickoff Pitch",
    levels: [
      {
        number: 1,
        riddles: [{
          id: 'football-1',
          answer: "Nutmeg",
          acceptedAliases: ["a nutmeg","meg","tunnel"],
          clues: [
            "I thread the needle through a gate of flesh and bone, leaving a proud defender spinning all alone; measured not in yards of glory, but in inches of disgrace.",
            "Named after an old spice-trade trick, I turn any cage match or stadium touchline into an instant roar.",
            "I am the skill move of kicking the ball cleanly between an opponent's open legs.",
          ],
          explanation: "A nutmeg slips the ball through a defender's legs and past them, widely considered the ultimate 1v1 humiliation on the pitch.",
        }],
      },
      {
        number: 2,
        riddles: [{
          id: 'football-2',
          answer: "Offside",
          acceptedAliases: ["offside trap","the offside rule"],
          clues: [
            "An invisible wire stretched across the grass, shifting with every defender's stride; cross it a heartbeat before the pass is struck, and a raised flag turns a roar into silence.",
            "Striker's curse and high-line weapon—springing forward together leaves attackers stranded behind.",
            "I am the football rule penalizing an attacker who is ahead of the ball and second-last defender when the ball is played.",
          ],
          explanation: "The offside law prevents attackers from goal-hanging behind the defense before a teammate passes the ball.",
        }],
      },
      {
        number: 3,
        riddles: [{
          id: 'football-3',
          answer: "The Wall",
          acceptedAliases: ["defensive wall","free kick wall"],
          clues: [
            "Shoulder to shoulder, ten paces back, we stand without mortar or stone; hands guarding ribs as the striker runs up, leaping as one when the whistle has blown.",
            "Built to block the near post from curling free kicks while the goalkeeper guards the far corner.",
            "I am the line of defending players standing 10 yards away to block a direct free kick.",
          ],
          explanation: "Defenders form a tightly packed wall 10 yards from the ball to shield half the goal from direct free kicks.",
        }],
      },
      {
        number: 4,
        riddles: [{
          id: 'football-4',
          answer: "Clean Sheet",
          acceptedAliases: ["a clean sheet","shutout"],
          clues: [
            "Ninety minutes of flying gloves, bruised knees, and barked commands—so not a single mark of ink stains the ledger at full time.",
            "Born when Victorian reporters kept blank columns beside teams that conceded zero goals.",
            "I am the achievement of preventing the opposing team from scoring a single goal in a match.",
          ],
          explanation: "Keeping a clean sheet means finishing a full match without conceding any goals.",
        }],
      },
      {
        number: 5,
        riddles: [{
          id: 'football-5',
          answer: "Corner Kick",
          acceptedAliases: ["a corner","corner"],
          clues: [
            "Set inside a quarter-moon where chalk lines meet at ninety degrees, I arc high into a storm of elbows and leaping heads six yards from glory.",
            "Awarded when a defender touches the ball last before it crosses their own goal line.",
            "I am the set-piece restart taken from one of the four corners of the pitch.",
          ],
          explanation: "A corner kick restarts play from the corner arc after the defending team last touches the ball over their goal line.",
        }],
      },
    ],
  },
  {
    title: "The Tactical Arena",
    levels: [
      {
        number: 6,
        riddles: [{
          id: 'football-6',
          answer: "Panenka",
          acceptedAliases: ["panenka penalty","the panenka"],
          clues: [
            "I charge the spot with thunder in my boots, then feather a whisper straight down the middle while the keeper flies into empty air.",
            "Born in the 1976 European Championship final by a daring Czech midfielder—genius when it floats in, humiliation when caught.",
            "I am the audacious penalty kick chipped softly down the center of the goal.",
          ],
          explanation: "Named after Antonín Panenka, this chipped penalty relies on the goalkeeper diving early to either side.",
        }],
      },
      {
        number: 7,
        riddles: [{
          id: 'football-7',
          answer: "Bicycle Kick",
          acceptedAliases: ["overhead kick","chilena","scissor kick"],
          clues: [
            "Back turned to the net, airborne upside-down, I pedal the sky with twin scissoring legs to thunder a volley over my own brow.",
            "Also hailed in South America as the 'chilena,' it turns a high cross into a poster-worthy stunner.",
            "I am the acrobatic overhead volley struck backward while leaping in mid-air.",
          ],
          explanation: "A bicycle kick launches the player backward into the air to strike the ball over their head toward goal.",
        }],
      },
      {
        number: 8,
        riddles: [{
          id: 'football-8',
          answer: "False Nine",
          acceptedAliases: ["false 9"],
          clues: [
            "I wear the striker's number on my back yet vanish from the penalty box, dropping deep into midfield pockets to lure center-backs out of their home.",
            "Perfected by Messi under Guardiola and Totti in Rome, leaving empty space behind for inside forwards to slash into.",
            "I am the tactical role of an unconventional lone striker who drops deep into midfield rather than pinning defenders.",
          ],
          explanation: "A false nine creates numerical superiority in midfield and pulls center-backs out of position for wingers to exploit.",
        }],
      },
      {
        number: 9,
        riddles: [{
          id: 'football-9',
          answer: "Tiki-Taka",
          acceptedAliases: ["tikitaka"],
          clues: [
            "One touch, two touch, triangles spun like a spider's web—the ball never stops singing until chasing legs break and a killer pass slips through.",
            "Defined Spain and Barcelona's golden era through relentless short passing, movement, and positional triangles.",
            "I am the possession-heavy style of play built on rapid, short one-touch passing and movement.",
          ],
          explanation: "Tiki-taka uses constant short passing and off-the-ball triangles to control tempo and disorganize defenders.",
        }],
      },
      {
        number: 10,
        riddles: [{
          id: 'football-10',
          answer: "VAR",
          acceptedAliases: ["video assistant referee"],
          clues: [
            "I never sprint a yard on grass, yet I hold the power to erase a celebration; from a dark screen-lit room I draw razor lines across frozen frames while stadiums hold their breath.",
            "A finger to the ear and a rectangle drawn in the air by the referee announce my verdict.",
            "I am the three-letter video review system used to check goals, penalties, red cards, and mistaken identity.",
          ],
          explanation: "The Video Assistant Referee reviews clear and obvious officiating errors using multi-angle broadcast replays.",
        }],
      },
    ],
  },
  {
    title: "The Championship Final",
    levels: [
      {
        number: 11,
        riddles: [{
          id: 'football-11',
          answer: "Stoppage Time",
          acceptedAliases: ["injury time","added time","fergie time"],
          clues: [
            "Born from whistles, cramps, and subs, I live beyond the ninetieth tick—flashed in glowing digits on a touchline board where heartbreaks and miracles are born.",
            "Known in Manchester lore as 'Fergie Time,' I turn dying embers into last-gasp winners.",
            "I am the extra minutes added at the end of each half to compensate for match delays.",
          ],
          explanation: "Stoppage time compensates for injuries, substitutions, and time-wasting after the standard 45 or 90 minutes expire.",
        }],
      },
      {
        number: 12,
        riddles: [{
          id: 'football-12',
          answer: "Hat-Trick",
          acceptedAliases: ["a hat trick","hattrick"],
          clues: [
            "Left foot, right foot, towering head—three strikes by one boot before full time, earning the leather prize tucked beneath a striker's arm.",
            "Borrowed from nineteenth-century cricket, scoring three in one match lets the scorer keep the match ball.",
            "I am the feat of a single player scoring three goals in one football match.",
          ],
          explanation: "A hat-trick celebrates three goals by one player in a single game, traditionally rewarded with the match ball.",
        }],
      },
      {
        number: 13,
        riddles: [{
          id: 'football-13',
          answer: "Penalty Shootout",
          acceptedAliases: ["penalties","spot kicks","penalty kicks"],
          clues: [
            "Two hours of sweat leave nothing decided; now five takers each walk alone from the center circle to twelve yards of silence against one lone keeper.",
            "Alternate kicks, trembling legs, and sudden death decide knockout ties when extra time ends level.",
            "I am the tie-breaking contest of alternating spot kicks taken from 12 yards out.",
          ],
          explanation: "A penalty shootout settles drawn knockout matches through alternating 12-yard spot kicks between five players per side.",
        }],
      },
      {
        number: 14,
        riddles: [{
          id: 'football-14',
          answer: "Red Card",
          acceptedAliases: ["a red card","sending off"],
          clues: [
            "Drawn from a breast pocket like a crimson verdict, I banish one warrior down the tunnel and leave ten brothers to survive the storm.",
            "Two yellows summon me, or one reckless lunge—forcing a team to play shorthanded for the rest of the match.",
            "I am the disciplinary card shown by a referee to immediately eject a player from the match.",
          ],
          explanation: "A red card sends a player off the field immediately and prevents their team from substituting anyone in their place.",
        }],
      },
      {
        number: 15,
        riddles: [{
          id: 'football-15',
          answer: "World Cup",
          acceptedAliases: ["fifa world cup","the world cup"],
          clues: [
            "Carved of solid gold as two figures lifting the earth, I sleep four years between battles until thirty-two or forty-eight nations fight to hoist me beneath falling confetti.",
            "Only players who have won me—or heads of state—may legally touch my golden globe with bare hands.",
            "I am football's ultimate quadrennial international tournament and golden trophy.",
          ],
          explanation: "Contested every four years, the FIFA World Cup is the pinnacle trophy of international football.",
        }],
      },
    ],
  },
];
