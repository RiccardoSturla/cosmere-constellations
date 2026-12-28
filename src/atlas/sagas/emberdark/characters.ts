import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // First of the Sun
  {
    character: 'dusk',
    name: 'Dusk',
    intro:
      'A trapper from the islands of the Eelakin, who used to live alone among monsters. Now there is hardly any danger left, and no work for him.',
    wiki: 'Sixth_of_the_Dusk_%28character%29',
    group: 'sun',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'A trapper with nothing left to trap',
        text: 'His island is a park now, and visitors ask him to look dangerous. To keep his people free he paddles a canoe into a dark that has no shore, and learns to feel its currents. No machine can do it. He comes back as the first navigator in an age, and signs on with a crew of strangers.',
        powers:
          'His bird shows him the ways he could die. In the emberdark he finds his way without any instrument.',
        also: ['Sixth of the Dusk'],
      },
    ],
  },
  {
    character: 'vathi',
    name: 'Vathi',
    intro:
      "The president of Dusk's people, and his friend. She has to deal with visitors who are much stronger than she is.",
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
    intro: "Dusk's black bird, who shows him his own corpse wherever he could die.",
    wiki: 'Sak',
    group: 'sun',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The bird who sees corpses',
        text: 'She has shown him his own death for years. Now she shows him something worse: his friend, old and obedient, ruling for somebody else.',
        powers: 'Aviar: she gives a glimpse of the death that is near, and lately of more than that.',
      },
    ],
  },
  {
    character: 'kokerlii',
    name: 'Kokerlii',
    intro: "Dusk's other bird, bright and noisy, who has died before the story starts.",
    wiki: 'Kokerlii',
    group: 'sun',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The bright one he lost',
        text: 'He is gone before the story starts, and the house is much too quiet.',
        powers: "Aviar: he used to hide his friend's mind.",
      },
    ],
  },
  {
    character: 'patji',
    name: 'Patji',
    intro:
      'The most dangerous island of the Eelakin, which trappers called Father. It has been made safe for visitors.',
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
    intro: 'A hero of the old Eelakin songs, who led his people across the dark to their islands.',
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
    intro: 'A monster in the old Eelakin songs, a serpent as long as an island.',
    wiki: 'Dakwara',
    group: 'sun',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The serpent that guards the way',
        text: 'A piece of a god that has become what stories say it is. It drowns the frightened. It listens to somebody who knows its story.',
        powers: "It is made of a god's power, shaped by what people say about it.",
      },
    ],
  },
  // The Dynamic
  {
    character: 'starling',
    name: 'Starling',
    intro:
      'A dragon forced to live as a young woman, with white hair and silver cuffs on her wrists. She is the first officer of a starship, the Dynamic.',
    wiki: 'Starling',
    group: 'crew',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'A dragon who may not be one',
        text: 'She was exiled in the shape of a girl, with silver on her wrists. She works on a ship that is falling to pieces, for a crew that nobody else would take. When she is offered her wings she spends them on their escape, and is still the brightest thing in the dark.',
        powers: 'Dragon: without the cuffs she would fly, and hear the prayers of those who trust her.',
        also: ['Illistandrista'],
      },
    ],
  },
  {
    character: 'nazh',
    name: 'Nazh',
    intro: 'The security officer of the Dynamic: a gentleman, extremely well dressed, and a ghost.',
    wiki: 'Nazh',
    group: 'crew',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'A dead man with good manners',
        text: 'He guards the ship. He walks through walls, and is offended by most of what he finds behind them.',
        powers: 'Shade: he passes through walls, and fire and blood are dangerous for him.',
        also: ['Nazrilof'],
      },
    ],
  },
  {
    character: 'zeetzi',
    name: 'ZeetZi',
    intro: 'The engineer of the Dynamic, with feathers instead of hair and a bad feeling about everything.',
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
    intro: 'The doctor of the Dynamic, a private person who prefers not to say what they are.',
    wiki: 'Chrysalis',
    group: 'crew',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'A doctor made of insects',
        text: 'One mind in hundreds of small bodies. The others of that kind keep watch over worlds, and this one has walked out.',
        powers: 'One of the Sleepless: a swarm of small creatures with a single mind.',
      },
    ],
  },
  {
    character: 'leonore',
    name: 'Leonore',
    intro: 'The pilot of the Dynamic, who deserted from an army of the Malwish.',
    group: 'crew',
    weight: 3,
    entries: [{ book: 1, role: 'The pilot', text: 'She used to fly for an army, and left without asking.' }],
  },
  {
    character: 'aditil',
    name: 'Aditil',
    intro: 'A young engineer aboard the Dynamic, whose bond with an aether was broken.',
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
    intro: 'The arcanist of the Dynamic, who studies how powers work and has never had one.',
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
    character: 'crow',
    name: 'Captain Crow',
    intro: 'The captain of the Dynamic. Nobody aboard likes her, and she does not mind.',
    group: 'crew',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The captain nobody wanted',
        text: 'She belongs to a dragon, by contract, and he has given her a ship to run. She counts what a rescue would cost, and decides to let a family die. The crew decides to have another captain.',
      },
    ],
  },
  {
    character: 'hoid',
    name: 'Hoid',
    intro:
      "The owner of the Dynamic and Starling's old teacher. He went away, and has not said when he will be back.",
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
    intro: 'An officer of the Malwish army from Scadrial, very polite and very well armed.',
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
    intro: 'People from richer worlds, who come down from the sky to sell protection.',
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
    intro: "Starling's uncle, one of the oldest dragons alive.",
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
    intro: 'A dragon who does business on many worlds. The Dynamic owes him a great deal of money.',
    wiki: 'Xisisrefliel',
    group: 'powers',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The dragon who owns the debt',
        text: 'He is a businessman. She has a little time to find something worth more than fifty years of her life.',
        powers: 'Dragon, and nobody has taken his wings.',
      },
    ],
  },
];
