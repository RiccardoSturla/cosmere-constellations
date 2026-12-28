import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // The Rock
  {
    character: 'tress',
    name: 'Tress',
    intro:
      'A girl who washes windows on a rock in a green sea made of spores. She collects cups, and likes her quiet life.',
    wiki: 'Tress',
    group: 'rock',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'A window washer with a frying pan',
        text: 'She collects cups and thinks before she speaks. When the boy she loves is taken, and nobody goes to fetch him, she gets into a barrel. She becomes a sprouter, a captain and a problem for a witch, and never stops being polite.',
        powers: 'Sprouter: she learns to make the spores grow into what she needs.',
        also: ['Glorf'],
      },
    ],
  },
  {
    character: 'charlie',
    name: 'Charlie',
    intro:
      "The duke's son, who pretends to be a groundskeeper so that Tress will talk to him. He tells stories, and is terrible with a sword.",
    wiki: 'Charlie',
    group: 'rock',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'The groundskeeper who was not one',
        text: 'He tells stories, and pretends to be somebody less important. He is taken by the Sorceress. A talking rat called Huck, who is afraid of everything, comes along on the journey. He would tell her who he is, if he could.',
        also: ['Huck'],
      },
    ],
  },
  {
    character: 'lem',
    name: 'Lem',
    intro: "Tress's father, who was hurt at work and can no longer do much of it.",
    group: 'rock',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Her father',
        text: "He lost his work on the docks, and none of his good sense. He helps his daughter to break the king's law.",
      },
    ],
  },
  {
    character: 'ulba',
    name: 'Ulba',
    intro: "Tress's mother, practical and worried.",
    group: 'rock',
    weight: 3,
    entries: [{ book: 1, role: 'Her mother', text: 'She worries in order, one thing at a time.' }],
  },
  {
    character: 'duke',
    name: 'The duke',
    intro: 'The lord of the Rock, a man who takes duels and marriages seriously.',
    group: 'rock',
    weight: 4,
    entries: [
      {
        book: 1,
        role: "Charlie's father",
        text: 'He has a son who does not fit, and exchanges him for one who does.',
      },
    ],
  },
  // The Crow's Song
  {
    character: 'crow',
    name: 'Captain Crow',
    intro: 'The captain of a pirate ship on the Emerald Sea, always thirsty, never kind.',
    wiki: 'Crow_%28Lumar%29',
    group: 'ship',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'Captain',
        text: 'The spores live in her blood. They protect her and they are drinking her dry, so she has nothing to lose and no reason to be kind. She has a plan, and it needs one brave girl to pay for it.',
        powers: 'Verdant spores live in her blood, and vines kill whoever tries to hurt her.',
      },
    ],
  },
  {
    character: 'fort',
    name: 'Fort',
    intro:
      "The quartermaster of the Crow's Song: a very large man who is deaf, and talks by writing on a board.",
    wiki: 'Fort',
    group: 'ship',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'Quartermaster',
        text: 'He does not hear, and he writes on a board that came from another world. A deal is a deal. He gives Tress a hot meal, and says that it was a good trade.',
      },
    ],
  },
  {
    character: 'ann',
    name: 'Ann',
    intro: "The carpenter of the Crow's Song, who loves guns and is not allowed near them.",
    wiki: 'Ann',
    group: 'ship',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'Carpenter',
        text: 'She loves cannons, and is not allowed near them. It turns out that she only needed spectacles.',
      },
    ],
  },
  {
    character: 'salay',
    name: 'Salay',
    intro: "The helmswoman of the Crow's Song, whom the crew obeys more gladly than the captain.",
    wiki: 'Salay',
    group: 'ship',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'Helmswoman',
        text: 'She is on this ship because she is looking for her father. She steers through a green sea as if she had an agreement with it.',
      },
    ],
  },
  {
    character: 'laggart',
    name: 'Laggart',
    intro: "The cannon master of the Crow's Song, and the captain's right hand.",
    wiki: 'Laggart',
    group: 'ship',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Cannon master',
        text: 'He is thin, he is rude, he is loyal to the wrong captain. He gets another chance, and is annoyed about it.',
      },
    ],
  },
  {
    character: 'dougs',
    name: 'The Dougs',
    intro: "The rest of the crew of the Crow's Song. Tress has trouble with their names.",
    group: 'ship',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The crew',
        text: 'There are many of them, and she is ashamed that she cannot tell them apart. So she calls them all Doug.',
      },
    ],
  },
  {
    character: 'ulaam',
    name: 'Ulaam',
    intro:
      "The ship's surgeon, a very polite creature with grey skin and red eyes, who would like to buy a part of you.",
    wiki: 'Ulaam',
    group: 'ship',
    weight: 5,
    entries: [
      {
        book: 1,
        role: "Ship's surgeon",
        text: 'He is grey, he is elegant, and he would like to buy your foot. He comes from a planet of ash, and he is here to keep an eye on a friend.',
        powers: 'Kandra: he can wear the body of anybody who is dead.',
      },
    ],
  },
  {
    character: 'hoid',
    name: 'Hoid',
    intro:
      "The cabin boy of the Crow's Song, an old man who says the most foolish things with a straight face.",
    wiki: 'Hoid',
    group: 'ship',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'Cabin boy',
        text: 'He wears socks with sandals and tells terrible jokes. A curse has taken his good taste and he cannot say so. He is also the one who tells this story, and in his opinion it is about cups.',
      },
    ],
  },
  // The two who grant wishes
  {
    character: 'sorceress',
    name: 'The Sorceress',
    intro: 'The witch who rules the Midnight Sea. Ships do not come back from there.',
    wiki: 'Riina',
    group: 'far',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'Lady of the Midnight Sea',
        text: 'She came from the sky and stayed because nothing here can hurt her. She changes people into things that amuse her. Nobody has ever arrived at her door in good company.',
        powers: 'A magic of signs from another world, which works on people as well as on doors.',
        also: ['Riina'],
      },
    ],
  },
  {
    character: 'xisis',
    name: 'Xisis',
    intro: 'A dragon who lives under the Crimson Sea. Few people think he is more than a story.',
    wiki: 'Xisisrefliel',
    group: 'far',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'A dragon with a laboratory',
        text: 'He lives under the red sea, and he gives you one wish if you leave him a servant. He is very busy, and does not like drama.',
        powers: 'Dragon: he can do almost anything, and prefers a contract.',
      },
    ],
  },
];
