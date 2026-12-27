import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // The island
  {
    character: 'dusk',
    name: 'Sixth of the Dusk',
    wiki: 'Sixth_of_the_Dusk_%28character%29',
    group: 'island',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'Trapper',
        text: 'He lives alone on an island that tries to kill him every day, and calls it Father. His bird shows him his own corpse, so that he can avoid it. For the first time in years he has to save somebody who talks.',
      },
    ],
  },
  {
    character: 'sak',
    name: 'Sak',
    wiki: 'Sak',
    group: 'island',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'A black bird with a bad gift',
        text: 'She shows the ways in which he could die. On the day when there are too many corpses to count, he understands that something else has arrived.',
      },
    ],
  },
  {
    character: 'kokerlii',
    name: 'Kokerlii',
    wiki: 'Kokerlii',
    group: 'island',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'A bright bird, very pleased with itself',
        text: 'He hides the thoughts of his friend from everything that hunts by listening. He asks for fruit in return.',
      },
    ],
  },
  {
    character: 'patji',
    name: 'Patji',
    wiki: 'Patji',
    group: 'island',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The Father',
        text: 'An island, a god, a teacher with one method. Trappers give him their names, and he keeps most of them.',
      },
    ],
  },
  {
    character: 'uncle',
    name: "Dusk's uncle",
    group: 'island',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The one who taught him',
        text: 'He made a trapper out of a boy, and the island took him.',
      },
    ],
  },
  // Those who come from the sea
  {
    character: 'vathi',
    name: 'Vathi',
    wiki: 'Vathi',
    group: 'company',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'Scholar of the company',
        text: "She was a trapper's apprentice, and left. She comes back with machines and a notebook, and she is right about everything that Dusk does not want to hear.",
      },
    ],
  },
  {
    character: 'company',
    name: 'The company',
    group: 'company',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Men with a wall and guns',
        text: 'They build a fort on the beach. The island lets them, for about one evening.',
      },
    ],
  },
  {
    character: 'ones-above',
    name: 'The Ones Above',
    wiki: 'Ones_Above',
    group: 'company',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'People from the stars',
        text: 'They follow the rules: nobody may sell to a people who cannot fly yet. Somebody has left a machine where it was sure to be found.',
      },
    ],
  },
];
