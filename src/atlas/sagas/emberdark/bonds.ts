import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['dusk', 'vathi'],
    start: {
      kind: 'alliance',
      text: 'Vathi has learned to rule, and Dusk has learned to finish a sentence.',
    },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Vathi has learned to rule, and Dusk has learned to finish a sentence. They still do not agree, and she trusts nobody more.',
      },
    ],
  },
  {
    between: ['dusk', 'sak'],
    start: { kind: 'alliance', text: 'Dusk has always looked away from the corpses she shows him.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Dusk has always looked away from the corpses she shows him. This time he goes to look.',
      },
    ],
  },
  {
    between: ['dusk', 'kokerlii'],
    start: { kind: 'alliance', text: 'Dusk still leaves out a piece of fruit.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Dusk still leaves out a piece of fruit.' }],
  },
  {
    between: ['dusk', 'patji'],
    start: {
      kind: 'family',
      text: 'The Father taught him to survive. Nobody taught him what to do afterwards.',
    },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'The Father taught him to survive. Nobody taught him what to do afterwards.',
      },
    ],
  },
  {
    between: ['dusk', 'cakoban'],
    stages: [
      { book: 1, kind: 'mentor', text: 'Dusk follows a man dead for centuries, by the shape of his song.' },
    ],
  },
  {
    between: ['dusk', 'dakwara'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Dusk tells the serpent who it is. It decides to believe him.' },
    ],
  },
  {
    between: ['dusk', 'starling'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'A man who hardly talks and a dragon who cannot stop. Each has what the other needs to get home.',
      },
    ],
  },
  {
    between: ['dusk', 'dajer'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The colonel has guns and a tunnel. The trapper has been in worse places before breakfast.',
      },
    ],
  },
  {
    between: ['dusk', 'ones-above'],
    start: { kind: 'conflict', text: 'Dusk does not trust what they are selling.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The visitors want to buy birds. Dusk finds something else to sell, and only his people have it.',
      },
    ],
  },
  {
    between: ['dusk', 'chrysalis'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Dusk has met many things that wanted to be one creature. This is the first with good advice.',
      },
    ],
  },
  {
    between: ['dusk', 'nazh'],
    stages: [{ book: 1, kind: 'alliance', text: 'Neither wastes words, and one of them is dead.' }],
  },
  {
    between: ['vathi', 'ones-above'],
    start: { kind: 'conflict', text: 'Vathi smiles, and counts the days until they stop smiling.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'Vathi smiles, and counts the days until they stop smiling.' },
    ],
  },
  {
    between: ['vathi', 'sak'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'A bird has shown what she may become. She asks to be told about it twice.',
      },
    ],
  },
  {
    between: ['vathi', 'dakwara'],
    stages: [{ book: 1, kind: 'alliance', text: 'What guards the door now guards it for her people.' }],
  },
  {
    between: ['vathi', 'patji'],
    start: { kind: 'alliance', text: 'Vathi studied the island, then had to put a fence around it.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Vathi studied the island, then saved it, then had to put a fence around it.',
      },
    ],
  },
  {
    between: ['patji', 'sak'],
    stages: [{ book: 1, kind: 'alliance', text: "Sak's gift was born in Patji's pool." }],
  },
  {
    between: ['patji', 'cakoban'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Cakoban went through the door before there was a legend to tell where it was.',
      },
    ],
  },
  {
    between: ['cakoban', 'dakwara'],
    start: { kind: 'conflict', text: 'In the songs, a hero and a monster.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Cakoban held the way open, the Dakwara held it shut, and the songs have mixed them up.',
      },
    ],
  },
  {
    between: ['cakoban', 'frost'],
    stages: [
      { book: 1, kind: 'alliance', text: 'An old letter, signed by somebody who does not write to people.' },
    ],
  },
  {
    between: ['starling', 'frost'],
    start: { kind: 'family', text: 'Uncle and niece.' },
    stages: [{ book: 1, kind: 'family', text: 'Frost is her uncle, and he let it happen.' }],
  },
  {
    between: ['starling', 'hoid'],
    start: { kind: 'mentor', text: 'Hoid taught her, and then left her with his ship.' },
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Hoid told her that a person is what they do when the magic is gone. Starling would like to tell him what she thinks of that.',
      },
    ],
  },
  {
    between: ['starling', 'nazh'],
    start: { kind: 'alliance', text: 'Nazh calls it security. It is mostly worry.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Nazh calls it security. It is mostly worry.' }],
  },
  {
    between: ['starling', 'zeetzi'],
    start: {
      kind: 'alliance',
      text: 'Starling says that it will hold, and ZeetZi explains why it will not.',
    },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Starling says that it will hold. ZeetZi explains why it will not, and makes it hold.',
      },
    ],
  },
  {
    between: ['starling', 'chrysalis'],
    stages: [{ book: 1, kind: 'alliance', text: 'Two exiles who were once something larger.' }],
  },
  {
    between: ['starling', 'leonore'],
    start: { kind: 'alliance', text: 'Starling flew with wings, and Leonore flies with an engine.' },
    stages: [{ book: 1, kind: 'alliance', text: 'One flew with wings, the other flies with an engine.' }],
  },
  {
    between: ['starling', 'aditil'],
    start: { kind: 'alliance', text: 'Starling was new once, and remembers it.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Somebody was once kind to Starling on her first day, and she remembers how.',
      },
    ],
  },
  {
    between: ['starling', 'ed'],
    stages: [{ book: 1, kind: 'alliance', text: 'Ed has a theory about her chains. He has several.' }],
  },
  {
    between: ['starling', 'crow'],
    start: { kind: 'conflict', text: 'Crow counts the money, and Starling counts the people.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Crow will not pay for a rescue. The crew goes with Starling, and Starling ends up as captain.',
      },
    ],
  },
  {
    between: ['starling', 'dajer'],
    stages: [
      { book: 1, kind: 'conflict', text: 'Dajer holds her friends and puts a contract in front of her.' },
    ],
  },
  {
    between: ['starling', 'xisis'],
    stages: [
      { book: 1, kind: 'conflict', text: 'A wager between dragons: a door in the dark, or fifty years.' },
    ],
  },
  {
    between: ['nazh', 'dajer'],
    stages: [
      { book: 1, kind: 'conflict', text: 'There are ways to lock up even a shade, and Dajer knows them.' },
    ],
  },
  {
    between: ['nazh', 'hoid'],
    stages: [{ book: 1, kind: 'alliance', text: 'Nazh has followed stranger masters, though not many.' }],
  },
  {
    between: ['chrysalis', 'dajer'],
    stages: [
      { book: 1, kind: 'conflict', text: "Dajer's soldiers find out how much of a doctor they can break." },
    ],
  },
  {
    between: ['zeetzi', 'leonore'],
    start: { kind: 'alliance', text: 'Leonore asks the engine for more, and ZeetZi hears about it.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Leonore asks the engine for more, and ZeetZi hears about it.' },
    ],
  },
  {
    between: ['zeetzi', 'aditil'],
    start: { kind: 'mentor', text: 'ZeetZi teaches her which noises are normal.' },
    stages: [{ book: 1, kind: 'mentor', text: 'ZeetZi teaches her which noises are normal.' }],
  },
  {
    between: ['zeetzi', 'ed'],
    start: { kind: 'alliance', text: 'Theory and practice, in the same small engine room.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Theory and practice, in the same small engine room.' }],
  },
  {
    between: ['crow', 'hoid'],
    start: { kind: 'alliance', text: 'Hoid left her the keys, and the bills.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Hoid left her the keys, and the bills.' }],
  },
  {
    between: ['crow', 'xisis'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Crow belongs to him, by contract, and he has put her where she can watch his money.',
      },
    ],
  },
  {
    between: ['dakwara', 'dajer'],
    stages: [
      { book: 1, kind: 'conflict', text: 'The Dakwara has never liked things that fly over its water.' },
    ],
  },
  {
    between: ['dajer', 'ones-above'],
    start: { kind: 'alliance', text: 'Dajer serves one half of them.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Dajer serves one half of them, and thinks that it is the only half.',
      },
    ],
  },
  {
    between: ['frost', 'xisis'],
    stages: [
      { book: 1, kind: 'alliance', text: 'They have known each other for longer than most countries last.' },
    ],
  },
  {
    between: ['frost', 'hoid'],
    stages: [{ book: 1, kind: 'conflict', text: 'Frost has asked him to stop, in writing.' }],
  },
  {
    between: ['sak', 'kokerlii'],
    start: { kind: 'alliance', text: 'Sak keeps to her own shoulder, and leaves the other one free.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Sak keeps to her own shoulder, and leaves the other one free.' },
    ],
  },
];
