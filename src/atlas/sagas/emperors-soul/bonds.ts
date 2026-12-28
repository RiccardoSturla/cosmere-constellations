import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['shai', 'gaotona'],
    start: { kind: 'alliance', text: 'Gaotona comes every day to see what she is doing, and asks her why.' },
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
    start: {
      kind: 'conflict',
      text: 'Frava has offered her a deal, and Shai does not believe a word of it.',
    },
    stages: [{ book: 1, kind: 'conflict', text: 'Each of them knows that the other is lying.' }],
  },
  {
    between: ['shai', 'ashravan'],
    start: { kind: 'alliance', text: 'Shai has to learn everything about a man who cannot answer.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Shai knows him better than anybody ever will, and they have never spoken.',
      },
    ],
  },
  {
    between: ['shai', 'zu'],
    start: { kind: 'conflict', text: 'Zu would like to be the one who does it, when the order comes.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Zu would like to be the one who executes her.' }],
  },
  {
    between: ['shai', 'hurli'],
    start: { kind: 'alliance', text: 'Cards, and small talk.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Cards, small talk, and a careful study of the timetable.' }],
  },
  {
    between: ['shai', 'bloodsealer'],
    start: { kind: 'conflict', text: 'The seal on her door is painted with her own blood.' },
    stages: [{ book: 1, kind: 'conflict', text: 'The Bloodsealer has her blood, and Shai wants it back.' }],
  },
  {
    between: ['gaotona', 'frava'],
    start: { kind: 'alliance', text: 'Two of the five arbiters, from the same faction.' },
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
    stages: [{ book: 1, kind: 'mentor', text: 'Gaotona had hopes for the young man. He gets them back.' }],
  },
  {
    between: ['frava', 'zu'],
    stages: [{ book: 1, kind: 'alliance', text: 'Frava gives the orders that are not written down.' }],
  },
  {
    between: ['zu', 'hurli'],
    start: { kind: 'alliance', text: 'Hurli serves under his command.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Zu commands Hurli, and does not ask who is winning.' }],
  },
  {
    between: ['frava', 'bloodsealer'],
    stages: [{ book: 1, kind: 'alliance', text: 'Frava hires what the empire says it despises.' }],
  },
  {
    between: ['ashravan', 'kurshina'],
    start: { kind: 'love', text: 'Husband and wife.' },
    stages: [{ book: 1, kind: 'love', text: 'Kurshina died beside him, and nobody can tell him yet.' }],
  },
];
