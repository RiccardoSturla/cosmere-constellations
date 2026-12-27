import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['kenton', 'praxton'],
    stages: [{ book: 1, kind: 'family', text: 'A father who wanted him to stop, and a son who never did.' }],
  },
  {
    between: ['kenton', 'drile'],
    stages: [
      { book: 1, kind: 'conflict', text: 'One of them has the strength, the other one has the seat.' },
    ],
  },
  {
    between: ['kenton', 'elorin'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He gave him good advice. It is worth asking for whom it was good.' },
    ],
  },
  {
    between: ['kenton', 'dirin'],
    stages: [{ book: 1, kind: 'alliance', text: 'The first one who stays when everybody else is leaving.' }],
  },
  {
    between: ['kenton', 'ais'],
    stages: [
      { book: 1, kind: 'alliance', text: 'She guards a man who is a sin on two legs. They learn to talk.' },
    ],
  },
  { between: ['kenton', 'heelis'], stages: [{ book: 1, kind: 'alliance', text: 'She lets him try.' }] },
  { between: ['kenton', 'vey'], stages: [{ book: 1, kind: 'conflict', text: 'He has a bill in his hand.' }] },
  {
    between: ['kenton', 'delius'],
    stages: [{ book: 1, kind: 'alliance', text: 'He needs his vote, and has to catch him first.' }],
  },
  {
    between: ['kenton', 'khriss'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'She wants to know how it works. He wants to know if he will be alive next week.',
      },
    ],
  },
  {
    between: ['kenton', 'baon'],
    stages: [{ book: 1, kind: 'alliance', text: 'A warrior who recognises another one.' }],
  },
  {
    between: ['kenton', 'aarik'],
    stages: [{ book: 1, kind: 'alliance', text: 'Childhood friends. One of them has kept a few secrets.' }],
  },
  {
    between: ['drile', 'praxton'],
    stages: [{ book: 1, kind: 'conflict', text: 'He wants the place of the old man.' }],
  },
  {
    between: ['drile', 'elorin'],
    stages: [{ book: 1, kind: 'alliance', text: 'Two mastrells who survived.' }],
  },
  {
    between: ['ais', 'heelis'],
    stages: [{ book: 1, kind: 'alliance', text: 'She obeys the law, and the law is Heelis.' }],
  },
  {
    between: ['ais', 'khriss'],
    stages: [
      { book: 1, kind: 'conflict', text: 'A foreigner with too many questions, in the middle of her case.' },
    ],
  },
  {
    between: ['vey', 'heelis'],
    stages: [{ book: 1, kind: 'conflict', text: 'Two votes that seldom agree.' }],
  },
  {
    between: ['khriss', 'baon'],
    stages: [
      { book: 1, kind: 'alliance', text: 'He was sent to protect her. She sends him to ask for directions.' },
    ],
  },
  {
    between: ['khriss', 'acron'],
    stages: [{ book: 1, kind: 'alliance', text: 'They argue about everything in the best of humours.' }],
  },
  {
    between: ['khriss', 'gevalden'],
    stages: [
      {
        book: 1,
        kind: 'love',
        text: 'They were going to marry. She has crossed a desert to find out what became of him.',
      },
    ],
  },
  {
    between: ['khriss', 'nteese'],
    stages: [{ book: 1, kind: 'alliance', text: 'She pays her in advance, which is a mistake.' }],
  },
  {
    between: ['khriss', 'loaten'],
    stages: [{ book: 1, kind: 'alliance', text: 'She needs an answer that only he can sell.' }],
  },
  {
    between: ['acron', 'cynder'],
    stages: [{ book: 1, kind: 'alliance', text: 'Two professors, and one conversation.' }],
  },
  {
    between: ['baon', 'loaten'],
    stages: [{ book: 1, kind: 'conflict', text: 'He knows what kind of man this is.' }],
  },
  {
    between: ['nteese', 'loaten'],
    stages: [{ book: 1, kind: 'alliance', text: 'In her trade one does not offend him.' }],
  },
  {
    between: ['hoid', 'khriss'],
    stages: [
      { book: 1, kind: 'alliance', text: 'They cross the same rooms, and she does not notice him yet.' },
    ],
  },
];
