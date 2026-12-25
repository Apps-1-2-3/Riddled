import type { Terrain } from './index';

export const chessTerrains: readonly Terrain[] = [
  {
    title: "The Opening Board",
    levels: [
      {
        number: 1,
        riddles: [{
          id: 'chess-1',
          answer: "Pawn",
          acceptedAliases: ["a pawn","pawns"],
          clues: [
            "I march one step forward and never turn back, yet strike at an angle across the dark track; the humblest soldier in ivory or jet, I carry a crown in my pocket—not yet.",
            "Eight of us stand as a wall in row two, blocking the path till the opening's through; reach the far edge where the enemy reigns, and I shed my small shape for a queen's vast domains.",
            "I am the smallest, most numerous chess piece—worth one point—that promotes on the eighth rank.",
          ],
          explanation: "Pawns move straight, capture diagonally, and promote into any major or minor piece upon reaching the final rank.",
        }],
      },
      {
        number: 2,
        riddles: [{
          id: 'chess-2',
          answer: "Knight",
          acceptedAliases: ["a knight","horse","knights"],
          clues: [
            "No wall of wood or royal guard can halt my crooked bound; I leap above the crowded ranks to land on foreign ground; each jump I take must trade the shade beneath my iron-shod feet.",
            "Two paces straight and one aside, I carve an L-shaped flight; from dark to light, from light to dark, I fork both king and might.",
            "I am the horse-headed chess piece that jumps over other pieces in an L-shape.",
          ],
          explanation: "The knight is the only piece able to jump over others, always landing on the opposite square color from where it started.",
        }],
      },
      {
        number: 3,
        riddles: [{
          id: 'chess-3',
          answer: "Castling",
          acceptedAliases: ["castle","kingside castling","queenside castling"],
          clues: [
            "Once in a lifetime, two allies trade place: the monarch steps twice to a quieter space, while the corner-bound tower vaults over his head to build a stone fortress where danger once led.",
            "Neither may move before sharing this dance, nor cross through a square under enemy glance; one turn moves two pieces to shelter the crown.",
            "I am the special defensive move involving the king and a rook on the back rank.",
          ],
          explanation: "Castling moves the king two squares toward a rook and jumps that rook over the king in a single turn.",
        }],
      },
      {
        number: 4,
        riddles: [{
          id: 'chess-4',
          answer: "En Passant",
          acceptedAliases: ["in passing","enpassant"],
          clues: [
            "You sprinted two paces to slip past my blade, thinking you dodged the ambush I laid; yet I strike at the shadow you left in your wake, and vanish you sideways before your next take.",
            "A phantom capture allowed for one beat—blink and the legal window retreats; born when pawns learned to double their stride.",
            "Named from the French for 'in passing,' I am the special pawn capture after an enemy pawn advances two squares.",
          ],
          explanation: "En passant lets a pawn capture an adjacent enemy pawn as if it had moved only one square, provided it is played immediately.",
        }],
      },
      {
        number: 5,
        riddles: [{
          id: 'chess-5',
          answer: "Bishop",
          acceptedAliases: ["a bishop","bishops"],
          clues: [
            "Born on light or born on dark, I never change my hue; I slice the board from corner-post and pierce the center through; my twin and I rule separate worlds and never cross the line.",
            "I wear a mitre carved in wood and guard long slanted lanes; paired together in open space, we tighten deadly chains.",
            "I am the chess piece that moves diagonally across squares of a single color.",
          ],
          explanation: "Each player starts with one light-squared and one dark-squared bishop that glide exclusively along diagonals.",
        }],
      },
    ],
  },
  {
    title: "The Tactical Middlegame",
    levels: [
      {
        number: 6,
        riddles: [{
          id: 'chess-6',
          answer: "Fork",
          acceptedAliases: ["a fork","royal fork","knight fork"],
          clues: [
            "One sudden step, two throats in sight—a double-pronged blade in the heat of the fight; rescue the monarch and forfeit the queen, a tactical blow that splits the whole scene.",
            "Pawns do it humbly and knights do it best, threatening two targets in one single quest.",
            "I am the chess tactic where a single piece attacks two or more enemy pieces at once.",
          ],
          explanation: "A fork forces the opponent to save only one of two threatened pieces, winning material on the next turn.",
        }],
      },
      {
        number: 7,
        riddles: [{
          id: 'chess-7',
          answer: "Pin",
          acceptedAliases: ["a pin","absolute pin","relative pin"],
          clues: [
            "No chain is forged of iron link, yet paralyzed you stand; step off the line and doom the king who hides behind your back; frozen by a distant gaze along a file or slant.",
            "Rooks, bishops, and queens cast this silent spell, turning a loyal defender into a helpless shield.",
            "I am the tactic where a defending piece cannot move without exposing a more valuable piece (or the king) behind it.",
          ],
          explanation: "An absolute pin legally prohibits a piece from moving because doing so would leave its own king in check.",
        }],
      },
      {
        number: 8,
        riddles: [{
          id: 'chess-8',
          answer: "Fianchetto",
          acceptedAliases: ["a fianchetto"],
          clues: [
            "Push the flank pawn just one pace to carve a hidden nest, then tuck the sniper on g2 to aim from east to west; from corner wing it breathes its fire down the longest line.",
            "An Italian 'little flank' beloved by Dragon and Indian setups, controlling central squares from afar.",
            "I am the opening maneuver of developing a bishop to b2, g2, b7, or g7 onto the long diagonal.",
          ],
          explanation: "Fianchettoing places a bishop on the longest diagonal where it radiates pressure across the center from behind a pawn shelter.",
        }],
      },
      {
        number: 9,
        riddles: [{
          id: 'chess-9',
          answer: "Discovered Attack",
          acceptedAliases: ["discovered check"],
          clues: [
            "I step aside and never strike, yet thunder fills the board; I merely opened up the door that hid a waiting sword; when the unveiled blade hits the king, two threats erupt as one.",
            "A masked battery springs alive the instant the front piece moves away.",
            "I am the tactic where moving one piece unblocks a hidden attack from another piece behind it.",
          ],
          explanation: "A discovered attack—especially a discovered check—allows the moving piece to strike freely while the revealed piece forces a response.",
        }],
      },
      {
        number: 10,
        riddles: [{
          id: 'chess-10',
          answer: "Sacrifice",
          acceptedAliases: ["a sacrifice","queen sacrifice","exchange sacrifice"],
          clues: [
            "I throw my brightest treasure straight into the dragon's jaw, trading gold for open lines and shattering every law; the count of wood looks hopeless now, until the mate rings clear.",
            "Tal and Morphy built their legends on this daring art—giving up a queen or rook to tear a king apart.",
            "I am the deliberate surrender of a higher-value piece to gain a decisive tactical or positional advantage.",
          ],
          explanation: "A sacrifice trades material for tempo, king exposure, or an unstoppable mating attack.",
        }],
      },
    ],
  },
  {
    title: "The Grandmaster Endgame",
    levels: [
      {
        number: 11,
        riddles: [{
          id: 'chess-11',
          answer: "Zugzwang",
          acceptedAliases: ["zugzwang"],
          clues: [
            "My fortress stands unbroken if I could only pass my turn; yet every legal step I take makes my own defenses burn; to move is my undoing in this cruelest endgame curse.",
            "A German word for 'compulsion to move,' where having the turn is a fatal disadvantage.",
            "I am the endgame state where every legal move available to a player worsens their position.",
          ],
          explanation: "In zugzwang, a player would be completely safe if allowed to skip their turn, but being forced to move collapses their defense.",
        }],
      },
      {
        number: 12,
        riddles: [{
          id: 'chess-12',
          answer: "Stalemate",
          acceptedAliases: ["a stalemate"],
          clues: [
            "Surrounded on all sixty-four, no legal step remains; yet not a single enemy blade aims straight at royal veins; a hopeless war ends half-and-half by mercy of the rules.",
            "The losing side prays for this trap when down a queen in the endgame, stealing a draw from defeat.",
            "I am the draw condition where the player to move is not in check but has zero legal moves.",
          ],
          explanation: "Stalemate immediately ends the game in a draw when the side to move has no legal moves and their king is not in check.",
        }],
      },
      {
        number: 13,
        riddles: [{
          id: 'chess-13',
          answer: "Promotion",
          acceptedAliases: ["pawn promotion","queening","underpromotion"],
          clues: [
            "Born lowest in the kingdom, I survived the bloody plain; I touch the far horizon and cast off my humble name; in one bright flash a queen is born—or sometimes a cunning steed.",
            "The ultimate endgame race: pushing a passed pawn to the eighth rank to transform it.",
            "I am the rule that upgrades a pawn into a queen, rook, bishop, or knight when it reaches the final rank.",
          ],
          explanation: "Promotion rewards a pawn that reaches the opposite end of the board with immediate transformation into a stronger piece.",
        }],
      },
      {
        number: 14,
        riddles: [{
          id: 'chess-14',
          answer: "Chess Clock",
          acceptedAliases: ["clock","flag fall","time trouble"],
          clues: [
            "Two silent twins sit side by side; strike one to wake the other; I never touch a single piece, yet slay many a master; when my tiny crimson flag drops down, the sharpest mind falls dead.",
            "Blitz, bullet, and classical battles all bow to my ticking countdown.",
            "I am the dual-timer device beside the board that tracks each player's remaining thinking time.",
          ],
          explanation: "A chess clock pairs two linked timers so pressing your button stops your countdown and starts your opponent's.",
        }],
      },
      {
        number: 15,
        riddles: [{
          id: 'chess-15',
          answer: "Checkmate",
          acceptedAliases: ["mate"],
          clues: [
            "From Persian 'the king is helpless,' I end the ancient war; no square to flee, no shield to raise, no blade to strike the foe; the board falls still and hands shake warm across the checkered field.",
            "Fool's, Scholar's, Smothered, or Back-Rank—every tactic builds toward this final blow.",
            "I am the winning condition in chess when the opponent's king is in check with no escape.",
          ],
          explanation: "Checkmate traps the enemy king under direct attack with no legal move to capture, block, or flee.",
        }],
      },
    ],
  },
];
