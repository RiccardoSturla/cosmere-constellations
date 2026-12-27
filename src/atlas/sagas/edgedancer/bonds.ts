import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['lift', 'wyndle'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'He complains, she eats, and neither would last a day without the other.',
      },
    ],
  },
  {
    between: ['lift', 'yanagawn'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'She brought him back from the dead, and ran away from being thanked.',
      },
    ],
  },
  {
    between: ['lift', 'nale'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'He has hunted her for years with a warrant in his hand. She beats him with a hug.',
      },
    ],
  },
  {
    between: ['lift', 'stump'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'She thinks that this woman steals from orphans. She is wrong about almost everything.',
      },
    ],
  },
  {
    between: ['lift', 'mik'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'A boy who cannot speak, and the only person in the city who sits down to listen.',
      },
    ],
  },
  {
    between: ['lift', 'arclo'],
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'He asks her what she is for. She hates the question, and carries it about all day.',
      },
    ],
  },
  {
    between: ['lift', 'hauka'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'A chase through the trenches that ends with a mouthful of pancakes.',
      },
    ],
  },
  {
    between: ['lift', 'ghenna'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'A hundred notes from every corner of the land, read aloud to a girl who cannot read.',
      },
    ],
  },
  {
    between: ['lift', 'szeth'],
    stages: [{ book: 1, kind: 'alliance', text: 'He could have given her away twice.' }],
  },
  {
    between: ['stump', 'mik'],
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'She heals him and calls him a cheat, because he must have been pretending.',
      },
    ],
  },
  {
    between: ['mik', 'mik-mother'],
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'She left him so that he would eat. He forgives her before she can explain.',
      },
    ],
  },
  {
    between: ['stump', 'nale'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'He comes for her when the storm covers the noise. She fights him with a stick.',
      },
    ],
  },
  {
    between: ['stump', 'mik-mother'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'To her, a mother who leaves a child has no right to wait at the door.',
      },
    ],
  },
  {
    between: ['nale', 'pupils'],
    stages: [{ book: 1, kind: 'mentor', text: 'He teaches that mercy is a mistake with good manners.' }],
  },
  {
    between: ['nale', 'szeth'],
    stages: [
      { book: 1, kind: 'mentor', text: 'He gave him back his life, and expects him to give it to the law.' },
    ],
  },
  {
    between: ['nale', 'arclo'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'They have known each other for a very long time. One hunts, the other watches.',
      },
    ],
  },
  {
    between: ['szeth', 'nightblood'],
    stages: [{ book: 1, kind: 'alliance', text: 'It is sure that he will be very good at this.' }],
  },
  {
    between: ['szeth', 'pupils'],
    stages: [{ book: 1, kind: 'conflict', text: 'They look at him as one looks at a loaded crossbow.' }],
  },
  {
    between: ['pupils', 'arclo'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'They were looking for somebody strange, and this one was much too strange.',
      },
    ],
  },
  {
    between: ['wyndle', 'nale'],
    stages: [{ book: 1, kind: 'conflict', text: 'He begs her not to go near him, and goes with her.' }],
  },
  {
    between: ['arclo', 'stump'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'He is the one who tells the girl whom she should have been watching.',
      },
    ],
  },
];
