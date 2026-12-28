import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['wax', 'wayne'],
    start: {
      kind: 'alliance',
      text: 'Partners since the Roughs. One of them has a plan, the other one has a hat.',
    },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Partners since the Roughs. One of them has a plan, the other one has a hat.',
      },
      { book: 2, kind: 'alliance', text: 'Wayne goes after Wax when Wax stops being careful.' },
      { book: 4, kind: 'alliance', text: 'Wayne pushes Wax off the ship and stays there.' },
    ],
  },
  {
    between: ['wax', 'marasi'],
    start: {
      kind: 'alliance',
      text: 'Marasi has read about all his cases, and blushes when Wax speaks to her.',
    },
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Marasi has read about all his cases. Wax teaches her what the books leave out, and turns down the rest, kindly.',
      },
      { book: 2, kind: 'alliance', text: 'They work well together, now that nobody is blushing.' },
      { book: 4, kind: 'alliance', text: 'Marasi leads her own cases, and Wax comes when she calls.' },
    ],
  },
  {
    between: ['wax', 'steris'],
    start: { kind: 'love', text: 'A contract, with clauses. Neither of them has mentioned love.' },
    stages: [
      { book: 1, kind: 'love', text: 'A contract, with clauses. It is signed before the first kiss.' },
      { book: 2, kind: 'love', text: 'Steris stays beside Wax while he mourns another woman.' },
      {
        book: 3,
        kind: 'love',
        text: 'Wax tells Steris that he loves her, and he is as surprised as she is.',
      },
      { book: 4, kind: 'love', text: 'Two children, one timetable, and a great deal of joy.' },
    ],
  },
  {
    between: ['wax', 'ranette'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Ranette keeps his guns better than Wax keeps his promises to visit.',
      },
    ],
  },
  {
    between: ['wax', 'lord-harms'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'They need each other: one has debts and a name, the other has money and a daughter.',
      },
    ],
  },
  {
    between: ['wax', 'tillaume'],
    start: { kind: 'alliance', text: 'The butler of his house, and one of the few who came with it.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The butler of the house serves tea to his master, and then tries to kill him.',
      },
    ],
  },
  {
    between: ['wax', 'vwafendal'],
    start: { kind: 'family', text: 'Wax is her grandson, who left the Village and came back with a badge.' },
    stages: [
      {
        book: 2,
        kind: 'family',
        text: 'Wax is her grandson, who left the Village and came back with a badge.',
      },
    ],
  },
  {
    between: ['wax', 'max'],
    start: { kind: 'family', text: 'Father and son.' },
    stages: [
      {
        book: 4,
        kind: 'family',
        text: 'Max is his son, who can already hit a target that he should not be aiming at.',
      },
    ],
  },
  {
    between: ['wax', 'little-tindwyl'],
    start: { kind: 'family', text: 'Father and daughter.' },
    stages: [{ book: 4, kind: 'family', text: 'Wax sings to her badly.' }],
  },
  {
    between: ['wax', 'paalm'],
    start: { kind: 'love', text: 'The two hunt criminals together, and love each other.' },
    stages: [
      { book: 1, kind: 'love', text: 'Wax loved her, and he fired the shot.' },
      {
        book: 2,
        kind: 'conflict',
        text: 'Wax hunts a killer and finds Lessie under her face. He loses her a second time.',
      },
    ],
  },
  {
    between: ['wax', 'aradel'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'An honest constable and a lord with a badge, on the same side of a riot.',
      },
      { book: 3, kind: 'alliance', text: 'Governor Aradel sends Wax where he cannot go himself.' },
    ],
  },
  {
    between: ['wax', 'brettin'],
    start: { kind: 'conflict', text: 'Brettin does not want a lord on his crime scene.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Brettin does not want a lord on his crime scene.' }],
  },
  {
    between: ['wax', 'innate'],
    stages: [{ book: 2, kind: 'alliance', text: 'Wax has to protect a man whom he would like to arrest.' }],
  },
  {
    between: ['wax', 'hoid'],
    start: { kind: 'alliance', text: 'Wax hired him without asking many questions.' },
    stages: [
      { book: 2, kind: 'alliance', text: 'Wax hired Hoid without asking many questions.' },
      { book: 3, kind: 'alliance', text: 'Wax gives a beggar a note, and gets a mystery as change.' },
      { book: 4, kind: 'alliance', text: 'Wax still has no idea who drives his car.' },
    ],
  },
  {
    between: ['wax', 'bloody-tan'],
    start: { kind: 'conflict', text: 'Wax has followed this murderer for days, across half of the Roughs.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Wax follows Tan into a church, and nothing is the same after that.',
      },
    ],
  },
  {
    between: ['wax', 'miles'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'They wore the same badge once. Now they talk through gun barrels.',
      },
    ],
  },
  {
    between: ['wax', 'tarson'],
    stages: [{ book: 1, kind: 'conflict', text: 'A bullet, a wall and the right angle.' }],
  },
  {
    between: ['wax', 'edwarn'],
    start: {
      kind: 'family',
      text: 'Edwarn was his uncle and his predecessor. Wax has inherited the title, and the debts.',
    },
    stages: [
      { book: 1, kind: 'family', text: 'Edwarn, his uncle, dead in an accident, sends his regards.' },
      { book: 2, kind: 'conflict', text: 'A truce that nobody intends to keep.' },
      {
        book: 3,
        kind: 'conflict',
        text: 'Wax takes his uncle home in chains, to a cell that is not safe enough.',
      },
    ],
  },
  {
    between: ['wax', 'telsin'],
    start: { kind: 'family', text: 'Brother and sister. Wax has been told that she is alive.' },
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'Wax comes to save his sister. She shoots him and leaves him in a pit.',
      },
      { book: 4, kind: 'conflict', text: 'A brother and a sister, two gods, one bomb.' },
    ],
  },
  {
    between: ['wax', 'kelesina'],
    stages: [{ book: 3, kind: 'conflict', text: 'Kelesina is murdered so that Wax can be accused.' }],
  },
  {
    between: ['wax', 'melaan'],
    stages: [
      { book: 2, kind: 'alliance', text: 'MeLaan saves Wax from an ambush, and introduces herself later.' },
    ],
  },
  {
    between: ['wax', 'tensoon'],
    stages: [
      { book: 2, kind: 'alliance', text: 'An immortal in the shape of a dog shows him how a kandra thinks.' },
    ],
  },
  {
    between: ['wax', 'vendell'],
    start: { kind: 'alliance', text: 'VenDell has a mission for Wax, and photographs to convince him.' },
    stages: [
      { book: 3, kind: 'alliance', text: 'Wax says no to VenDell, then he sees the photograph.' },
      { book: 4, kind: 'alliance', text: 'A present for the laboratory.' },
    ],
  },
  {
    between: ['wax', 'allik'],
    stages: [{ book: 3, kind: 'alliance', text: "Wax's steel makes Allik's ship fly." }],
  },
  {
    between: ['wax', 'khriss'],
    stages: [{ book: 3, kind: 'alliance', text: 'One dance, and a hundred questions.' }],
  },
  {
    between: ['wax', 'sazed'],
    start: {
      kind: 'mentor',
      text: 'Wax wears an earring to pray to Harmony, and does not expect an answer.',
    },
    stages: [
      { book: 1, kind: 'mentor', text: 'Wax prays with an earring, and does not expect an answer.' },
      {
        book: 2,
        kind: 'conflict',
        text: 'The answer comes, and it hides the only thing that he needed to know.',
      },
      { book: 3, kind: 'alliance', text: 'They talk between life and death, and Wax chooses to go back.' },
      { book: 4, kind: 'alliance', text: 'Wax is the sword of a god who cannot strike.' },
    ],
  },
  {
    between: ['wayne', 'marasi'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Wayne teases Marasi, and saves her a seat.' },
      { book: 4, kind: 'alliance', text: 'They are partners in the constables, and she writes the reports.' },
    ],
  },
  {
    between: ['wayne', 'steris'],
    start: { kind: 'conflict', text: 'Wayne has decided that Steris is not good enough for Wax.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'Wayne has decided that Steris is not good enough for Wax.' },
      {
        book: 3,
        kind: 'alliance',
        text: 'Steris turns out to be odder than Wayne is. That changes everything.',
      },
      { book: 4, kind: 'family', text: 'Steris cries for Wayne as one cries for a brother.' },
    ],
  },
  {
    between: ['wayne', 'ranette'],
    stages: [
      { book: 1, kind: 'love', text: 'Wayne loves Ranette. She has a shotgun, and prefers women.' },
      { book: 4, kind: 'alliance', text: 'Wayne finally lets it go, and says so.' },
    ],
  },
  {
    between: ['wayne', 'allriandre'],
    start: {
      kind: 'conflict',
      text: 'Every month Wayne brings her money, and stands there while she hates him.',
    },
    stages: [
      {
        book: 2,
        kind: 'conflict',
        text: 'Wayne killed her father. He brings money, and stands there while Allriandre hates him.',
      },
      { book: 4, kind: 'alliance', text: "Wayne's last gift comes without a visit." },
    ],
  },
  {
    between: ['wayne', 'sophi'],
    stages: [
      { book: 2, kind: 'alliance', text: 'Wayne is the only one in the hall who stays to listen.' },
      {
        book: 4,
        kind: 'alliance',
        text: 'Sophi has made Wayne rich, and he does not know what to do about it.',
      },
    ],
  },
  {
    between: ['wayne', 'melaan'],
    stages: [
      { book: 3, kind: 'love', text: 'Two people who wear other people, and like what is under it.' },
      { book: 4, kind: 'love', text: 'MeLaan says goodbye in person. Wayne says that it is all right.' },
    ],
  },
  {
    between: ['wayne', 'hoid'],
    stages: [{ book: 2, kind: 'alliance', text: 'Wayne rides on the roof, with a colleague in the arts.' }],
  },
  {
    between: ['wayne', 'max'],
    start: { kind: 'family', text: 'Wayne is the uncle whom no parent would choose.' },
    stages: [{ book: 4, kind: 'family', text: 'Wayne is the uncle whom no parent would choose.' }],
  },
  {
    between: ['wayne', 'miles'],
    stages: [{ book: 1, kind: 'conflict', text: 'Two men who heal, and only one of them who laughs.' }],
  },
  {
    between: ['wayne', 'telsin'],
    stages: [{ book: 3, kind: 'conflict', text: 'Wayne thinks he has killed Telsin. He counted wrong.' }],
  },
  {
    between: ['wayne', 'dumad'],
    stages: [
      { book: 4, kind: 'conflict', text: 'Dumad was given the same gifts as Wayne, and none of the jokes.' },
    ],
  },
  {
    between: ['wayne', 'reddi'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'Reddi is his commander now, and has stopped counting the missing hats.',
      },
    ],
  },
  {
    between: ['wayne', 'tillaume'],
    stages: [{ book: 1, kind: 'conflict', text: 'Wayne notices that something is wrong with the tea.' }],
  },
  {
    between: ['marasi', 'steris'],
    start: { kind: 'family', text: 'The world is told that they are cousins.' },
    stages: [
      { book: 1, kind: 'family', text: 'Half-sisters. The world says cousins.' },
      {
        book: 3,
        kind: 'family',
        text: 'They finally talk to each other without a third person in the room.',
      },
    ],
  },
  {
    between: ['marasi', 'lord-harms'],
    start: { kind: 'family', text: 'Lord Harms pays for her studies, and does not say why in public.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Lord Harms pays for her studies, and does not say in public that Marasi is his daughter.',
      },
    ],
  },
  {
    between: ['marasi', 'marsh'],
    stages: [{ book: 1, kind: 'alliance', text: 'Death gives her a book, and expects her to read it.' }],
  },
  {
    between: ['marasi', 'aradel'],
    start: { kind: 'mentor', text: 'Aradel took Marasi on because she was the best one.' },
    stages: [{ book: 2, kind: 'mentor', text: 'Aradel took Marasi on because she was the best one.' }],
  },
  {
    between: ['marasi', 'reddi'],
    start: { kind: 'conflict', text: 'Reddi thinks that Marasi stole his place.' },
    stages: [
      { book: 2, kind: 'conflict', text: 'Reddi thinks that Marasi stole his place.' },
      {
        book: 4,
        kind: 'alliance',
        text: 'Reddi sends Marasi on the difficult cases, because he trusts her.',
      },
    ],
  },
  {
    between: ['marasi', 'miles'],
    stages: [{ book: 1, kind: 'conflict', text: 'Marasi slows time around Miles for as long as it takes.' }],
  },
  {
    between: ['marasi', 'tarson'],
    stages: [{ book: 1, kind: 'conflict', text: 'Tarson uses Marasi as a shield, twice.' }],
  },
  {
    between: ['marasi', 'innate'],
    stages: [{ book: 2, kind: 'conflict', text: 'Marasi finds his thefts in the statistics.' }],
  },
  {
    between: ['marasi', 'melaan'],
    stages: [{ book: 2, kind: 'alliance', text: 'The two of them give a dead governor one last speech.' }],
  },
  {
    between: ['marasi', 'reluur'],
    stages: [
      { book: 3, kind: 'alliance', text: 'Marasi promises to bring back the piece that ReLuur lost.' },
    ],
  },
  {
    between: ['marasi', 'vendell'],
    stages: [{ book: 3, kind: 'alliance', text: 'VenDell asks the right person, after Wax has said no.' }],
  },
  {
    between: ['marasi', 'allik'],
    stages: [
      { book: 3, kind: 'alliance', text: "Marasi opens Allik's cage, and he shares his chocolate." },
      { book: 4, kind: 'love', text: 'Allik bakes, Marasi investigates, and it works.' },
    ],
  },
  {
    between: ['marasi', 'kelsier'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'Kelsier offers Marasi the truth about everything, and she turns it down.',
      },
    ],
  },
  {
    between: ['marasi', 'shai'],
    stages: [{ book: 4, kind: 'alliance', text: 'A guide in the dark, who knows more than she admits.' }],
  },
  {
    between: ['marasi', 'twinsoul'],
    stages: [
      { book: 4, kind: 'alliance', text: 'TwinSoul invites Marasi to an adventure as if it were a dinner.' },
    ],
  },
  {
    between: ['marasi', 'cycle'],
    stages: [{ book: 4, kind: 'conflict', text: 'Marasi goes through him to close the door.' }],
  },
  {
    between: ['marasi', 'irich'],
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'Marasi walks through his laboratory, and sees what was done to the prisoners.',
      },
    ],
  },
  {
    between: ['steris', 'lord-harms'],
    start: { kind: 'family', text: 'Harms is her father. The contract was partly his idea.' },
    stages: [{ book: 1, kind: 'family', text: 'Steris has already forgiven her father, in writing.' }],
  },
  {
    between: ['steris', 'max'],
    start: { kind: 'family', text: 'Mother and son.' },
    stages: [{ book: 4, kind: 'family', text: 'Steris has a list for Max too. It is longer every year.' }],
  },
  {
    between: ['steris', 'little-tindwyl'],
    start: { kind: 'family', text: 'Mother and daughter.' },
    stages: [
      {
        book: 4,
        kind: 'family',
        text: 'Steris was prepared for everything except how much she would love her daughter.',
      },
    ],
  },
  {
    between: ['steris', 'miles'],
    stages: [{ book: 1, kind: 'conflict', text: "Miles's men take Steris from a wedding." }],
  },
  {
    between: ['steris', 'varlance'],
    stages: [
      {
        book: 4,
        kind: 'conflict',
        text: 'The governor does not want to evacuate the city. Steris has the plan ready in her bag.',
      },
    ],
  },
  {
    between: ['steris', 'adawathwyn'],
    stages: [{ book: 4, kind: 'alliance', text: 'Two women who understand what a good list can do.' }],
  },
  {
    between: ['paalm', 'bloody-tan'],
    stages: [{ book: 1, kind: 'conflict', text: 'Tan holds her in front of him when the shot is fired.' }],
  },
  {
    between: ['paalm', 'sazed'],
    stages: [
      { book: 2, kind: 'conflict', text: 'Paalm served Harmony, and then she tore him out of her own body.' },
    ],
  },
  {
    between: ['paalm', 'innate'],
    stages: [{ book: 2, kind: 'conflict', text: 'Paalm wears him for longer than anybody noticed.' }],
  },
  {
    between: ['paalm', 'winsting'],
    stages: [{ book: 2, kind: 'conflict', text: 'Winsting is the first one that Bleeder kills.' }],
  },
  {
    between: ['paalm', 'drim'],
    stages: [{ book: 2, kind: 'conflict', text: 'Paalm walks into the locked room that Drim is guarding.' }],
  },
  {
    between: ['paalm', 'idashwy'],
    stages: [{ book: 2, kind: 'conflict', text: "Paalm takes Idashwy's speed, with a spike." }],
  },
  {
    between: ['paalm', 'father-bin'],
    stages: [
      { book: 2, kind: 'conflict', text: 'Paalm kills the priest in the costume of the other church.' },
    ],
  },
  {
    between: ['paalm', 'tensoon'],
    stages: [
      { book: 2, kind: 'alliance', text: 'TenSoon knew Paalm for centuries, and has to explain her to Wax.' },
    ],
  },
  {
    between: ['paalm', 'edwarn'],
    stages: [{ book: 2, kind: 'alliance', text: 'The Set pays for her war, and does not understand it.' }],
  },
  {
    between: ['paalm', 'autonomy'],
    stages: [{ book: 2, kind: 'alliance', text: 'One of her spikes comes from very far away.' }],
  },
  {
    between: ['innate', 'winsting'],
    start: {
      kind: 'family',
      text: 'Brothers in politics: one has the votes, the other one has the price list.',
    },
    stages: [
      { book: 2, kind: 'family', text: 'One of them has the votes, the other one has the price list.' },
    ],
  },
  {
    between: ['innate', 'drim'],
    start: { kind: 'alliance', text: 'Drim would take a bullet for the governor.' },
    stages: [{ book: 2, kind: 'alliance', text: 'Drim guards a man who is no longer there.' }],
  },
  {
    between: ['aradel', 'innate'],
    stages: [{ book: 2, kind: 'conflict', text: 'Aradel arrests the governor in front of the whole city.' }],
  },
  {
    between: ['reddi', 'aradel'],
    start: { kind: 'alliance', text: 'Reddi would follow him anywhere.' },
    stages: [{ book: 2, kind: 'alliance', text: 'Reddi would follow Aradel anywhere, and does.' }],
  },
  {
    between: ['varlance', 'adawathwyn'],
    start: { kind: 'alliance', text: 'Varlance has the medals. Adawathwyn has the documents.' },
    stages: [{ book: 4, kind: 'alliance', text: 'Varlance has the medals. Adawathwyn has the documents.' }],
  },
  {
    between: ['miles', 'tarson'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'The leader who cannot die, and a man who is not afraid of anything else.',
      },
    ],
  },
  {
    between: ['miles', 'edwarn'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Mister Suit has money and trains. Miles has a hundred lives.' },
    ],
  },
  {
    between: ['miles', 'autonomy'],
    stages: [{ book: 1, kind: 'alliance', text: 'Miles dies with a promise about men of gold and red.' }],
  },
  {
    between: ['tillaume', 'edwarn'],
    stages: [{ book: 1, kind: 'alliance', text: 'Tillaume never stopped working for the old lord.' }],
  },
  {
    between: ['edwarn', 'telsin'],
    stages: [{ book: 3, kind: 'alliance', text: 'Edwarn thought that he was the one in charge.' }],
  },
  {
    between: ['edwarn', 'kelesina'],
    stages: [{ book: 3, kind: 'conflict', text: 'Edwarn has her killed, and is not even in the room.' }],
  },
  {
    between: ['edwarn', 'irich'],
    stages: [{ book: 3, kind: 'alliance', text: 'Edwarn pays for the laboratory.' }],
  },
  {
    between: ['edwarn', 'autonomy'],
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: 'The god of the red mist sends a servant with red eyes to close his mouth.',
      },
    ],
  },
  {
    between: ['telsin', 'autonomy'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'Telsin has a god inside her, for as long as it is convenient to the god.',
      },
    ],
  },
  {
    between: ['telsin', 'entrone'],
    stages: [{ book: 4, kind: 'alliance', text: 'The mayor opens every door for her.' }],
  },
  {
    between: ['telsin', 'cycle'],
    stages: [{ book: 4, kind: 'alliance', text: 'The Cycle guards what Telsin has built.' }],
  },
  {
    between: ['telsin', 'getruda'],
    stages: [{ book: 4, kind: 'alliance', text: 'Telsin keeps a better brother in uniform.' }],
  },
  { between: ['getruda', 'dumad'], stages: [{ book: 4, kind: 'alliance', text: 'A pair made to measure.' }] },
  {
    between: ['wax', 'getruda'],
    stages: [{ book: 4, kind: 'conflict', text: "Getruda has Wax's powers, and none of his reasons." }],
  },
  {
    between: ['melaan', 'tensoon'],
    stages: [
      { book: 2, kind: 'alliance', text: 'The first generations are not impressed by MeLaan. TenSoon is.' },
    ],
  },
  {
    between: ['melaan', 'sazed'],
    start: { kind: 'alliance', text: 'MeLaan serves Harmony, and tells him when he is wrong.' },
    stages: [
      { book: 2, kind: 'alliance', text: 'MeLaan serves Harmony, and tells him when he is wrong.' },
      { book: 4, kind: 'alliance', text: 'Harmony sends MeLaan where he cannot go.' },
    ],
  },
  {
    between: ['tensoon', 'sazed'],
    stages: [
      {
        book: 2,
        kind: 'alliance',
        text: 'TenSoon has guarded his people for Harmony since the world began again.',
      },
    ],
  },
  {
    between: ['vendell', 'reluur'],
    start: { kind: 'alliance', text: 'VenDell takes care of a friend who cannot find his words.' },
    stages: [
      { book: 3, kind: 'alliance', text: 'VenDell takes care of a friend who cannot find his words.' },
    ],
  },
  {
    between: ['vendell', 'sazed'],
    start: { kind: 'alliance', text: 'VenDell speaks for a god who is busy.' },
    stages: [{ book: 3, kind: 'alliance', text: 'VenDell speaks for a god who is busy.' }],
  },
  {
    between: ['marsh', 'sazed'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Ironeyes has walked for Harmony since the world began again.' },
      { book: 4, kind: 'alliance', text: 'They grow old together, in their own way.' },
    ],
  },
  {
    between: ['marsh', 'kelsier'],
    stages: [{ book: 4, kind: 'family', text: 'Two brothers, both of them called gods by somebody.' }],
  },
  {
    between: ['allik', 'jordis'],
    stages: [
      { book: 3, kind: 'alliance', text: 'Jordis is his captain, and leads what is left of his crew.' },
    ],
  },
  {
    between: ['allik', 'irich'],
    stages: [
      {
        book: 3,
        kind: 'conflict',
        text: "Irich kept Allik's people in cages, to see how the masks came off.",
      },
    ],
  },
  {
    between: ['allik', 'kelsier'],
    stages: [
      { book: 3, kind: 'alliance', text: "Allik's people owe their lives to a man with a spike in his eye." },
    ],
  },
  {
    between: ['daal', 'adawathwyn'],
    stages: [{ book: 4, kind: 'conflict', text: 'Daal negotiates, and Adawathwyn counts the threats.' }],
  },
  {
    between: ['daal', 'allik'],
    stages: [{ book: 4, kind: 'conflict', text: 'Daal would like Allik to remember which side he is on.' }],
  },
  {
    between: ['kelsier', 'sazed'],
    stages: [
      {
        book: 4,
        kind: 'conflict',
        text: 'Old friends. One of them hides the danger, the other one wants everybody to be armed.',
      },
    ],
  },
  {
    between: ['kelsier', 'shai'],
    stages: [{ book: 4, kind: 'alliance', text: 'Kelsier leads, and Moonlight decides how to obey.' }],
  },
  {
    between: ['kelsier', 'twinsoul'],
    stages: [{ book: 4, kind: 'alliance', text: 'They serve the same planet, for different reasons.' }],
  },
  {
    between: ['kelsier', 'kaise'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: 'Kaise keeps him in touch with the others, through a ball of light.',
      },
    ],
  },
  {
    between: ['kelsier', 'dlavil'],
    stages: [{ book: 4, kind: 'alliance', text: 'Dlavil is one of the masks who report to him.' }],
  },
  {
    between: ['twinsoul', 'shai'],
    stages: [
      {
        book: 4,
        kind: 'alliance',
        text: "They have worked together for so long that they finish each other's plans.",
      },
    ],
  },
  {
    between: ['sazed', 'autonomy'],
    stages: [
      { book: 3, kind: 'conflict', text: 'The red mist is coming, and Harmony is holding the door.' },
      {
        book: 4,
        kind: 'conflict',
        text: 'Autonomy sees a god who is divided, and thinks that he will not be able to hit back.',
      },
    ],
  },
];
