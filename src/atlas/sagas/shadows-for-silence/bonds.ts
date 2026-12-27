import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['silence', 'william-ann'],
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'She wanted to keep her out of the Forests. She ends up giving her silver, blood and breath.',
      },
    ],
  },
  {
    between: ['silence', 'sebruki'],
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'She takes a coin from a child, and keeps the promise that comes with it.',
      },
    ],
  },
  {
    between: ['silence', 'dob'],
    stages: [{ book: 1, kind: 'alliance', text: 'He covers her with silver when she is almost gone.' }],
  },
  {
    between: ['silence', 'grandmother'],
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Everything she knows about staying alive, and everything she is afraid of becoming.',
      },
    ],
  },
  {
    between: ['silence', 'daggon'],
    stages: [{ book: 1, kind: 'alliance', text: 'A good customer. He would never forgive himself.' }],
  },
  {
    between: ['silence', 'lamentation'],
    stages: [{ book: 1, kind: 'conflict', text: 'She is too curious for a guest.' }],
  },
  {
    between: ['silence', 'chesterton'],
    stages: [{ book: 1, kind: 'conflict', text: 'She serves him dinner, and then she follows him.' }],
  },
  {
    between: ['silence', 'red-hunter'],
    stages: [{ book: 1, kind: 'conflict', text: 'He takes her prize on the road, at night, with torches.' }],
  },
  {
    between: ['silence', 'theopolis'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'He has let her hunt for him for years, and now he wants the profit.',
      },
    ],
  },
  {
    between: ['silence', 'shades'],
    stages: [{ book: 1, kind: 'conflict', text: 'She knows their rules, and lives by them.' }],
  },
  {
    between: ['william-ann', 'shades'],
    stages: [{ book: 1, kind: 'conflict', text: 'One of them touches her, and she begins to wither.' }],
  },
  {
    between: ['william-ann', 'sebruki'],
    stages: [{ book: 1, kind: 'family', text: 'Something like a sister, with something like a wound.' }],
  },
  {
    between: ['sebruki', 'chesterton'],
    stages: [{ book: 1, kind: 'conflict', text: 'He killed her family.' }],
  },
  {
    between: ['theopolis', 'grandmother'],
    stages: [{ book: 1, kind: 'conflict', text: 'He opens the wrong door.' }],
  },
  {
    between: ['theopolis', 'red-hunter'],
    stages: [
      { book: 1, kind: 'alliance', text: 'One of them knows the road, and the other one has the men.' },
    ],
  },
  {
    between: ['red-hunter', 'shades'],
    stages: [{ book: 1, kind: 'conflict', text: 'He runs, he bleeds, he lights a fire.' }],
  },
  {
    between: ['daggon', 'lamentation'],
    stages: [{ book: 1, kind: 'alliance', text: 'They sit at the same table, and one of them listens.' }],
  },
];
