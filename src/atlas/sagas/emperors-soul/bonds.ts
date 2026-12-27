import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['shai', 'gaotona'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'A thief and an honest man. They end up respecting each other, and it embarrasses both.',
      },
    ],
  },
  {
    between: ['shai', 'frava'],
    stages: [{ book: 1, kind: 'conflict', text: 'Each of them knows that the other is lying.' }],
  },
  {
    between: ['shai', 'ashravan'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'She knows him better than anybody ever will, and they have never spoken.',
      },
    ],
  },
  {
    between: ['shai', 'zu'],
    stages: [{ book: 1, kind: 'conflict', text: 'He would like to be the one who does it.' }],
  },
  {
    between: ['shai', 'hurli'],
    stages: [{ book: 1, kind: 'alliance', text: 'Cards, small talk, and a careful study of the timetable.' }],
  },
  {
    between: ['shai', 'bloodsealer'],
    stages: [{ book: 1, kind: 'conflict', text: 'He has her blood, and she wants it back.' }],
  },
  {
    between: ['gaotona', 'frava'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Two votes in the same faction, and only one of them has a conscience.',
      },
    ],
  },
  {
    between: ['gaotona', 'ashravan'],
    stages: [{ book: 1, kind: 'mentor', text: 'He had hopes for the young man. He gets them back.' }],
  },
  {
    between: ['frava', 'zu'],
    stages: [{ book: 1, kind: 'alliance', text: 'She gives the orders that are not written down.' }],
  },
  {
    between: ['zu', 'hurli'],
    stages: [{ book: 1, kind: 'alliance', text: 'He commands him, and does not ask who is winning.' }],
  },
  {
    between: ['frava', 'bloodsealer'],
    stages: [{ book: 1, kind: 'alliance', text: 'She hires what the empire says it despises.' }],
  },
  {
    between: ['ashravan', 'kurshina'],
    stages: [{ book: 1, kind: 'love', text: 'She died beside him, and nobody can tell him yet.' }],
  },
];
