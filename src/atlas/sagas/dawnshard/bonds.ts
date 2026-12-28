import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['rysn', 'chiri'],
    start: { kind: 'family', text: 'Everybody calls Chiri-Chiri a pet, except Rysn.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Everybody calls her a pet. Rysn would sail into a storm for her, and does.',
      },
    ],
  },
  {
    between: ['rysn', 'vstim'],
    start: { kind: 'mentor', text: 'Vstim taught her the trade, and has bought her a ship.' },
    stages: [
      { book: 1, kind: 'mentor', text: 'Vstim has stopped teaching her, and that is the last lesson.' },
    ],
  },
  {
    between: ['rysn', 'drlwan'],
    start: { kind: 'alliance', text: 'Rysn owns the ship, and Drlwan knows it.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Rysn owns the ship, and Drlwan knows it. They learn to need each other.',
      },
    ],
  },
  {
    between: ['rysn', 'nikli'],
    start: { kind: 'alliance', text: 'Nikli asks what Rysn wants to do, and not what she cannot.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Nikli is the first who asks what Rysn wants to do, and not what she cannot.',
      },
    ],
  },
  {
    between: ['rysn', 'lopen'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Lopen lost an arm once, and got it back. He thinks that gives him the right to joke about it, and Rysn does not always laugh.',
      },
    ],
  },
  {
    between: ['rysn', 'cord'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Two people far from home, and a door at the bottom of an island.' },
    ],
  },
  {
    between: ['rysn', 'rushu'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Rysn needs a scholar who can explain things. Rushu can, in the wrong order.',
      },
    ],
  },
  {
    between: ['rysn', 'navani'],
    start: { kind: 'alliance', text: 'A queen needs a ship, and a trader has one.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'A queen needs a ship, and a trader names her price: a chance to save a friend.',
      },
    ],
  },
  {
    between: ['rysn', 'sleepless'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Rysn has to bargain for the lives of her crew, with nothing to offer except herself.',
      },
    ],
  },
  {
    between: ['rysn', 'guardians'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'The great larkin bow to the one who carries what they were guarding.',
      },
    ],
  },
  {
    between: ['rysn', 'kstled'],
    start: {
      kind: 'alliance',
      text: 'Kstled would carry her out of danger, and Rysn would rather give the orders.',
    },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Kstled would carry her out of danger. Rysn would rather give the orders.',
      },
    ],
  },
  {
    between: ['nikli', 'sleepless'],
    stages: [{ book: 1, kind: 'family', text: 'Nikli is one of them, and the one who is not sure.' }],
  },
  {
    between: ['nikli', 'lopen'],
    start: { kind: 'alliance', text: 'They get on very well.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'They get on very well, for two people who may have to kill each other.',
      },
    ],
  },
  {
    between: ['nikli', 'cord'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Cord keeps the armour, and Nikli tells her what she has just promised.',
      },
    ],
  },
  {
    between: ['nikli', 'drlwan'],
    stages: [
      { book: 1, kind: 'conflict', text: 'The bad omens on her ship have hands, and Nikli hired them.' },
    ],
  },
  {
    between: ['lopen', 'rua'],
    start: { kind: 'alliance', text: 'The perfect spren: Rua thinks that everything is funny.' },
    stages: [{ book: 1, kind: 'alliance', text: 'The perfect spren: Rua thinks that everything is funny.' }],
  },
  {
    between: ['lopen', 'huio'],
    start: { kind: 'family', text: 'Cousins. Lopen talks for two.' },
    stages: [{ book: 1, kind: 'family', text: 'Cousins. Lopen talks for two.' }],
  },
  {
    between: ['lopen', 'cord'],
    start: { kind: 'alliance', text: 'Lopen owes her father more stew than can be counted.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Lopen owes her father more stew than can be counted.' }],
  },
  {
    between: ['lopen', 'sleepless'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'On a beach, against a thing with too many legs, Lopen says the words.',
      },
    ],
  },
  {
    between: ['lopen', 'rushu'],
    stages: [{ book: 1, kind: 'alliance', text: 'Rushu studies him. Lopen finds this natural.' }],
  },
  {
    between: ['huio', 'sleepless'],
    stages: [{ book: 1, kind: 'conflict', text: 'Huio answers their swarm with a very large hammer.' }],
  },
  {
    between: ['huio', 'rushu'],
    stages: [{ book: 1, kind: 'alliance', text: 'Huio builds what she explains, and corrects it.' }],
  },
  {
    between: ['huio', 'cord'],
    stages: [{ book: 1, kind: 'alliance', text: 'They hold the same line on the same beach.' }],
  },
  {
    between: ['cord', 'sleepless'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: "Cord's people have a name for them, and a prayer: they are the Gods Who Sleep Not.",
      },
    ],
  },
  {
    between: ['rushu', 'navani'],
    start: { kind: 'alliance', text: 'Rushu reports to her by a pen that writes across an ocean.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Rushu reports to her by a pen that writes across an ocean.' },
    ],
  },
  {
    between: ['drlwan', 'kstled'],
    start: { kind: 'family', text: 'Brother and sister, on a crew that sees bad signs everywhere.' },
    stages: [
      { book: 1, kind: 'family', text: 'Brother and sister, on a crew that sees bad signs everywhere.' },
    ],
  },
  {
    between: ['drlwan', 'vstim'],
    start: { kind: 'alliance', text: 'Vstim picked her for the ship.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Vstim picked her for the ship before he picked the owner.' },
    ],
  },
  {
    between: ['chiri', 'guardians'],
    stages: [{ book: 1, kind: 'family', text: 'Another of her kind, for the first time in her life.' }],
  },
  {
    between: ['chiri', 'nikli'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Nikli knows what she needs, because his people drove hers away.' },
    ],
  },
  {
    between: ['sleepless', 'guardians'],
    stages: [{ book: 1, kind: 'alliance', text: 'They keep the same door, from two sides.' }],
  },
  {
    between: ['sleepless', 'navani'],
    stages: [
      { book: 1, kind: 'conflict', text: 'The story that she is told about the island is a very good one.' },
    ],
  },
];
