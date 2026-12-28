import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // On the run
  {
    character: 'lift',
    name: 'Lift',
    intro:
      "A girl of about thirteen, though she says ten, who steals food and turns it into magic. She has just run away from an emperor's palace.",
    wiki: 'Lift',
    group: 'run',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'The girl who left the palace',
        text: 'She had a bed, a roof and as much food as she could steal, so she ran. She says that she came to Yeddaw for the ten kinds of pancake. She is really there because a man called Darkness is there, and somebody like her is about to die.',
        powers:
          'Radiant of the Edgedancers: she slides on anything, makes things grow, and heals. Her Stormlight comes from food.',
      },
    ],
  },
  {
    character: 'wyndle',
    name: 'Wyndle',
    intro:
      'A spren who looks like a vine with a face, visible only to Lift. He would rather be growing chairs.',
    wiki: 'Wyndle',
    group: 'run',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'Her vine, and her conscience',
        text: 'He asks why at every corner, and would like to go back to where the chairs were. In the end he lets her hold him as a weapon, on the understanding that nobody gets hurt.',
        powers:
          'Cultivationspren, bonded to Lift. He can become a weapon, or anything else of metal, if she asks.',
      },
    ],
  },
  {
    character: 'yanagawn',
    name: 'Gawx',
    intro: 'The young emperor of Azir, whom Lift insists on calling by an older name.',
    wiki: 'Yanagawn',
    group: 'run',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'An emperor who misses his friend',
        text: 'She calls him by the name he had when he was a thief. He would have given her anything, and that was the trouble.',
        also: ['Yanagawn'],
      },
    ],
  },
  // Yeddaw
  {
    character: 'stump',
    name: 'The Stump',
    intro: 'The woman in charge of an orphanage in Yeddaw. The children are afraid of her.',
    wiki: 'Stump',
    group: 'city',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'The woman who runs the orphanage',
        text: 'She shouts, she counts every bowl, and people say that she sells what is left to the children. The children who come to her sick get better. She has never asked herself why.',
        powers: 'She heals children with Stormlight, without knowing it.',
      },
    ],
  },
  {
    character: 'mik',
    name: 'Mik',
    intro: 'A small boy who has just been left at the orphanage.',
    wiki: 'Mik',
    group: 'city',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'A boy left at the door',
        text: 'He was hurt in the head and could not speak. His mother left him because she could not feed him. One morning he remembers her.',
      },
    ],
  },
  {
    character: 'mik-mother',
    name: "Mik's mother",
    intro: 'A poor woman who has brought her son to the orphanage.',
    group: 'city',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'The one who comes back',
        text: 'She sits in the street outside, day after day, without the courage to knock.',
      },
    ],
  },
  {
    character: 'hauka',
    name: 'Hauka',
    intro: 'A captain of the guard at the gates of Yeddaw, with a great many forms to fill in.',
    wiki: 'Hauka',
    group: 'city',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Captain of the guard',
        text: 'She has to write a report about a thief, and she would rather face ten thieves. Then the storm comes from the wrong side, and she has better things to do.',
      },
    ],
  },
  {
    character: 'ghenna',
    name: 'Ghenna',
    intro: 'A scribe in the Grand Indicium, where Yeddaw keeps every report that comes in.',
    wiki: 'Ghenna',
    group: 'city',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'A scribe with no time to lose',
        text: 'She works where all the news of the land is copied down. A dirty child wants to use the most precious archive of the city, and has an emperor who will vouch for her.',
      },
    ],
  },
  {
    character: 'arclo',
    name: 'The old philosopher',
    intro: 'An old man who sits in the street and puts odd questions to whoever walks by.',
    wiki: 'Arclo',
    group: 'city',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'A man made of many',
        text: 'He sits in the street and asks what people were made for. Under his clothes there are hundreds of small creatures that have agreed to be one person, and they are older than the city.',
        powers: 'One of the Sleepless: a swarm of small creatures in the shape of a man.',
        also: ['Arclomedarian'],
      },
    ],
  },
  // The hunters
  {
    character: 'nale',
    name: 'Darkness',
    intro:
      'A tall officer with a pale mark on his cheek, who hunts people with strange powers and always has the right papers.',
    wiki: 'Nale',
    group: 'hunt',
    weight: 9,
    entries: [
      {
        book: 1,
        role: 'The Herald who kills to save the world',
        text: 'He believes that if no Radiant ever says the words, the enemy will never return. On a roof, in a storm of red lightning, a girl makes him look down. It has already returned. He weeps, and flies away.',
        powers: 'Herald: he has lived for thousands of years, and flies.',
        also: ['Nale', 'Nalan'],
      },
    ],
  },
  {
    character: 'pupils',
    name: 'The two pupils',
    intro: "A man and a woman in uniform who are learning Darkness's trade.",
    group: 'hunt',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Skybreakers in training',
        text: 'A man and a woman who follow orders and carry the right papers. They are told to find the one who heals people. They find the wrong one.',
      },
    ],
  },
  {
    character: 'szeth',
    name: 'Szeth',
    intro:
      'A bald man in white, with a black sword, who follows Darkness and does not seem to agree with him.',
    wiki: 'Szeth',
    group: 'hunt',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The assassin with a new master',
        text: 'He has died once and does not feel quite attached to the ground. He sees Lift where she hides and tells nobody. He has started to ask questions about the law he serves.',
        powers:
          'Darkness brought him back from the dead, and since then his body leaves a faint trail of light when it moves.',
      },
    ],
  },
  {
    character: 'nightblood',
    name: 'The black sword',
    intro: "A sword in a silver sheath which speaks into people's heads.",
    wiki: 'Nightblood',
    group: 'hunt',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'A voice that would like to help',
        text: 'It asks whether this girl is evil, and whether that man is evil. It is always hopeful.',
        powers: 'It destroys whatever it cuts, and feeds on the Light of the one who holds it.',
      },
    ],
  },
];
