import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['dusk', 'vathi'],
    start: { kind: 'alliance', text: 'Dusk saves her because it annoys him not to.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Dusk saves Vathi because it annoys him not to. She talks, he answers with one word, and by the end he is using whole sentences.',
      },
    ],
  },
  {
    between: ['dusk', 'sak'],
    start: { kind: 'alliance', text: 'Dusk goes nowhere without her.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Sak found him when he was dying, and showed him how.' }],
  },
  {
    between: ['dusk', 'kokerlii'],
    start: { kind: 'alliance', text: 'Kokerlii sings too loudly, and keeps Dusk alive.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Kokerlii sings too loudly, and keeps Dusk alive.' }],
  },
  {
    between: ['dusk', 'patji'],
    start: { kind: 'family', text: 'A father who gives one lesson a day.' },
    stages: [{ book: 1, kind: 'family', text: 'A father who gives one lesson a day.' }],
  },
  {
    between: ['dusk', 'uncle'],
    start: { kind: 'mentor', text: 'The uncle taught Dusk that a trapper needs nobody.' },
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'The uncle taught Dusk that a trapper needs nobody. It was half true.',
      },
    ],
  },
  {
    between: ['dusk', 'ones-above'],
    stages: [{ book: 1, kind: 'conflict', text: 'Dusk sees the trap, because traps are his trade.' }],
  },
  {
    between: ['dusk', 'company'],
    start: { kind: 'conflict', text: 'Dusk wants them off his island.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Dusk could let the island have them.' }],
  },
  {
    between: ['vathi', 'ones-above'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The visitors are offering something, and Vathi would like to know what they are not saying.',
      },
    ],
  },
  {
    between: ['vathi', 'company'],
    start: { kind: 'alliance', text: 'Vathi works for them.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Vathi has brought them here, and has to answer for it.' }],
  },
  {
    between: ['patji', 'company'],
    stages: [{ book: 1, kind: 'conflict', text: 'The first night, there are screams.' }],
  },
  {
    between: ['patji', 'uncle'],
    stages: [
      { book: 1, kind: 'conflict', text: 'Patji killed him in the end. It kills everyone in the end.' },
    ],
  },
  {
    between: ['patji', 'sak'],
    stages: [{ book: 1, kind: 'alliance', text: "Sak's gift comes from a place that Patji guards." }],
  },
  {
    between: ['sak', 'kokerlii'],
    stages: [{ book: 1, kind: 'alliance', text: 'Black and gold, on the two shoulders of one man.' }],
  },
];
