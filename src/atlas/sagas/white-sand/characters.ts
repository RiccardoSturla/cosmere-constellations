import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // The Diem
  {
    character: 'kenton',
    name: 'Kenton',
    intro:
      'The son of the Lord Mastrell, leader of the sand masters. He has very little power, and refuses to give up.',
    wiki: 'Kenton',
    group: 'diem',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'The weakest sand master',
        text: 'He can command one ribbon of sand, when others command dozens. He does things with it that nobody thought of. An ambush kills almost everybody he knows, and he has a few days to keep his order alive in front of a council that wants it gone.',
        powers: 'Sand master: he makes ribbons of sand move, and pays for it with the water in his body.',
      },
    ],
  },
  {
    character: 'praxton',
    name: 'Praxton',
    intro: "The Lord Mastrell, head of the Diem, the order of the sand masters. He is Kenton's father.",
    wiki: 'Praxton',
    group: 'diem',
    weight: 6,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Lord Mastrell, father',
        text: 'He is the most powerful man of the Diem, and ashamed of a son who will not give up. He dies in the ambush, before either of them can say it properly.',
        powers: 'Sand master, the strongest of his time.',
      },
    ],
  },
  {
    character: 'drile',
    name: 'Drile',
    intro: 'A powerful sand master who despises Kenton and does not hide it.',
    wiki: 'Drile',
    group: 'diem',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The rival',
        text: 'Great talent, greater ambition. He thinks that sand mastery is something to sell, and that a weak man should not lead.',
        powers: 'Sand master, one of the strongest.',
      },
    ],
  },
  {
    character: 'elorin',
    name: 'Elorin',
    intro: 'A mastrell who has always had a kind word for Kenton.',
    wiki: 'Elorin',
    group: 'diem',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The reasonable one',
        text: 'He has been kind to Kenton. Kenton will have to think about that kindness again.',
        powers: 'Sand master.',
      },
    ],
  },
  {
    character: 'dirin',
    name: 'Dirin',
    intro: 'A young sand master with a weak gift and a good heart.',
    wiki: 'Dirin',
    group: 'diem',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The friend',
        text: 'He has little talent and no bad thoughts. Somebody has to do the accounts of a ruined order, and he can.',
        powers: 'Sand master, though only just.',
      },
    ],
  },
  // The council of Lossand
  {
    character: 'ais',
    name: 'Ais',
    intro: 'A Trackt, an officer of the law in Lossand. She is strict, devout, and good at her work.',
    wiki: 'Ais',
    group: 'council',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'Officer of the law',
        text: 'She is a believer, and her god hates sand masters. Her orders are to protect one. She does it with her teeth clenched.',
      },
    ],
  },
  {
    character: 'heelis',
    name: 'Heelis',
    intro: 'The Lady Judge, one of the members of the Taisha, the council that governs Lossand.',
    wiki: 'Heelis',
    group: 'council',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Lady Judge',
        text: 'She gives him time, and nothing else. In a council like that, it is a great deal.',
      },
    ],
  },
  {
    character: 'vey',
    name: 'Vey',
    intro: 'The Lord Merchant, the member of the council who counts money.',
    wiki: 'Vey',
    group: 'council',
    weight: 3,
    entries: [
      { book: 1, role: 'Lord Merchant', text: 'He adds up what the Diem owes, and likes the total.' },
    ],
  },
  {
    character: 'delius',
    name: 'Delius',
    intro: 'The Lord Admiral, the member of the council who is hardest to find.',
    wiki: 'Delius',
    group: 'council',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Lord Admiral',
        text: 'He does not come to meetings, and he prefers his ships and his amusements.',
      },
    ],
  },
  {
    character: 'nteese',
    name: "N'Teese",
    intro: 'A young guide in Kezare, who shows foreigners around for a price.',
    wiki: 'N%27Teese',
    group: 'council',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Guide with a price',
        text: 'She knows every alley of the city, and every one of them costs something.',
      },
    ],
  },
  {
    character: 'aarik',
    name: 'Aarik',
    intro: "Kenton's childhood friend, away for years.",
    wiki: 'Aarik',
    group: 'council',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'A friend from before',
        text: 'He grew up with Kenton. He comes back with a smile, and with nothing to say about the years in between.',
      },
    ],
  },
  // From the dark side
  {
    character: 'khriss',
    name: 'Khriss',
    intro:
      'A duchess from Darkside, the half of the planet where the sun never rises. She has crossed over to look for somebody.',
    wiki: 'Khriss',
    group: 'dark',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'Duchess and scholar',
        text: 'She comes from the side of the planet where the sun is a story. She looks for the man she was going to marry, and for the magic that he was after. She finds the second one, and falls in love with asking questions.',
      },
    ],
  },
  {
    character: 'baon',
    name: 'Baon',
    intro: 'A warrior from Darkside who protects Khriss on her journey.',
    wiki: 'Baon',
    group: 'dark',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'Her guard',
        text: 'He carries strange weapons and says little. He understands these deserts far too well for a man who has just arrived.',
        powers: 'At the very end the sand answers him too, and better than it answers most masters.',
      },
    ],
  },
  {
    character: 'acron',
    name: 'Jon Acron',
    intro: 'A stout professor from Darkside, who travels with Khriss and has an opinion on everything.',
    wiki: 'Jon_Acron',
    group: 'dark',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Professor',
        text: 'He has read everything about the bright side of the world, and most of it is wrong. He is delighted all the same.',
      },
    ],
  },
  {
    character: 'cynder',
    name: 'Cynder',
    intro: 'A professor of languages from Darkside, who travels with Khriss and says little.',
    wiki: 'Cynder',
    group: 'dark',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The other professor',
        text: 'He studies languages and says little, which makes one of them.',
      },
    ],
  },
  {
    character: 'gevalden',
    name: 'Gevalden',
    intro: 'A prince from Darkside who crossed over to look for the sand mages, and did not come back.',
    wiki: 'Gevalden',
    group: 'dark',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The missing prince',
        text: 'He went to look for sand masters, to save his country from an empire. Nobody has heard from him since.',
        also: ['Gevin'],
      },
    ],
  },
  {
    character: 'loaten',
    name: 'Loaten',
    intro: 'A Darksider who lives in Kezare, and whom other Darksiders fear.',
    wiki: 'Loaten',
    group: 'dark',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The darksider who stayed',
        text: 'He has built a small kingdom among the exiles of Kezare. People say his name in a low voice.',
      },
    ],
  },
  {
    character: 'hoid',
    name: 'Hoid',
    intro: 'A face in the background, playing an instrument.',
    late: true,
    wiki: 'Hoid',
    group: 'dark',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'A musician in the background',
        text: 'He is never named and never speaks. Look for him in the drawings, where nobody else is looking.',
      },
    ],
  },
];
