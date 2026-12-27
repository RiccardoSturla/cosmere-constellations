import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['rysn', 'chiri'],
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
    stages: [{ book: 1, kind: 'mentor', text: 'He has stopped teaching her, and that is the last lesson.' }],
  },
  {
    between: ['rysn', 'drlwan'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'One owns the ship, the other knows it. They learn to need each other.',
      },
    ],
  },
  {
    between: ['rysn', 'nikli'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'He is the first who asks what she wants to do, and not what she cannot.',
      },
    ],
  },
  {
    between: ['rysn', 'lopen'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'He lost an arm once, and got it back. He is the only one who may joke about it, and it is not always funny.',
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
        text: 'She needs a scholar who can explain things. Rushu can, in the wrong order.',
      },
    ],
  },
  {
    between: ['rysn', 'navani'],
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
        text: 'She has to bargain for the lives of her crew, with nothing to offer except herself.',
      },
    ],
  },
  {
    between: ['rysn', 'guardians'],
    stages: [{ book: 1, kind: 'alliance', text: 'They bow to the one who carries what they were guarding.' }],
  },
  {
    between: ['rysn', 'kstled'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'He would carry her out of danger. She would rather give the orders.',
      },
    ],
  },
  {
    between: ['nikli', 'sleepless'],
    stages: [{ book: 1, kind: 'family', text: 'He is one of them, and the one who is not sure.' }],
  },
  {
    between: ['nikli', 'lopen'],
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
        text: 'She keeps the armour, and he tells her what she has just promised.',
      },
    ],
  },
  {
    between: ['nikli', 'drlwan'],
    stages: [{ book: 1, kind: 'conflict', text: 'The bad omens on her ship have hands, and he hired them.' }],
  },
  {
    between: ['lopen', 'rua'],
    stages: [{ book: 1, kind: 'alliance', text: 'The perfect spren: he thinks that everything is funny.' }],
  },
  { between: ['lopen', 'huio'], stages: [{ book: 1, kind: 'family', text: 'Cousins. One talks for two.' }] },
  {
    between: ['lopen', 'cord'],
    stages: [{ book: 1, kind: 'alliance', text: 'He owes her father more stew than can be counted.' }],
  },
  {
    between: ['lopen', 'sleepless'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'On a beach, against a thing with too many legs, he says the words.',
      },
    ],
  },
  {
    between: ['lopen', 'rushu'],
    stages: [{ book: 1, kind: 'alliance', text: 'She studies him. He finds this natural.' }],
  },
  {
    between: ['huio', 'sleepless'],
    stages: [{ book: 1, kind: 'conflict', text: 'He answers their swarm with a very large hammer.' }],
  },
  {
    between: ['huio', 'rushu'],
    stages: [{ book: 1, kind: 'alliance', text: 'He builds what she explains, and corrects it.' }],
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
        text: 'Her people have a name for them, and a prayer: they are the Gods Who Sleep Not.',
      },
    ],
  },
  {
    between: ['rushu', 'navani'],
    stages: [{ book: 1, kind: 'alliance', text: 'She reports to her by a pen that writes across an ocean.' }],
  },
  {
    between: ['drlwan', 'kstled'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'A captain and her guards, on a crew that sees bad signs everywhere.',
      },
    ],
  },
  {
    between: ['drlwan', 'vstim'],
    stages: [{ book: 1, kind: 'alliance', text: 'He picked her for the ship before he picked the owner.' }],
  },
  {
    between: ['chiri', 'guardians'],
    stages: [{ book: 1, kind: 'family', text: 'Another of her kind, for the first time in her life.' }],
  },
  {
    between: ['chiri', 'nikli'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He knows what she needs, because his people drove hers away.' },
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
