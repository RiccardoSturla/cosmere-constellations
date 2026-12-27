import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // First of the Sun
  {
    character: 'dusk',
    name: 'Dusk',
    wiki: 'Sixth_of_the_Dusk_%28character%29',
    group: 'sun',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'A trapper with nothing left to trap',
        text: 'His island is a park now, and visitors ask him to look dangerous. To keep his people free he paddles a canoe into a dark that has no shore, and learns to feel its currents. No machine can do it. He comes back as the first navigator in an age, and signs on with a crew of strangers.',
      },
    ],
  },
  {
    character: 'vathi',
    name: 'Vathi',
    wiki: 'Vathi',
    group: 'sun',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'The president',
        text: 'She leads a people that everybody wants to help, for a price. Twice a day she is polite to those who could take everything. She sends the only man who never learned to be polite.',
      },
    ],
  },
  {
    character: 'sak',
    name: 'Sak',
    wiki: 'Sak',
    group: 'sun',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The bird who sees corpses',
        text: 'She has shown him his own death for years. Now she shows him something worse: his friend, old and obedient, ruling for somebody else.',
      },
    ],
  },
  {
    character: 'kokerlii',
    name: 'Kokerlii',
    wiki: 'Kokerlii',
    group: 'sun',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The bright one he lost',
        text: 'He is gone before the story starts, and the house is much too quiet.',
      },
    ],
  },
  {
    character: 'patji',
    name: 'Patji',
    wiki: 'Patji',
    group: 'sun',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The Father, with a ticket office',
        text: 'The island no longer kills anybody on purpose. There is a pool at its heart, and it was always a door.',
      },
    ],
  },
  {
    character: 'cakoban',
    name: 'Cakoban',
    wiki: 'Cakoban',
    group: 'sun',
    weight: 4,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The navigator in the old songs',
        text: 'Every child knows that he sailed where there was no sea. It turns out that the song is a map.',
      },
    ],
  },
  {
    character: 'dakwara',
    name: 'The Dakwara',
    wiki: 'Dakwara',
    group: 'sun',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The serpent that guards the way',
        text: 'A piece of a god that has become what stories say it is. It drowns the frightened. It listens to somebody who knows its story.',
      },
    ],
  },
  // The Dynamic
  {
    character: 'starling',
    name: 'Starling',
    wiki: 'Starling',
    group: 'crew',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'A dragon who may not be one',
        text: 'She was exiled in the shape of a girl, with silver on her wrists. She works on a ship that is falling to pieces, for a crew that nobody else would take. When she is offered her wings she spends them on their escape, and is still the brightest thing in the dark.',
      },
    ],
  },
  {
    character: 'nazh',
    name: 'Nazh',
    wiki: 'Nazh',
    group: 'crew',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'A dead man with good manners',
        text: 'He guards the ship. He walks through walls, and is offended by most of what he finds behind them.',
      },
    ],
  },
  {
    character: 'zeetzi',
    name: 'ZeetZi',
    wiki: 'ZeetZi',
    group: 'crew',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The one who keeps it flying',
        text: 'He has feathers for hair and a list of everything that is about to break. It is a long list.',
      },
    ],
  },
  {
    character: 'chrysalis',
    name: 'Chrysalis',
    wiki: 'Chrysalis',
    group: 'crew',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'A doctor made of insects',
        text: 'One mind in hundreds of small bodies. The others of that kind keep watch over worlds, and this one has walked out.',
      },
    ],
  },
  {
    character: 'leonore',
    name: 'Leonore',
    group: 'crew',
    weight: 3,
    entries: [{ book: 1, role: 'The pilot', text: 'She used to fly for an army, and left without asking.' }],
  },
  {
    character: 'aditil',
    name: 'Aditil',
    group: 'crew',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The young engineer',
        text: 'New aboard, and still surprised that the ship works at all.',
      },
    ],
  },
  {
    character: 'ed',
    name: 'Ed',
    group: 'crew',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'The arcanist',
        text: 'He understands why the engine runs, which is not the same as making it run.',
      },
    ],
  },
  {
    character: 'captain',
    name: 'The acting captain',
    group: 'crew',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The one who counts the money',
        text: 'Somebody has to hold the ship while its master is away, and its debts as well.',
      },
    ],
  },
  {
    character: 'hoid',
    name: 'Hoid',
    wiki: 'Hoid',
    group: 'crew',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The master who is not there',
        text: 'The ship is his and so was the idea. He taught Starling half of what she knows, and then went out. He turns up once, where nobody can really be.',
      },
    ],
  },
  // Those who want something
  {
    character: 'dajer',
    name: 'Colonel Dajer',
    wiki: 'Dajer',
    group: 'powers',
    weight: 7,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'A soldier from Scadrial',
        text: 'He has found the door to a world full of useful birds, and means to own it before anybody else does. He counts guns. He does not count the serpent.',
      },
    ],
  },
  {
    character: 'ones-above',
    name: 'The Ones Above',
    wiki: 'Ones_Above',
    group: 'powers',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'Two empires with one smile',
        text: 'They come from two worlds that are at war without saying so, and each offers its protection from the other.',
      },
    ],
  },
  {
    character: 'frost',
    name: 'Frost',
    wiki: 'Frost',
    group: 'powers',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The oldest dragon',
        text: 'He gave his niece her first flight, and stands behind the sentence that took it away. Nobody has ever hurried him.',
      },
    ],
  },
  {
    character: 'xisis',
    name: 'Xisis',
    wiki: 'Xisisrefliel',
    group: 'powers',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The dragon who owns the debt',
        text: 'He is a businessman. She has a little time to find something worth more than fifty years of her life.',
      },
    ],
  },
];
