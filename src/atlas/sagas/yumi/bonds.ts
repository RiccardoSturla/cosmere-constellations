import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['yumi', 'nikaro'],
    start: { kind: 'love', text: 'They wake up tied to one another, and cannot stand it.' },
    stages: [
      {
        book: 1,
        kind: 'love',
        text: "Each of them has to live the other one's day. They argue about stones and bamboo, and then they do not want the day to end.",
      },
    ],
  },
  {
    between: ['yumi', 'liyun'],
    start: { kind: 'mentor', text: 'Liyun tells her what to do from the moment she wakes up.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Liyun was a warden who took the place of a mother, and did not know how to say it.',
      },
    ],
  },
  {
    between: ['yumi', 'chaeyung'],
    start: { kind: 'alliance', text: 'They never speak.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'They never speak. Yumi misses them as soon as they are gone.' },
    ],
  },
  {
    between: ['yumi', 'hwanji'],
    stages: [{ book: 1, kind: 'alliance', text: 'A tune that nobody was supposed to hear.' }],
  },
  {
    between: ['yumi', 'samjae'],
    stages: [{ book: 1, kind: 'conflict', text: 'The scholar has brought something to replace her.' }],
  },
  {
    between: ['yumi', 'machine'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Seventeen hundred years of practice against one last pile of stones.',
      },
    ],
  },
  {
    between: ['yumi', 'spirits'],
    start: { kind: 'alliance', text: 'Yumi gives them beauty, and they give her people light.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Yumi gives them beauty, and they give her people light.' }],
  },
  {
    between: ['yumi', 'akane'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'With Akane she has her first friend, first shopping, first secret.',
      },
    ],
  },
  {
    between: ['yumi', 'tojin'],
    stages: [{ book: 1, kind: 'alliance', text: 'Tojin explains the word “gym” to her.' }],
  },
  {
    between: ['yumi', 'izzy'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Izzy introduces her to television. It is a disaster, and it is wonderful.',
      },
    ],
  },
  {
    between: ['yumi', 'design'],
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Lessons on how to be a person, from somebody who learned last year.',
      },
    ],
  },
  {
    between: ['yumi', 'nightmare'],
    stages: [{ book: 1, kind: 'conflict', text: 'Yumi faces it with a brush that she can barely hold.' }],
  },
  {
    between: ['nikaro', 'akane'],
    start: { kind: 'conflict', text: 'They used to be friends, and he will not say what happened.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Painter let his friends down, and never said sorry. This time he does.',
      },
    ],
  },
  {
    between: ['nikaro', 'tojin'],
    start: { kind: 'conflict', text: 'They used to be friends.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Tojin forgives him first, because it is less tiring.' }],
  },
  {
    between: ['nikaro', 'masaka'],
    start: { kind: 'conflict', text: 'They used to be friends.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'They have more to hide than the others, and get on well in silence.',
      },
    ],
  },
  {
    between: ['nikaro', 'izzy'],
    start: { kind: 'conflict', text: 'They used to be friends.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Izzy has decided what kind of drama he is in.' }],
  },
  {
    between: ['nikaro', 'design'],
    start: { kind: 'alliance', text: 'Design gives him noodles on credit.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Design gives him noodles on credit.' }],
  },
  {
    between: ['nikaro', 'liyun'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Painter paints Liyun as she was, and she comes back for long enough.',
      },
    ],
  },
  {
    between: ['nikaro', 'nightmare'],
    start: { kind: 'conflict', text: 'Painter saw it, and nobody believes him.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Painter is the first one to see it, and the only one to go after it.',
      },
    ],
  },
  {
    between: ['nikaro', 'machine'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The machine sends him home and thinks that this is the end of it.',
      },
    ],
  },
  {
    between: ['hoid', 'design'],
    start: {
      kind: 'alliance',
      text: 'Design could free him, probably. For the moment he is very useful for coats.',
    },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Design could free him, probably. For the moment he is very useful for coats.',
      },
    ],
  },
  {
    between: ['hoid', 'nikaro'],
    start: { kind: 'alliance', text: 'A coat rack has plenty of time to look at a customer.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Hoid tells his story better than Painter would.' }],
  },
  {
    between: ['akane', 'tojin'],
    start: { kind: 'alliance', text: 'Akane arranges the evenings, and Tojin carries the bags.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Akane arranges the evenings, and Tojin carries the bags.' }],
  },
  {
    between: ['akane', 'izzy'],
    start: { kind: 'alliance', text: 'They comment on everybody who walks by.' },
    stages: [{ book: 1, kind: 'alliance', text: 'They comment on everybody who walks by.' }],
  },
  {
    between: ['akane', 'masaka'],
    start: { kind: 'alliance', text: 'Akane always keeps a chair for her.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Akane always keeps a chair for her.' }],
  },
  {
    between: ['liyun', 'machine'],
    stages: [
      { book: 1, kind: 'conflict', text: 'The machine took her, with all the others, on the first day.' },
    ],
  },
  {
    between: ['samjae', 'machine'],
    stages: [{ book: 1, kind: 'alliance', text: 'Samjae serves it, and does not know since when.' }],
  },
  {
    between: ['spirits', 'machine'],
    stages: [{ book: 1, kind: 'conflict', text: 'The machine holds them down, and calls it progress.' }],
  },
  {
    between: ['chaeyung', 'hwanji'],
    start: { kind: 'alliance', text: 'They dress the same girl every morning.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'They have dressed the same girl on the same morning, more often than they know.',
      },
    ],
  },
];
