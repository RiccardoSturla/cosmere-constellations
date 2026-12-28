import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['silence', 'william-ann'],
    start: { kind: 'family', text: 'Mother and daughter.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Silence wanted to keep her daughter out of the Forests. She ends up giving her silver, blood and breath.',
      },
    ],
  },
  {
    between: ['silence', 'sebruki'],
    start: { kind: 'family', text: 'A child that Silence has taken in.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Silence takes a coin from a child, and keeps the promise that comes with it.',
      },
    ],
  },
  {
    between: ['silence', 'dob'],
    start: { kind: 'alliance', text: 'Dob works for her.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Dob covers Silence with silver when she is almost gone.' }],
  },
  {
    between: ['silence', 'grandmother'],
    start: { kind: 'family', text: 'The old woman taught Silence everything she knows about staying alive.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Everything Silence knows about staying alive, and everything she is afraid of becoming.',
      },
    ],
  },
  {
    between: ['silence', 'daggon'],
    start: { kind: 'alliance', text: 'A good customer.' },
    stages: [{ book: 1, kind: 'alliance', text: 'A good customer. Daggon would never forgive himself.' }],
  },
  {
    between: ['silence', 'lamentation'],
    stages: [{ book: 1, kind: 'conflict', text: 'Lamentation is too curious for a guest.' }],
  },
  {
    between: ['silence', 'chesterton'],
    stages: [{ book: 1, kind: 'conflict', text: 'Silence serves him dinner, and then she follows him.' }],
  },
  {
    between: ['silence', 'red-hunter'],
    stages: [{ book: 1, kind: 'conflict', text: 'Red takes her prize on the road, at night, with torches.' }],
  },
  {
    between: ['silence', 'theopolis'],
    start: { kind: 'conflict', text: 'Silence owes him money, and he knows it.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Theopolis has let Silence hunt for him for years, and now he wants the profit.',
      },
    ],
  },
  {
    between: ['silence', 'shades'],
    start: { kind: 'conflict', text: 'Silence knows their rules, and lives by them.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Silence knows their rules, and lives by them.' }],
  },
  {
    between: ['william-ann', 'shades'],
    stages: [
      { book: 1, kind: 'conflict', text: 'One of the shades touches William Ann, and she begins to wither.' },
    ],
  },
  {
    between: ['william-ann', 'sebruki'],
    start: { kind: 'family', text: 'Something like a sister.' },
    stages: [{ book: 1, kind: 'family', text: 'Something like a sister, with something like a wound.' }],
  },
  {
    between: ['sebruki', 'chesterton'],
    stages: [{ book: 1, kind: 'conflict', text: 'Chesterton killed her family.' }],
  },
  {
    between: ['theopolis', 'grandmother'],
    stages: [{ book: 1, kind: 'conflict', text: 'Theopolis opens the wrong door.' }],
  },
  {
    between: ['theopolis', 'red-hunter'],
    stages: [
      { book: 1, kind: 'alliance', text: 'One of them knows the road, and the other one has the men.' },
    ],
  },
  {
    between: ['red-hunter', 'shades'],
    stages: [{ book: 1, kind: 'conflict', text: 'Red runs, he bleeds, he lights a fire.' }],
  },
  {
    between: ['daggon', 'lamentation'],
    stages: [{ book: 1, kind: 'alliance', text: 'They sit at the same table, and one of them listens.' }],
  },
];
