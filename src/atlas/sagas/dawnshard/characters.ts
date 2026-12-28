import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // The ship
  {
    character: 'rysn',
    name: 'Rysn',
    intro:
      'A young Thaylen merchant who lost the use of her legs in a fall, and has just been given a ship of her own.',
    wiki: 'Rysn',
    group: 'ship',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'The owner of the Wandersail',
        text: 'She cannot walk, and everybody would like to help her too much. She takes a ship to an island that kills ships, for a queen who needs a passage and for a pet that is dying. She comes home with something in her mind that no mind should hold, and with orders never to say it.',
        powers:
          'She carries a Dawnshard, one of the four commands that made everything. She sees more colours, and must tell nobody.',
      },
    ],
  },
  {
    character: 'chiri',
    name: 'Chiri-Chiri',
    intro: "Rysn's larkin, a small winged creature with a shell, one of the last of its kind. She is ill.",
    wiki: 'Chiri-Chiri',
    group: 'ship',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'A larkin who will not eat',
        text: 'She has stopped flying and sleeps all day. Her kind came from that island, and what she needs is there.',
        powers: 'Larkin: she eats Stormlight.',
      },
    ],
  },
  {
    character: 'vstim',
    name: 'Vstim',
    intro: "Rysn's old master, a wealthy trader who taught her how to look at people from other lands.",
    wiki: 'Vstim',
    group: 'ship',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The master who gives away a ship',
        text: 'He could have bought her a quiet life. He bought her the largest ship in Thaylenah, and let her be afraid of it.',
      },
    ],
  },
  {
    character: 'drlwan',
    name: 'Drlwan',
    intro: 'The captain of the Wandersail, an experienced sailor under an owner who has never sailed.',
    wiki: 'Drlwan',
    group: 'ship',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The captain',
        text: 'She commands the crew and Rysn commands her, which neither of them finds comfortable. It takes a storm and an island to turn that into respect.',
      },
    ],
  },
  {
    character: 'kstled',
    name: 'Kstled',
    intro:
      "The captain's brother, a man-at-arms who looks after the safety of everybody aboard the Wandersail.",
    wiki: 'Kstled',
    group: 'ship',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'The man in charge of the guards',
        text: 'He looks after people for a living, and somebody on board is trying to frighten them all into going home.',
      },
    ],
  },
  {
    character: 'nikli',
    name: 'Nikli',
    intro: "A new porter aboard, covered in white tattoos, who carries Rysn's chair and is good company.",
    wiki: 'Nikli',
    group: 'ship',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'The new porter with tattoos',
        text: 'He carries her chair, he listens well, and he is a kind man with one trouble: he is not a man. He would be sorry to have to drown his friends.',
        powers: 'One of the Sleepless: a swarm of small creatures that has learned to look like a man.',
      },
    ],
  },
  // The Radiants and their friends
  {
    character: 'lopen',
    name: 'Lopen',
    intro:
      'A Radiant of the Windrunners, from Herdaz, who jokes about everything and most of all about himself.',
    wiki: 'Lopen',
    group: 'guests',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'The Lopen, on holiday',
        text: 'He is the first Herdazian to fly to a forbidden island, and says so. When the jokes run out he finds that he has hurt people with them, and says a harder oath than the last one.',
        powers: 'Windrunner: he flies, and makes things stick or fall as he likes.',
      },
    ],
  },
  {
    character: 'rua',
    name: 'Rua',
    intro: "Lopen's honorspren, who can be anything he likes and usually chooses something funny.",
    wiki: 'Rua',
    group: 'guests',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'An honorspren who does not speak',
        text: 'He says what he has to say by changing shape, and it is usually rude.',
      },
    ],
  },
  {
    character: 'huio',
    name: 'Huio',
    intro: "Lopen's cousin, also a Windrunner. He says little, and builds things.",
    wiki: 'Huio',
    group: 'guests',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The cousin who speaks little',
        text: 'People think him slow because he is bad at their language. He takes machines apart to see why they work, and has made his third oath before anybody asked.',
        powers: 'Windrunner: he flies, and makes things stick or fall as he likes.',
      },
    ],
  },
  {
    character: 'cord',
    name: 'Cord',
    intro: 'An Unkalaki woman from the Horneater Peaks, daughter of the cook of Bridge Four.',
    wiki: 'Cord',
    group: 'guests',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The daughter of the Peaks',
        text: 'She can see the spren that others cannot, and she prays to gods whom she expects to meet. She finds a suit of living armour in the dark, and a duty that comes with it.',
        powers: 'She sees spren who hide from others, and wears living Plate from another age.',
      },
    ],
  },
  {
    character: 'rushu',
    name: 'Rushu',
    intro: 'An ardent and a scholar, very bright and easily distracted, sent to study the island.',
    wiki: 'Rushu',
    group: 'guests',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The ardent who takes notes',
        text: 'She is brilliant, late, and followed by sailors who hope that she will notice them. She notices the island.',
      },
    ],
  },
  {
    character: 'navani',
    name: 'Navani',
    intro: 'The queen of Urithiru, a scholar of machines, who would like to know what is on that island.',
    wiki: 'Navani_Kholin',
    group: 'guests',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The queen who sends them',
        text: 'A ghost ship has come back from Akinah. If there is a gate in that storm, she wants to know who holds it.',
      },
    ],
  },
  // The island
  {
    character: 'sleepless',
    name: 'The Sleepless',
    intro: 'Old stories of the sea, about things that eat ships near Akinah.',
    late: true,
    wiki: 'Sleepless',
    group: 'island',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'Those who guard the treasure',
        text: 'They are swarms that think. They have kept one secret since before there were kingdoms, and have let storms and stories do most of the killing. They would rather make a bargain than a massacre, but not by much.',
        powers: 'Swarms of small creatures, each with a single mind, that can take the shape of a person.',
        also: ['Dysian Aimians', 'Gods Who Sleep Not'],
      },
    ],
  },
  {
    character: 'guardians',
    name: 'The great larkin',
    intro: 'Something very large that is said to live around Akinah.',
    late: true,
    group: 'island',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'What sleeps under the storm',
        text: 'Creatures as large as ships that feed on the light of Radiants. They were once common here, and Chiri-Chiri is one of theirs.',
        also: ['Lanceryn'],
      },
    ],
  },
];
