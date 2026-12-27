import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['dusk', 'vathi'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'He saves her because it annoys him not to. She talks, he answers with one word, and by the end he is using whole sentences.',
      },
    ],
  },
  {
    between: ['dusk', 'sak'],
    stages: [{ book: 1, kind: 'alliance', text: 'She found him when he was dying, and showed him how.' }],
  },
  {
    between: ['dusk', 'kokerlii'],
    stages: [{ book: 1, kind: 'alliance', text: 'He sings too loudly, and keeps him alive.' }],
  },
  {
    between: ['dusk', 'patji'],
    stages: [{ book: 1, kind: 'family', text: 'A father who gives one lesson a day.' }],
  },
  {
    between: ['dusk', 'uncle'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He taught him that a trapper needs nobody. It was half true.' },
    ],
  },
  {
    between: ['dusk', 'ones-above'],
    stages: [{ book: 1, kind: 'conflict', text: 'He sees the trap, because traps are his trade.' }],
  },
  {
    between: ['dusk', 'company'],
    stages: [{ book: 1, kind: 'conflict', text: 'He could let the island have them.' }],
  },
  {
    between: ['vathi', 'ones-above'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'They are offering something, and she would like to know what they are not saying.',
      },
    ],
  },
  {
    between: ['vathi', 'company'],
    stages: [{ book: 1, kind: 'alliance', text: 'She has brought them here, and has to answer for it.' }],
  },
  {
    between: ['patji', 'company'],
    stages: [{ book: 1, kind: 'conflict', text: 'The first night, there are screams.' }],
  },
  {
    between: ['patji', 'uncle'],
    stages: [{ book: 1, kind: 'conflict', text: 'It killed him in the end. It kills everyone in the end.' }],
  },
  {
    between: ['patji', 'sak'],
    stages: [{ book: 1, kind: 'alliance', text: 'Her gift comes from a place that he guards.' }],
  },
  {
    between: ['sak', 'kokerlii'],
    stages: [{ book: 1, kind: 'alliance', text: 'Black and gold, on the two shoulders of one man.' }],
  },
];
