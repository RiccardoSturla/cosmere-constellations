import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // The fallen city
  {
    character: 'raoden',
    name: 'Raoden',
    intro:
      'The crown prince of Arelon, loved by everybody except his father. He is about to marry a woman he only knows from her letters.',
    wiki: 'Raoden',
    group: 'fallen',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'Prince of the damned',
        text: 'He wakes up with dark stains on his skin, and by the evening he is officially dead. They throw him into a city of hungry people who cannot die. He gives them something to do, then a name, then a reason. At the end he finds the one line that everybody had forgotten to draw.',
        powers:
          'Elantrian: he draws Aons, signs of light that do what they say. For most of the book they are broken.',
        also: ['Spirit'],
      },
    ],
  },
  {
    character: 'galladon',
    name: 'Galladon',
    intro:
      'A tall farmer from Duladel, thrown into Elantris before Raoden. His people are cheerful, and he is not.',
    wiki: 'Galladon',
    group: 'fallen',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'The first friend',
        text: 'He has decided that nothing will ever get better, and he explains it to the new arrival. The new arrival does not listen. He calls him sule, and follows him all the way.',
        powers: 'Elantrian: by the end, the light answers him too.',
        also: ['Kolo'],
      },
    ],
  },
  {
    character: 'karata',
    name: 'Karata',
    intro: 'The leader of one of the three gangs of Elantris, who holds the palace and lets nobody near it.',
    wiki: 'Karata',
    group: 'fallen',
    weight: 6,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Leader of a gang',
        text: 'She steals out at night to look at her daughter asleep. Under the leader there is somebody who hides children from the monsters. She dies in Teod, where she had gone to fight for people who fear her.',
      },
    ],
  },
  {
    character: 'shaor',
    name: 'Shaor',
    intro:
      'The name of the wildest gang of Elantris, and of whoever sits on its throne. They have forgotten everything except hunger.',
    wiki: 'Shaor',
    group: 'fallen',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'A child who is worshipped',
        text: 'A mad little girl on a throne, and men who have become animals around her. Raoden ends the war by feeding them.',
      },
    ],
  },
  {
    character: 'taan',
    name: 'Taan',
    intro: 'A gang leader who calls himself Baron Aanden and rules the old university of Elantris.',
    wiki: 'Taan',
    group: 'fallen',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Baron, sculptor',
        text: 'He rules a third of the ruins without looking at them. When he does look, he sees that under the slime every wall is carved.',
        also: ['Aanden'],
      },
    ],
  },
  {
    character: 'saolin',
    name: 'Saolin',
    intro: "A soldier from Count Eondel's legion, thrown into Elantris, who still keeps his back straight.",
    wiki: 'Saolin',
    group: 'fallen',
    weight: 3,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Soldier',
        text: 'The first man to stand guard for the new city. A wound in Elantris never heals, and he takes one.',
      },
    ],
  },
  {
    character: 'kahar',
    name: 'Kahar',
    intro: 'An old man in Elantris, so covered in dirt that nobody can say what he used to be.',
    wiki: 'Kahar',
    group: 'fallen',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'The old man with a brush',
        text: 'He was beyond help, until somebody asked him to clean one stone. He goes on and does the whole street.',
      },
    ],
  },
  {
    character: 'ien',
    name: 'Ien',
    intro: "Raoden's Seon: a floating ball of light who has looked after the prince since he was a child.",
    wiki: 'Ien',
    group: 'fallen',
    weight: 3,
    entries: [
      {
        book: 1,
        role: "Raoden's Seon",
        text: 'A ball of light that raised a lonely prince. When his master was taken, his mind broke, and he floats around in silence.',
        powers: 'Seon: a living light who carries voices across any distance.',
      },
    ],
  },
  // The court of Arelon
  {
    character: 'iadon',
    name: 'Iadon',
    intro:
      'The king of Arelon, once a merchant. He gives titles to those who earn, and takes them from those who lose.',
    wiki: 'Iadon',
    group: 'court',
    weight: 6,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Merchant, then king',
        text: 'He measures men by what they earn, and told the city that his son was dead. The things he pays for at night, in a cellar, are worse.',
      },
    ],
  },
  {
    character: 'eshen',
    name: 'Eshen',
    intro: "The queen of Arelon, Raoden's stepmother: always talking, never heard.",
    wiki: 'Eshen',
    group: 'court',
    weight: 2,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'Queen',
        text: 'She chatters, she embroiders, and nobody listens. She is the price that the king pays in his cellar.',
      },
    ],
  },
  {
    character: 'telrii',
    name: 'Telrii',
    intro:
      'A duke with golden buttons and enormous debts, who is seen a great deal with priests from Fjorden.',
    wiki: 'Telrii',
    group: 'court',
    weight: 5,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The duke with the better tailor',
        text: 'He sells his soul for a crown and thinks he has got a bargain. He wears the crown for a very short time.',
      },
    ],
  },
  {
    character: 'roial',
    name: 'Roial',
    intro: 'The oldest duke of Arelon, and the best liked. He dresses badly on purpose.',
    wiki: 'Roial',
    group: 'court',
    weight: 5,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The old duke',
        text: 'The honest one, with bad clothes and good jokes. He would have been a good king, and he dies for it.',
      },
    ],
  },
  {
    character: 'ahan',
    name: 'Ahan',
    intro: 'A large and noisy count, who laughs at everything and knows everybody.',
    wiki: 'Ahan',
    group: 'court',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The count who always laughed',
        text: 'Good food, loud voice, bad debts. He sells his friends because he believes that he has already lost.',
      },
    ],
  },
  {
    character: 'shuden',
    name: 'Shuden',
    intro: 'A young baron with dark skin and good manners, from a family of Jindo merchants.',
    wiki: 'Shuden',
    group: 'court',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The baron from Jindo',
        text: 'Every mother wants him for her daughter. He practises a dance that is not a dance.',
        powers: 'ChayShan: a slow dance of the Jindo that grows faster until it is a way to fight.',
      },
    ],
  },
  {
    character: 'torena',
    name: 'Torena',
    intro: "Count Ahan's daughter, one of the quieter ladies at court.",
    wiki: 'Torena',
    group: 'court',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'Daughter of a count',
        text: 'She takes up fencing because a princess suggests it, and finds a baron who dances.',
      },
    ],
  },
  {
    character: 'eondel',
    name: 'Eondel',
    intro: 'A count who used to be a soldier, and keeps a legion of his own.',
    wiki: 'Eondel',
    group: 'court',
    weight: 4,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The count with an army',
        text: 'He keeps a legion with his own money. He avenges a friend, and does not get to walk away.',
      },
    ],
  },
  // The princess and her family
  {
    character: 'sarene',
    name: 'Sarene',
    intro: 'The princess of Teod: tall, clever and direct. She has come to Arelon to marry Prince Raoden.',
    wiki: 'Sarene',
    group: 'teod',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'A widow who was never married',
        text: 'She lands in Arelon and learns that her husband is dead, and that the contract is still valid. She is too tall, too clever and too loud for this court, so she sets out to save it. She falls in love with a stranger in the city of the dead. It is her husband.',
      },
    ],
  },
  {
    character: 'eventeo',
    name: 'Eventeo',
    intro: "The king of Teod, Sarene's father, who speaks with her every day from across the sea.",
    wiki: 'Eventeo',
    group: 'teod',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'King of Teod',
        text: 'He talks to his daughter every evening, across a sea. Then he has to choose between his faith and his people.',
        also: ['Teo'],
      },
    ],
  },
  {
    character: 'ashe',
    name: 'Ashe',
    intro: "Sarene's Seon: a ball of light with a deep, patient voice, and excellent advice.",
    wiki: 'Ashe',
    group: 'teod',
    weight: 6,
    entries: [
      {
        book: 1,
        role: "Sarene's Seon",
        text: 'A ball of light with the voice of a grandfather. He sees everything, carries messages, and disapproves very politely.',
        powers: 'Seon: a living light who carries voices across any distance.',
      },
    ],
  },
  {
    character: 'kiin',
    name: 'Kiin',
    intro:
      "Sarene's uncle, whom she has not seen since she was a child. He lives in Arelon and cooks superbly.",
    wiki: 'Kiin',
    group: 'teod',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'Uncle, cook, something else',
        text: 'He cooks like nobody else and limps like an old sailor. He was a pirate, and before that he was the rightful king of another land.',
        also: ['Dreok Crushthroat'],
      },
    ],
  },
  {
    character: 'daora',
    name: 'Daora',
    intro: "Kiin's wife, who keeps a warm house and a full table.",
    wiki: 'Daora',
    group: 'teod',
    weight: 3,
    entries: [{ book: 1, role: 'Aunt', text: 'She has room at her table for the whole conspiracy.' }],
  },
  {
    character: 'lukel',
    name: 'Lukel',
    intro: "Daora's elder son, adopted by Kiin: a merchant with a quick tongue and an eye for fashion.",
    wiki: 'Lukel',
    group: 'teod',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Cousin, merchant',
        text: 'He knows the price of everything, and has a joke about it.',
      },
    ],
  },
  {
    character: 'jalla',
    name: 'Jalla',
    intro: "Lukel's wife, quiet and foreign, very good with a needle.",
    wiki: 'Jalla',
    group: 'teod',
    weight: 2,
    entries: [
      {
        book: 1,
        role: "Lukel's wife",
        text: 'She comes from Svorden, sews like an angel, and says about ten words.',
      },
    ],
  },
  {
    character: 'kaise',
    name: 'Kaise',
    intro: "Kiin's youngest daughter: small, curious, and tired of being treated like a child.",
    wiki: 'Kaise',
    group: 'teod',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Little cousin',
        text: 'She is a child, and cleverer than most people at the table. She hates it when they send her to bed.',
      },
    ],
  },
  {
    character: 'daorn',
    name: 'Daorn',
    intro: "Kaise's brother, who prefers to listen.",
    wiki: 'Daorn',
    group: 'teod',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'Little cousin',
        text: "Kaise's brother. He does not say much, but he notices who is lying.",
      },
    ],
  },
  {
    character: 'adien',
    name: 'Adien',
    intro:
      "Lukel's younger brother. He likes numbers better than people, and his family rarely lets strangers see him.",
    wiki: 'Adien',
    group: 'teod',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The cousin who counts',
        text: 'He speaks in numbers. For years his family has hidden with make-up what he is, and at the right moment he knows exactly how many steps it takes.',
        powers: 'Elantrian: he can cross a great distance in one step, if he knows exactly how far it is.',
      },
    ],
  },
  // The priests
  {
    character: 'hrathen',
    name: 'Hrathen',
    intro:
      'A gyorn, one of the highest priests of Fjorden, in blood-red armour. He has three months to convert Arelon.',
    wiki: 'Hrathen',
    group: 'derethi',
    weight: 9,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The high priest in red armour',
        text: 'He has ninety days to convert a country, or it will be destroyed. He does it with logic, because the last time he used blood. He no longer knows if he believes, and he finds out in an alley, with one arm that glows.',
        powers: 'One arm was changed by the monks of Dakhor. It protects him from magic, and he hides it.',
      },
    ],
  },
  {
    character: 'dilaf',
    name: 'Dilaf',
    intro:
      'An Arelish priest who is given to Hrathen as an assistant. He hates Elantris more than anybody else does.',
    wiki: 'Dilaf',
    group: 'derethi',
    weight: 8,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The assistant with too much faith',
        text: 'He took his dying wife to the city of the gods, and the gods failed. Under his robes there are bones that have been carved, and he has been the master from the start.',
        powers:
          'Monk of Dakhor: his bones were carved into signs that make him fast, strong and safe from magic.',
      },
    ],
  },
  {
    character: 'wyrn',
    name: 'The Wyrn',
    intro: 'The head of the Derethi religion and the emperor of Fjorden. His orders arrive in few words.',
    wiki: 'Wyrn',
    group: 'derethi',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'Emperor and regent of god',
        text: 'He writes letters. Countries disappear afterwards.',
      },
    ],
  },
  {
    character: 'fjon',
    name: 'Fjon',
    intro: 'The priest who led the Derethi chapel in Arelon before Hrathen came.',
    wiki: 'Fjon',
    group: 'derethi',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'The priest before',
        text: 'He made no converts and had a nice garden. Hrathen sends him home with a fake mission.',
      },
    ],
  },
  {
    character: 'omin',
    name: 'Omin',
    intro: 'The priest of the Korathi, the old and gentle religion of Arelon.',
    wiki: 'Omin',
    group: 'derethi',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Priest of a gentler faith',
        text: 'His sermons are about love, and few people go. He is not half as harmless as he looks.',
      },
    ],
  },
  // A passer-by
  {
    character: 'hoid',
    name: 'Hoid',
    intro: 'A beggar in the streets of Kae who does small jobs for good money.',
    wiki: 'Hoid',
    group: 'fallen',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'A beggar who helps',
        text: 'He carries weapons into the city for people who need them. Then he goes away, and nobody asks him where.',
      },
    ],
  },
];
