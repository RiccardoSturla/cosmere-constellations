import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // The man who runs
  {
    character: 'sigzil',
    name: 'Nomad',
    intro:
      'A man who has just fallen onto a planet where the sunrise melts the ground. Somebody is after him, and he has to leave again soon.',
    wiki: 'Nomad',
    group: 'nomad',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'A man who cannot stop',
        text: 'He jumps from planet to planet, a step ahead of an army. He is not allowed to fight, he has broken an oath, and he does not want to care about anyone. He had another name once. The people here give him a new one: Zellion.',
        powers:
          'He turns the light he takes in into strength, and with enough of it he jumps to another world. He cannot hurt anybody: his arms refuse.',
        also: ['Zellion', 'The Sunlit Man'],
      },
    ],
  },
  {
    character: '12124',
    name: 'Auxiliary',
    intro:
      "A voice in Nomad's head, dry and friendly, that calls itself a knight and turns into any tool he asks for.",
    wiki: 'Auxiliary',
    group: 'nomad',
    weight: 8,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The knight, the voice',
        text: 'What is left of a spren: a voice in his head who talks like a hero of romance, and becomes any tool he needs. In the end he spends what remains of himself, so that others can live.',
        powers:
          'What is left of a spren: he becomes metal of any shape. Every jump and every shape uses some of him up.',
        also: ['Aux'],
      },
    ],
  },
  {
    character: 'hoid',
    name: 'Wit',
    intro: 'A man who appears as an image made of light, with a joke ready.',
    late: true,
    wiki: 'Hoid',
    group: 'nomad',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'A face made of light',
        text: 'He was his master, and he left him something dangerous to carry. He comes from far away to say that he is sorry, and to ask how the story is going.',
      },
    ],
  },
  {
    character: 'night-brigade',
    name: 'The Night Brigade',
    intro: 'An army without a country that hunts Nomad from world to world.',
    group: 'nomad',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The ones who follow him',
        text: 'They use the dead as soldiers. They want what he carried, and they do not get tired.',
      },
    ],
  },
  // Beacon
  {
    character: 'rebeke',
    name: 'Rebeke',
    intro: 'A young woman of Beacon whose sister was taken by the Cinder King.',
    wiki: 'Rebeke_Salvage',
    group: 'beacon',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'The youngest leader',
        text: 'She has lost a brother and a sister to the Cinder King. She does not believe in the stranger, but she believes that he can drive. She ends up at the head of her people because she said that she was.',
        also: ['Rebeke Salvage', 'Sunlit One'],
      },
    ],
  },
  {
    character: 'elegy',
    name: 'Elegy',
    intro: "Rebeke's elder sister, who has a glowing coal in her chest and attacks whoever comes near.",
    wiki: 'Elegy',
    group: 'beacon',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'The leader they lost',
        text: 'She founded a city of free people, and came back from the enemy with a coal in place of a heart. She does not remember her sister. She does remember how to be stubborn.',
        powers: 'Charred: the coal in her chest gives her strength and rage, and took her memories.',
      },
    ],
  },
  {
    character: 'zeal',
    name: 'Zeal',
    intro: 'A very small man of Beacon, always the first to say yes to a dangerous plan.',
    wiki: 'Zeal',
    group: 'beacon',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The one who gets in',
        text: "The smallest man of Beacon leads the riskiest jobs. He steals a key from the enemy's own ship.",
      },
    ],
  },
  {
    character: 'contemplation',
    name: 'Contemplation',
    intro: 'One of the three old women who govern Beacon together.',
    wiki: 'Contemplation',
    group: 'beacon',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Elder',
        text: 'One of the three who lead Beacon. She was the first to say that the stranger may be the man of the legend.',
      },
    ],
  },
  {
    character: 'compassion',
    name: 'Compassion',
    intro: 'One of the three old women who govern Beacon together.',
    wiki: 'Compassion',
    group: 'beacon',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Elder',
        text: 'She is the gentlest of the three. She notices that the hero has not slept.',
      },
    ],
  },
  {
    character: 'confidence',
    name: 'Confidence',
    intro: 'One of the three old women who govern Beacon together.',
    wiki: 'Confidence',
    group: 'beacon',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Elder',
        text: 'She has been right for eighty years, and does not see why she should stop.',
      },
    ],
  },
  {
    character: 'jeffrey',
    name: 'Jeffrey Jeffrey',
    intro: 'A worried man of Beacon who keeps the lists.',
    wiki: 'Jeffrey_Jeffrey',
    group: 'beacon',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'A man with a clipboard',
        text: 'He counts ships, fuel and people, and is the one who has to say that there is not enough.',
      },
    ],
  },
  {
    character: 'solemnity',
    name: 'Solemnity Divine',
    intro: 'An engineer of Beacon.',
    wiki: 'Solemnity_Divine',
    group: 'beacon',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Engineer',
        text: 'She is asked to change every engine of a city, in flight, before dawn.',
      },
    ],
  },
  // The other cities
  {
    character: 'cinder-king',
    name: 'The Cinder King',
    intro: 'The ruler of Union, a city of ships that never stops flying ahead of the sun.',
    wiki: 'Cinder_King',
    group: 'cities',
    weight: 8,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Tyrant',
        text: 'His eyes glow, and so does his chest. He keeps the peace by choosing who will be left for the sunrise. He wants what the stranger has, and gets what he deserves.',
        powers: 'A coal burns in his chest, and he commands everybody who carries one.',
      },
    ],
  },
  {
    character: 'charred',
    name: 'The Charred',
    intro: 'The soldiers of the Cinder King, each with a burning coal in place of a heart.',
    wiki: 'Charred',
    group: 'cities',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Soldiers with a coal in the chest',
        text: 'They were people whom somebody loved. The coal burns away the name first.',
        powers: 'Strength and rage, fed by the coal.',
      },
    ],
  },
  {
    character: 'scadrians',
    name: 'The Scadrians',
    intro:
      'Strangers who live hidden under the ground of this planet, with better machines than anybody else.',
    late: true,
    group: 'cities',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Scientists behind a door',
        text: 'The refuge of the legend is a laboratory with polite people in it. They would like to study everything, and help with nothing.',
      },
    ],
  },
];
