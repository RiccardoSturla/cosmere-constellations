import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['kenton', 'praxton'],
    start: { kind: 'family', text: 'A father who wants him to stop, and a son who never does.' },
    stages: [{ book: 1, kind: 'family', text: 'Praxton wanted his son to stop, and Kenton never did.' }],
  },
  {
    between: ['kenton', 'drile'],
    start: { kind: 'conflict', text: 'Drile has all the strength that Kenton has not.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Drile has the strength, and Kenton has the seat.' }],
  },
  {
    between: ['kenton', 'elorin'],
    start: { kind: 'mentor', text: 'Elorin gives him good advice.' },
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Elorin gave him good advice. It is worth asking for whom it was good.',
      },
    ],
  },
  {
    between: ['kenton', 'dirin'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Dirin is the first one who stays when everybody else is leaving.' },
    ],
  },
  {
    between: ['kenton', 'ais'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Ais guards a man who is a sin on two legs. They learn to talk.' },
    ],
  },
  { between: ['kenton', 'heelis'], stages: [{ book: 1, kind: 'alliance', text: 'Heelis lets Kenton try.' }] },
  {
    between: ['kenton', 'vey'],
    stages: [{ book: 1, kind: 'conflict', text: 'Vey has a bill in his hand, and Kenton has to pay it.' }],
  },
  {
    between: ['kenton', 'delius'],
    stages: [{ book: 1, kind: 'alliance', text: 'Kenton needs his vote, and has to catch him first.' }],
  },
  {
    between: ['kenton', 'khriss'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Khriss wants to know how the sand works. Kenton wants to know if he will be alive next week.',
      },
    ],
  },
  {
    between: ['kenton', 'baon'],
    stages: [{ book: 1, kind: 'alliance', text: 'A warrior who recognises another one.' }],
  },
  {
    between: ['kenton', 'aarik'],
    start: { kind: 'alliance', text: 'Childhood friends.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Childhood friends. One of them has kept a few secrets.' }],
  },
  {
    between: ['drile', 'praxton'],
    start: { kind: 'conflict', text: 'Drile wants to stand where the old man stands.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Drile wants the place of the old man.' }],
  },
  {
    between: ['drile', 'elorin'],
    stages: [{ book: 1, kind: 'alliance', text: 'Two mastrells who survived.' }],
  },
  {
    between: ['ais', 'heelis'],
    start: { kind: 'alliance', text: 'Ais obeys the law, and the law is Heelis.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Ais obeys the law, and the law is Heelis.' }],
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
    start: { kind: 'alliance', text: 'Baon was sent to protect her.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Baon was sent to protect Khriss. She sends him to ask for directions.',
      },
    ],
  },
  {
    between: ['khriss', 'acron'],
    start: { kind: 'alliance', text: 'They argue about everything in the best of humours.' },
    stages: [{ book: 1, kind: 'alliance', text: 'They argue about everything in the best of humours.' }],
  },
  {
    between: ['khriss', 'gevalden'],
    start: { kind: 'love', text: 'They are to be married, if she can find him.' },
    stages: [
      {
        book: 1,
        kind: 'love',
        text: 'They were going to marry. Khriss has crossed a desert to find out what became of him.',
      },
    ],
  },
  {
    between: ['khriss', 'nteese'],
    stages: [{ book: 1, kind: 'alliance', text: 'Khriss pays the guide in advance, which is a mistake.' }],
  },
  {
    between: ['khriss', 'loaten'],
    stages: [{ book: 1, kind: 'alliance', text: 'Khriss needs an answer that only Loaten can sell.' }],
  },
  {
    between: ['acron', 'cynder'],
    start: { kind: 'alliance', text: 'Two professors, and one conversation.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Two professors, and one conversation.' }],
  },
  {
    between: ['baon', 'loaten'],
    stages: [{ book: 1, kind: 'conflict', text: 'Baon knows what kind of man this is.' }],
  },
  {
    between: ['nteese', 'loaten'],
    stages: [{ book: 1, kind: 'alliance', text: "In her trade N'Teese cannot afford to offend him." }],
  },
  {
    between: ['hoid', 'khriss'],
    stages: [
      { book: 1, kind: 'alliance', text: 'They cross the same rooms, and Khriss does not notice him yet.' },
    ],
  },
];
