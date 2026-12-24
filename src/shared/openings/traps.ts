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
]
