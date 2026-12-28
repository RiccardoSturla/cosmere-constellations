import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['kelsier', 'vin'],
    start: {
      kind: 'family',
      text: 'To him she is the daughter he chose, and she does not know that he is there.',
    },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Vin was the daughter Kelsier chose. He follows her, unseen, to the last battle.',
      },
    ],
  },
  {
    between: ['kelsier', 'elend'],
    start: { kind: 'conflict', text: 'Kelsier hated all noblemen, and this one married Vin.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Kelsier hated noblemen like Elend. He has to say sorry to a dead man, as a dead man.',
      },
    ],
  },
  {
    between: ['kelsier', 'spook'],
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Spook is the only one who can hear him. Kelsier saves his life, and then asks him for a second one.',
      },
    ],
  },
  {
    between: ['kelsier', 'marsh'],
    start: { kind: 'family', text: 'Brothers.' },
    stages: [{ book: 1, kind: 'family', text: 'Marsh has spikes in his eyes, and Kelsier can only watch.' }],
  },
  {
    between: ['kelsier', 'sazed'],
    start: { kind: 'alliance', text: 'Old friends.' },
    stages: [{ book: 1, kind: 'alliance', text: "Kelsier's friend becomes a god, and lets him stay." }],
  },
  {
    between: ['kelsier', 'lord-ruler'],
    start: { kind: 'conflict', text: 'The Lord Ruler killed him.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'They meet again on the other side of death, and have little to say.',
      },
    ],
  },
  {
    between: ['kelsier', 'preservation'],
    start: { kind: 'alliance', text: 'A dead thief and a dying god.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'A dead thief and a dying god. One of them has a plan, and the other one has forgotten it.',
      },
    ],
  },
  {
    between: ['kelsier', 'ruin'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Kelsier hits a god in the face. It does not help, but he hits him.',
      },
    ],
  },
  {
    between: ['kelsier', 'hoid'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Kelsier attacks a stranger at the Well, and cannot win even once.',
      },
    ],
  },
  {
    between: ['kelsier', 'khriss'],
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Khriss gives Kelsier a lesson about gods. He was looking for a weapon.',
      },
    ],
  },
  {
    between: ['kelsier', 'nazh'],
    stages: [{ book: 1, kind: 'conflict', text: 'One of them is a ghost, and the other one hunts them.' }],
  },
  {
    between: ['kelsier', 'alonoe'],
    stages: [{ book: 1, kind: 'conflict', text: 'Kelsier robs her fortress. It is his trade, after all.' }],
  },
  {
    between: ['kelsier', 'elrao'],
    stages: [
      { book: 1, kind: 'conflict', text: 'Kelsier plays the part of a god of destruction, and Elrao runs.' },
    ],
  },
  {
    between: ['khriss', 'nazh'],
    start: { kind: 'alliance', text: 'Khriss asks the questions, and Nazh keeps her alive.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Khriss asks the questions, and Nazh keeps her alive while she waits for the answers.',
      },
    ],
  },
  {
    between: ['hoid', 'preservation'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The Drifter comes to take a small thing that a god has left behind.',
      },
    ],
  },
  {
    between: ['vin', 'elend'],
    start: { kind: 'love', text: 'Husband and wife.' },
    stages: [{ book: 1, kind: 'love', text: 'They leave together, hand in hand.' }],
  },
  {
    between: ['vin', 'ruin'],
    stages: [{ book: 1, kind: 'conflict', text: 'Vin destroys Ruin, and does not survive it.' }],
  },
  {
    between: ['vin', 'preservation'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Preservation chose Vin when she was a child. He dies before he can tell her.',
      },
    ],
  },
  {
    between: ['vin', 'marsh'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: "Marsh tears the earring from Vin. It was the only thing that stood between her and a god's power.",
      },
    ],
  },
  {
    between: ['ruin', 'preservation'],
    start: { kind: 'conflict', text: 'They made a world together, and one of them wants it back.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'They made a world together, and one of them wanted it back.' },
    ],
  },
  {
    between: ['ruin', 'marsh'],
    stages: [{ book: 1, kind: 'conflict', text: 'Ruin moves Marsh like a hand inside a glove.' }],
  },
  {
    between: ['ruin', 'spook'],
    stages: [{ book: 1, kind: 'conflict', text: 'Ruin speaks to Spook with the voice of a dead hero.' }],
  },
  {
    between: ['spook', 'goradel'],
    stages: [{ book: 1, kind: 'alliance', text: 'Spook trusts a soldier with the only warning.' }],
  },
  {
    between: ['goradel', 'marsh'],
    stages: [{ book: 1, kind: 'conflict', text: 'Marsh catches him on the road.' }],
  },
  {
    between: ['alonoe', 'preservation'],
    stages: [{ book: 1, kind: 'conflict', text: "Alonoe's people wait beside his deathbed." }],
  },
  {
    between: ['alonoe', 'elrao'],
    start: { kind: 'alliance', text: 'They guard the same walls, and the same hope.' },
    stages: [{ book: 1, kind: 'alliance', text: 'They guard the same walls, and the same hope.' }],
  },
  {
    between: ['sazed', 'vin'],
    start: { kind: 'alliance', text: "Friends since the days of Kelsier's crew." },
    stages: [{ book: 1, kind: 'alliance', text: 'Sazed takes up what Vin leaves.' }],
  },
  {
    between: ['elend', 'marsh'],
    stages: [
      { book: 1, kind: 'conflict', text: 'Marsh kills him with an axe that somebody else is swinging.' },
    ],
  },
];
