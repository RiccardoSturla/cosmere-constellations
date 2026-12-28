import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['lift', 'wyndle'],
    start: { kind: 'alliance', text: 'Wyndle complains, and Lift eats.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Wyndle complains, Lift eats, and neither would last a day without the other.',
      },
    ],
  },
  {
    between: ['lift', 'yanagawn'],
    start: {
      kind: 'alliance',
      text: 'Lift brought him back from the dead, and ran away from being thanked.',
    },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Lift brought him back from the dead, and ran away from being thanked.',
      },
    ],
  },
  {
    between: ['lift', 'nale'],
    start: { kind: 'conflict', text: 'Darkness hunts her with a warrant in his hand.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Darkness has hunted her for years with a warrant in his hand. Lift beats him with a hug.',
      },
    ],
  },
  {
    between: ['lift', 'stump'],
    start: { kind: 'conflict', text: 'Lift thinks that this woman steals from orphans.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Lift thinks that this woman steals from orphans. She is wrong about almost everything.',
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
        text: 'Arclo asks her what she is for. Lift hates the question, and carries it about all day.',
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
    stages: [{ book: 1, kind: 'alliance', text: 'Szeth could have given her away twice.' }],
  },
  {
    between: ['stump', 'mik'],
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'The Stump heals him and calls him a cheat, because he must have been pretending.',
      },
    ],
  },
  {
    between: ['mik', 'mik-mother'],
    start: { kind: 'family', text: 'Mother and son.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: "Mik's mother left him so that he would eat. He forgives her before she can explain.",
      },
    ],
  },
  {
    between: ['stump', 'nale'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Darkness comes for her when the storm covers the noise. The Stump fights him with a stick.',
      },
    ],
  },
  {
    between: ['stump', 'mik-mother'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'To the Stump, a mother who leaves a child has no right to wait at the door.',
      },
    ],
  },
  {
    between: ['nale', 'pupils'],
    start: { kind: 'mentor', text: 'Darkness teaches that mercy is a mistake with good manners.' },
    stages: [
      { book: 1, kind: 'mentor', text: 'Darkness teaches that mercy is a mistake with good manners.' },
    ],
  },
  {
    between: ['nale', 'szeth'],
    start: { kind: 'mentor', text: 'Szeth follows him, and is given no answers.' },
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Darkness gave him back his life, and expects him to give it to the law.',
      },
    ],
  },
  {
    between: ['nale', 'arclo'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'They have known each other for a very long time. Darkness hunts, and Arclo watches.',
      },
    ],
  },
  {
    between: ['szeth', 'nightblood'],
    start: { kind: 'alliance', text: 'The sword is sure that Szeth will be very good at this.' },
    stages: [{ book: 1, kind: 'alliance', text: 'The sword is sure that Szeth will be very good at this.' }],
  },
  {
    between: ['szeth', 'pupils'],
    start: { kind: 'conflict', text: 'They look at him as one looks at a loaded crossbow.' },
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
    start: { kind: 'conflict', text: 'Wyndle begs her to stay away from this man.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'Wyndle begs her not to go near Darkness, and goes with her.' },
    ],
  },
  {
    between: ['arclo', 'stump'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Arclo is the one who tells the girl whom she should have been watching.',
      },
    ],
  },
];
