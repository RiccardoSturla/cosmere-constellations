import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // Those who would not leave
  {
    character: 'kelsier',
    name: 'Kelsier',
    wiki: 'Kelsier',
    group: 'crew',
    weight: 10,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'A dead man who says no',
        text: 'He dies in the square and refuses to go any further. For the rest of the story that everybody knows he is there, one step behind it: he pushes, he shouts at people who cannot hear him, and for a moment he holds the power of a god. In the end he gives it away, and starts to look for a way back.',
      },
    ],
  },
  {
    character: 'vin',
    name: 'Vin',
    wiki: 'Vin',
    group: 'crew',
    weight: 8,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The girl he left behind',
        text: 'He watches her become what he could not be. When she can finally see him, she tells him the truth about himself, and goes on with Elend.',
      },
    ],
  },
  {
    character: 'elend',
    name: 'Elend Venture',
    wiki: 'Elend_Venture',
    group: 'crew',
    weight: 5,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The nobleman she chose',
        text: 'Kelsier never understood why she loved him. He has to admit that he was wrong, once they are both dead.',
      },
    ],
  },
  {
    character: 'spook',
    name: 'Spook',
    wiki: 'Spook',
    group: 'crew',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The one who can hear',
        text: 'A piece of metal lets the god of destruction into his head. A dead friend tells him to pull it out. Years later the same voice asks for a very strange favour.',
      },
    ],
  },
  {
    character: 'marsh',
    name: 'Marsh',
    wiki: 'Marsh',
    group: 'crew',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The brother',
        text: 'He belongs to Ruin now, except for one instant. In that instant he tears an earring away, and it is enough.',
      },
    ],
  },
  {
    character: 'sazed',
    name: 'Sazed',
    wiki: 'Sazed',
    group: 'crew',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The one nobody expected',
        text: 'Kelsier waits for a hero with a sword. The last one standing is a scholar with a book, and he puts the world in order.',
      },
    ],
  },
  {
    character: 'lord-ruler',
    name: 'The Lord Ruler',
    wiki: 'Rashek',
    group: 'crew',
    weight: 4,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'A tyrant on his way out',
        text: 'Even he passes through, on his way to whatever comes next. He tells Kelsier that he has destroyed more than he knows.',
      },
    ],
  },
  {
    character: 'goradel',
    name: 'Goradel',
    wiki: 'Goradel',
    group: 'crew',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The messenger',
        text: 'He runs across a burning country with a letter made of metal. It never arrives as intended, and it still arrives.',
      },
    ],
  },
  // Gods
  {
    character: 'preservation',
    name: 'Preservation',
    wiki: 'Preservation',
    group: 'powers',
    weight: 8,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'A god who is coming apart',
        text: 'Kelsier calls him Fuzz, because his edges are blurred. He catches the last sparks of the dying and forgets what he was saying. His plan is older than the empire, and he will not live to see it.',
      },
    ],
  },
  {
    character: 'ruin',
    name: 'Ruin',
    wiki: 'Ruin',
    group: 'powers',
    weight: 8,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The prisoner of the Well',
        text: "He has a man's face, a friendly voice, and all the time in the world. He enjoys talking to somebody who can finally answer back.",
      },
    ],
  },
  // People from elsewhere
  {
    character: 'hoid',
    name: 'The Drifter',
    wiki: 'Hoid',
    group: 'walkers',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The Drifter',
        text: 'He arrives at the Well on a raft, with a purpose and a bag. Kelsier tries to stop him and takes the worst beating of his death.',
      },
    ],
  },
  {
    character: 'khriss',
    name: 'Khriss',
    wiki: 'Khriss',
    group: 'walkers',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'Scholar from another world',
        text: 'She explains to a ghost what gods are made of, over a fire, in a sea of mist. She was born under a sun that never sets.',
      },
    ],
  },
  {
    character: 'nazh',
    name: 'Nazh',
    wiki: 'Nazh',
    group: 'walkers',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'Her assistant',
        text: 'He is dressed for a dinner and armed for everything else. He comes from a land of ghosts, and he does not like to meet one here.',
      },
    ],
  },
  {
    character: 'alonoe',
    name: 'Alonoe',
    wiki: 'Alonoe',
    group: 'walkers',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Lady of a fortress on the mist',
        text: 'Her people are old and patient. They are waiting for a god to die, with a jar to put him in.',
      },
    ],
  },
  {
    character: 'elrao',
    name: 'Elrao',
    wiki: 'Elrao',
    group: 'walkers',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'A guard of the fortress',
        text: 'He sees a monster at the gate, and it is only Kelsier with a very good act.',
      },
    ],
  },
];
