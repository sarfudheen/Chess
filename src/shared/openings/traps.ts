import type { OpeningSource } from './types'

// Short lessons on famous traps. Each one shows the bait, the greedy reply
// and the punishment, so the learner knows the trick from both sides.
export const TRAPS: OpeningSource[] = [
  {
    id: 'legal-mate',
    name: 'Légal’s Mate',
    eco: 'C41',
    side: 'w',
    family: 'Traps',
    summary:
      'Offer your queen on move five. If Black takes it, your bishop and knights mate the king in the centre.',
    goal: 'Play Nxe5 and meet ...Bxd1 with Bxf7+, then bring the other knight to d5 for mate.',
    nextPlan:
      'Next: when Black meets the Philidor with 3...Bg4, look for Nxe5 and the f7 sacrifice.',
    remember: 'A pinned knight is not a dead knight: Nxe5, Bxf7+, Nd5 is mate.',
    watch:
      'Nxe5 only works when the trap is set. If Black takes the knight with 5...dxe5 instead of the queen, take the bishop with 6.Qxg4 and you win a pawn.',
    steps: [
      {
        san: 'e4',
        title: 'Take the centre',
        why: 'The king pawn opens lines for the bishop and queen and claims the middle.',
      },
      {
        san: 'e5',
        title: 'Black mirrors you',
        why: 'Black stakes the same central claim, so the fight for the centre starts at once.',
      },
      {
        san: 'Nf3',
        title: 'Attack e5',
        why: 'The knight hits e5 and frees f1 for the bishop, so castling comes sooner.',
      },
      {
        san: 'd6',
        title: 'The Philidor defence',
        why: 'Black defends e5 with the d-pawn and opens a path for the c8 bishop.',
      },
      {
        san: 'Bc4',
        title: 'Aim at f7',
        why: 'The bishop points at f7, the weakest square near Black’s king.',
      },
      {
        san: 'Bg4',
        title: 'Black pins your knight',
        why: 'The bishop pins the knight on f3 to your queen on d1, so the knight looks frozen in place.',
      },
      {
        san: 'Nc3',
        title: 'Bring the other knight',
        why: 'You ignore the pin and add a knight toward the centre. The queen was bait all along.',
      },
      {
        san: 'g6',
        title: 'Black loosens the kingside',
        why: 'The pawn leaves the dark squares f6 and h6 without pawn cover, and it does not stop the threat on f7.',
      },
      {
        san: 'Nxe5',
        title: 'The queen sacrifice',
        why: 'The knight takes e5 and aims at f7, inviting Black to take your queen on d1.',
        replies: [
          { san: 'dxe5', note: 'Declines the queen; takes the knight.', answer: 'Qxg4' },
        ],
      },
      {
        san: 'Bxd1',
        title: 'Black takes the bait',
        why: 'The queen looks free, but the bishop leaves g4 and the black king is stuck in the centre.',
      },
      {
        san: 'Bxf7+',
        title: 'Check at last',
        why: 'The bishop takes f7 with check and forces the king to step into the open.',
      },
      {
        san: 'Ke7',
        title: 'The only square',
        why: 'The king moves to e7 because the other squares are covered or blocked.',
      },
      {
        san: 'Nd5#',
        title: 'Légal’s mate',
        why: 'The knight from c3 lands on d5 and gives mate. The bishop on f7 guards e8 and e6, the knight on e5 guards d7 and f7, and the new knight guards f6.',
      },
    ],
  },
  {
    id: 'blackburne-shilling',
    name: 'Blackburne Shilling Gambit',
    eco: 'C50',
    side: 'b',
    family: 'Traps',
    summary:
      'Black offers a pawn with 3...Nd4 so that the greedy 4.Nxe5 runs into a queen check and a knight mate.',
    goal: 'Play 3...Nd4, answer 4.Nxe5 with 4...Qg5, then use the open e-file and the d4 knight to mate on f3.',
    nextPlan:
      'Next: when White declines the pawn, play a normal Open Game and develop the knights first.',
    remember: '3...Nd4! Qg5! Qxg2! Qxe4+! Nf3#: the Shilling Gambit is a mate, not a pawn offer.',
    watch:
      'If White plays quietly with 4.Nc3 or 4.d3, the game stays level. The trap only works if White takes e5.',
    steps: [
      {
        san: 'e4',
        title: 'White takes the centre',
        why: 'White claims the middle and opens lines for the bishop and queen.',
      },
      {
        san: 'e5',
        title: 'Black mirrors',
        why: 'Black claims the same central squares and frees the f8 bishop.',
      },
      {
        san: 'Nf3',
        title: 'White attacks e5',
        why: 'The knight hits e5 and prepares to develop the bishop to c4.',
      },
      {
        san: 'Nc6',
        title: 'Black defends e5',
        why: 'The knight guards e5 and develops at the same time.',
      },
      {
        san: 'Bc4',
        title: 'White aims at f7',
        why: 'The bishop points at f7 and sets up the classic Italian attack.',
      },
      {
        san: 'Nd4',
        title: 'The Shilling Gambit',
        why: 'Black offers the e5 pawn to lure the white knight away from f3. A known trap.',
        replies: [
          { san: 'Nxd4', note: 'Trades the knight off.', answer: 'exd4' },
          { san: 'Nc3', note: 'Declines the pawn; develops.', answer: 'Nxf3+' },
          { san: 'd3', note: 'Declines the pawn; holds e4.', answer: 'Nxf3+' },
        ],
      },
      {
        san: 'Nxe5',
        title: 'White takes the bait',
        why: 'The pawn looks free, but the knight leaves f3 and abandons the kingside.',
      },
      {
        san: 'Qg5',
        title: 'Double attack',
        why: 'The queen attacks g2 and the knight on e5 at the same time, so White must choose.',
      },
      {
        san: 'Nxf7',
        title: 'White grabs more',
        why: 'The knight takes f7 and hits the queen, but Black has seen this trick before.',
      },
      {
        san: 'Qxg2',
        title: 'The queen arrives',
        why: 'The queen takes g2 and threatens both the rook on h1 and a check on e4.',
      },
      {
        san: 'Rf1',
        title: 'White saves the rook',
        why: 'The rook moves to f1 to escape, but the centre is about to open with check.',
      },
      {
        san: 'Qxe4+',
        title: 'Check on the e-file',
        why: 'The queen takes e4 with check, so White must answer the check at once.',
      },
      {
        san: 'Be2',
        title: 'White blocks the check',
        why: 'The bishop blocks on e2, but now it is pinned to the king and cannot move.',
      },
      {
        san: 'Nf3#',
        title: 'Knight mate',
        why: 'The knight from d4 lands on f3 with mate. The pinned bishop cannot take it, and the king is boxed in by its own pieces.',
      },
    ],
  },
  {
    id: 'noahs-ark',
    name: 'Noah’s Ark Trap',
    eco: 'C78',
    side: 'b',
    family: 'Traps',
    summary:
      'Black builds a pawn wall on the queenside with ...b5 and ...c5, and the white bishop on b3 has no way home.',
    goal: 'Play ...b5 to push the bishop to b3, then ...c5 when the queen takes on d4. If the queen moves without check, ...c4 traps the bishop.',
    nextPlan:
      'Next: if White skips d4 and castles, play ...Be7, ...O-O and then ...Bg4.',
    remember: 'The b-pawn and c-pawn can trap the bishop on b3: ...b5, ...Nxd4, ...exd4, ...c5, then ...c4.',
    watch:
      'Do not play ...c5 too early. The trap needs the white queen on d4 and the bishop on b3 first.',
    steps: [
      {
        san: 'e4',
        title: 'White takes the centre',
        why: 'White claims the middle and opens lines for the pieces.',
      },
      {
        san: 'e5',
        title: 'Black mirrors',
        why: 'Black claims the same central squares and frees the f8 bishop.',
      },
      {
        san: 'Nf3',
        title: 'White attacks e5',
        why: 'The knight hits e5 and prepares to develop the bishop.',
      },
      {
        san: 'Nc6',
        title: 'Black defends e5',
        why: 'The knight guards e5 and develops at the same time.',
      },
      {
        san: 'Bb5',
        title: 'The Ruy Lopez',
        why: 'White pressures the knight that guards e5 and prepares to castle.',
      },
      {
        san: 'a6',
        title: 'Black asks the bishop to move',
        why: 'The pawn attacks the bishop and gives it a choice of retreat squares.',
      },
      {
        san: 'Ba4',
        title: 'White keeps the bishop active',
        why: 'The bishop moves to a4 and stays aimed at the c6 knight.',
      },
      {
        san: 'd6',
        title: 'A solid defence',
        why: 'Black supports e5 with the d-pawn and prepares to expand with ...b5.',
        replies: [
          { san: 'Bxc6+', note: 'Gives up the bishop before ...b5.', answer: 'bxc6' },
        ],
      },
      {
        san: 'd4',
        title: 'White opens the centre',
        why: 'White takes the centre, but ...b5 will push the bishop back to b3.',
      },
      {
        san: 'b5',
        title: 'The trap starts',
        why: 'The b-pawn attacks the bishop and gains space on the queenside.',
      },
      {
        san: 'Bb3',
        title: 'The bishop retreats',
        why: 'The bishop steps back to b3, where the black pawns will soon shut it in.',
      },
      {
        san: 'Nxd4',
        title: 'Black takes on d4',
        why: 'The knight grabs the d4 pawn and dares White to take it back.',
      },
      {
        san: 'Nxd4',
        title: 'White accepts',
        why: 'The knight takes d4, but the black e5 pawn can take it back.',
      },
      {
        san: 'exd4',
        title: 'Black recaptures',
        why: 'The e5 pawn takes d4 and leaves a tempting pawn in front of the white queen.',
        replies: [
          { san: 'Bd5', note: 'Saves the bishop; declines the pawn.', answer: 'Rb8' },
        ],
      },
      {
        san: 'Qxd4',
        title: 'The queen takes the pawn',
        why: 'White grabs the pawn, but ...c5 will attack the queen, and ...c4 will shut in the bishop on b3.',
      },
      {
        san: 'c5',
        title: 'Noah’s Ark',
        why: 'The c-pawn attacks the queen on d4. If the queen moves without check, ...c4 traps the bishop on b3: the b5 pawn covers a4 and c4, and White’s own pawns block a2 and c2.',
      },
    ],
  },
  {
    id: 'lasker-trap',
    name: 'Lasker Trap',
    eco: 'D08',
    side: 'b',
    family: 'Traps',
    summary:
      'The Albin Counter-gambit hides an underpromotion: a pawn becomes a knight with check, and ...Bg4+ then wins the queen on d1.',
    goal: 'Play the Albin with ...e5 and ...d4, answer 4.e3 with ...Bb4+, meet Bxb4 with ...exf2+ and ...fxg1=N+, then play ...Bg4+ to win the queen on d1.',
    nextPlan:
      'Next: if White plays 4.Nf3 or 4.a3 instead of 4.e3, develop normally and use the d4 pawn for space.',
    remember: 'The d4 pawn is a battering ram: ...Bb4+, ...dxe3, ...exf2+, ...fxg1=N+! Then ...Bg4+ wins the queen.',
    watch:
      'After 7.Ke2, the underpromotion to a knight is the only promotion that gives check. If White takes it with 8.Rxg1, ...Bg4+ wins the queen on d1.',
    steps: [
      {
        san: 'd4',
        title: 'White takes the centre',
        why: 'White claims the middle with the queen pawn and prepares to build a big centre.',
      },
      {
        san: 'd5',
        title: 'Black mirrors',
        why: 'Black stakes the same central claim and keeps the position balanced.',
      },
      {
        san: 'c4',
        title: 'The Queen’s Gambit',
        why: 'White offers a pawn to pull the d-pawn away from the centre.',
      },
      {
        san: 'e5',
        title: 'The Albin Counter-gambit',
        why: 'Black ignores the offered pawn and gives one back to gain fast development and a passed pawn.',
      },
      {
        san: 'dxe5',
        title: 'White accepts',
        why: 'White takes the pawn, but Black now gets a cramping pawn on d4.',
      },
      {
        san: 'd4',
        title: 'The passed pawn advances',
        why: 'The d-pawn marches to d4 and takes space in the middle of the board.',
        replies: [
          { san: 'Nf3', note: 'Declines 4.e3 and develops.', answer: 'Nc6' },
        ],
      },
      {
        san: 'e3',
        title: 'White attacks the pawn',
        why: 'The e-pawn attacks d4 and opens the f1 bishop’s diagonal, but it walks into the trap.',
      },
      {
        san: 'Bb4+',
        title: 'Check on the diagonal',
        why: 'The bishop checks along the b4-e1 diagonal, so White must block or move the king.',
      },
      {
        san: 'Bd2',
        title: 'White blocks the check',
        why: 'The bishop blocks on d2, where the d4 pawn can attack it at once.',
      },
      {
        san: 'dxe3',
        title: 'The pawn takes e3',
        why: 'Black takes the e3 pawn and forks the bishop on d2 and the f2 pawn.',
        replies: [
          { san: 'fxe3', note: 'The safe recapture.', answer: 'Qh4+' },
        ],
      },
      {
        san: 'Bxb4',
        title: 'White takes the bishop',
        why: 'White grabs the bishop, but 6.fxe3 was the safe move, and the f2 pawn now falls with check.',
      },
      {
        san: 'exf2+',
        title: 'Check on f2',
        why: 'The pawn takes f2 with check, and the white king must move.',
        replies: [{ san: 'Kxf2', note: 'Grabs the pawn.', answer: 'Qxd1' }],
      },
      {
        san: 'Ke2',
        title: 'The king steps out',
        why: 'The king goes to e2 to leave the check. 7.Kxf2 would lose the queen to ...Qxd1, so Black has one more surprise.',
      },
      {
        san: 'fxg1=N+',
        title: 'Underpromotion with check',
        why: 'The pawn takes the knight on g1 and becomes a knight. Only the knight gives check to the king on e2.',
        replies: [{ san: 'Ke1', note: 'Runs with the king.', answer: 'Qh4+' }],
      },
      {
        san: 'Rxg1',
        title: 'White takes the knight',
        why: 'The rook captures the new knight, but ...Bg4+ now checks the king and wins the queen on d1.',
      },
      {
        san: 'Bg4+',
        title: 'The bishop checks',
        why: 'The bishop checks the king on e2. The queen on d1 stands behind the king on the same diagonal, so after the king moves, ...Bxd1 wins the queen.',
      },
    ],
  },
  {
    id: 'caro-smothered-mate',
    name: 'Caro-Kann Smothered Mate',
    eco: 'B10',
    side: 'w',
    family: 'Traps',
    summary:
      'Black’s own pieces cover every square around the king. One knight jump to d6 is mate.',
    goal: 'Play 5.Qe2 and answer 5...Ngf6 with 6.Nd6#. The knight checks, and Black’s queen, bishop, knight and pawn block every escape.',
    nextPlan:
      'Next: if Black does not take on e4, play e5 and use the space to attack the kingside.',
    remember: '5.Qe2! wins when Black plays 5...Ngf6??: 6.Nd6 is a smothered mate.',
    watch:
      '5.Qe2 is only a trap. If Black avoids ...Ngf6, develop the bishop and castle.',
    steps: [
      {
        san: 'e4',
        title: 'White takes the centre',
        why: 'The king pawn claims the middle and opens lines for the bishop and queen.',
      },
      {
        san: 'c6',
        title: 'The Caro-Kann',
        why: 'Black prepares ...d5 and supports the centre with a pawn, not a piece.',
      },
      {
        san: 'd4',
        title: 'A big centre',
        why: 'Two pawns in the middle give White space and free both bishops.',
      },
      {
        san: 'd5',
        title: 'Black strikes at e4',
        why: 'The d-pawn attacks the e4 pawn and challenges the centre at once.',
      },
      {
        san: 'Nc3',
        title: 'Defend e4',
        why: 'The knight guards e4 and develops toward the centre.',
      },
      {
        san: 'dxe4',
        title: 'Black takes',
        why: 'Black wins a pawn and opens the position, but the e-file and the c8 bishop feel it.',
      },
      {
        san: 'Nxe4',
        title: 'White recaptures',
        why: 'The knight takes e4 and sits in the middle, with ideas on c5, d6 and f6.',
      },
      {
        san: 'Nd7',
        title: 'Black develops',
        why: 'The knight guards e5 and prepares ...Ngf6, a natural move that loses here.',
      },
      {
        san: 'Qe2',
        title: 'The quiet trap',
        why: 'The queen supports the d6 jump and keeps the knight on e4 ready to land there. Black must not fill f8 and d7 with pieces and still play ...Ngf6.',
      },
      {
        san: 'Ngf6',
        title: 'Black takes the bait',
        why: 'The knight attacks the queen, but it also blocks f8 and leaves the king with no exit square.',
      },
      {
        san: 'Nd6#',
        title: 'Smothered mate',
        why: 'The knight checks from d6. The queen on d8, the knight on d7, the pawn on e7 and the bishop on f8 block every square, and the knight covers f7. Mate.',
      },
    ],
  },
  {
    id: 'elephant-trap',
    name: 'Elephant Trap',
    eco: 'D35',
    side: 'b',
    family: 'Traps',
    summary:
      'White grabs a pawn on d5 and then the queen on d8. Black wins a whole knight with two checks.',
    goal: 'Meet 6.Nxd5 with 6...Nxd5, and meet 7.Bxd8 with 7...Bb4+. After 8.Qd2 Bxd2+ and 9.Kxd2, take the bishop on d8.',
    nextPlan:
      'Next: if White declines with 7.Bxf6, recapture with the knight and play a normal Exchange Queen’s Gambit.',
    remember: '7.Bxd8 looks winning, but 7...Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8 leaves White a knight down.',
    watch:
      'The trap needs the white knight on d5. If White plays 6.e3 or 6.Nf3, just finish development.',
    steps: [
      {
        san: 'd4',
        title: 'White takes the centre',
        why: 'White claims the middle with the queen pawn and builds a big centre.',
      },
      {
        san: 'd5',
        title: 'Black mirrors',
        why: 'Black stakes the same central square and keeps the game balanced.',
      },
      {
        san: 'c4',
        title: 'The Queen’s Gambit',
        why: 'White offers the c-pawn to pull the d5 pawn away from the middle.',
      },
      {
        san: 'e6',
        title: 'A solid defence',
        why: 'The e-pawn supports d5 and opens a path for the f8 bishop.',
      },
      {
        san: 'Nc3',
        title: 'White adds pressure',
        why: 'The knight guards e4 and supports the c-pawn push.',
      },
      {
        san: 'Nf6',
        title: 'Black develops',
        why: 'The knight covers e4 and helps hold the centre.',
      },
      {
        san: 'Bg5',
        title: 'The pin',
        why: 'The bishop eyes the d8 queen through the f6 knight, but the pin is not real.',
      },
      {
        san: 'Nbd7',
        title: 'Black guards d5',
        why: 'The second knight supports the centre and keeps the queen on d8 protected.',
      },
      {
        san: 'cxd5',
        title: 'White trades',
        why: 'White takes the pawn and opens the c-file for the rook.',
      },
      {
        san: 'exd5',
        title: 'Black recaptures',
        why: 'The pawn takes back and opens the e-file and the c8 bishop.',
      },
      {
        san: 'Nxd5',
        title: 'White grabs the pawn',
        why: 'The knight takes the free-looking pawn, but it has no square to retreat to.',
      },
      {
        san: 'Nxd5',
        title: 'Black takes the knight',
        why: 'The f6 knight takes d5 and wins the greedy knight.',
      },
      {
        san: 'Bxd8',
        title: 'White takes the queen',
        why: 'The bishop takes the queen and White thinks the game is won.',
      },
      {
        san: 'Bb4+',
        title: 'Check first',
        why: 'The bishop checks on b4 and buys the time to take the white queen.',
      },
      {
        san: 'Qd2',
        title: 'White blocks',
        why: 'The queen must block on d2, right in front of the bishop.',
      },
      {
        san: 'Bxd2+',
        title: 'The bishop takes the queen',
        why: 'Black wins the white queen with check, so White must take back first.',
      },
      {
        san: 'Kxd2',
        title: 'White recaptures',
        why: 'The king takes the bishop, but the white bishop on d8 is still loose.',
      },
      {
        san: 'Kxd8',
        title: 'A knight for a queen?',
        why: 'The king takes the bishop. Both queens are gone, but White has lost a knight and a bishop for a bishop: Black is a piece up.',
      },
    ],
  },
  {
    id: 'matovinsky-gambit',
    name: 'Matovinsky Gambit',
    eco: 'B00',
    side: 'w',
    family: 'Traps',
    summary:
      'White gives the queen away. A discovered check and the bishop on g6 mate the black king.',
    goal: 'Play 4.exf5 and 5.Qh5+. Meet 5...g6 with 6.fxg6, meet 6...Nf6 with 7.gxh7+ and, after 7...Nxh5, mate with 8.Bg6#.',
    nextPlan:
      'Next: if Black does not play 3...f5, develop normally with Nf3, O-O and Re1.',
    remember: 'The queen is bait: 7.gxh7+ opens the diagonal, 7...Nxh5 takes her, and 8.Bg6 is mate.',
    watch:
      'The mate needs the f7 pawn gone and the white bishop on d3. If Black keeps f7, the same idea only wins a pawn.',
    steps: [
      {
        san: 'e4',
        title: 'White takes the centre',
        why: 'The king pawn claims the middle and opens lines for the queen and bishop.',
      },
      {
        san: 'b6',
        title: 'Owen’s defence',
        why: 'Black prepares to develop the bishop to b7 and fight for e4.',
      },
      {
        san: 'd4',
        title: 'A big centre',
        why: 'Two pawns in the middle give White space and free both bishops.',
      },
      {
        san: 'Bb7',
        title: 'The bishop eyes e4',
        why: 'The long diagonal points at the e4 pawn and the white king’s side.',
      },
      {
        san: 'Bd3',
        title: 'Aim at h7',
        why: 'The bishop points at h7 and defends e4 at the same time.',
      },
      {
        san: 'f5',
        title: 'Black attacks e4',
        why: 'The pawn hits e4, but it leaves f7 open and weakens the e8-h5 diagonal.',
      },
      {
        san: 'exf5',
        title: 'White takes',
        why: 'The pawn takes f5 and opens the e-file, but the real target is h7.',
      },
      {
        san: 'Bxg2',
        title: 'Black grabs material',
        why: 'The bishop takes g2 and hits the rook on h1, but it is far from the king.',
      },
      {
        san: 'Qh5+',
        title: 'Check on the diagonal',
        why: 'The queen checks along e8-h5. Black must block or move the king.',
      },
      {
        san: 'g6',
        title: 'The only block',
        why: 'The pawn blocks the check and attacks the queen, but it opens the h-file.',
      },
      {
        san: 'fxg6',
        title: 'The pawn takes the block',
        why: 'The pawn takes g6 and eyes f7, so Black must deal with the queen at once.',
      },
      {
        san: 'Nf6',
        title: 'Black attacks the queen',
        why: 'The knight hits h5 and frees the g8 square, but it cannot save the king.',
      },
      {
        san: 'gxh7+',
        title: 'Discovered check',
        why: 'The pawn takes h7 and opens the h5-e8 diagonal, so the queen now checks the king.',
      },
      {
        san: 'Nxh5',
        title: 'Black takes the queen',
        why: 'The knight takes the queen, but it leaves f7 and the bishop on d3 has a clear path.',
      },
      {
        san: 'Bg6#',
        title: 'Bishop mate',
        why: 'The bishop lands on g6 and checks along f7 to e8. The queen on d8, the bishop on f8 and the pawns on d7 and e7 block every square, and f7 is covered. Mate.',
      },
    ],
  },
]
