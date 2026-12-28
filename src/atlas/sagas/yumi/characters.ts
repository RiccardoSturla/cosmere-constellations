import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // Torio
  {
    character: 'yumi',
    name: 'Yumi',
    intro:
      'A young woman who stacks stones so well that spirits come to look. Everybody bows to her, and nobody talks to her.',
    wiki: 'Yumi',
    group: 'torio',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'A girl who piles up stones',
        text: 'She has been chosen by the spirits, and may not even hold her own spoon. One morning she wakes up as a ghost, tied to a boy from a city of night. She eats noodles, she laughs, she wants more. She has been living the same day for seventeen hundred years.',
        powers:
          'Yoki-hijo: spirits come to her stones, and turn into whatever people need, lamps and engines included.',
      },
    ],
  },
  {
    character: 'liyun',
    name: 'Liyun',
    intro: 'The woman who watches over Yumi and corrects everything she does.',
    wiki: 'Liyun',
    group: 'torio',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'Her warden',
        text: 'She never smiles, and calls it duty. What is left of her comes in the dark with the shape of a nightmare. Somebody asks her to remember, and she does.',
      },
    ],
  },
  {
    character: 'chaeyung',
    name: 'Chaeyung',
    intro: 'One of the two attendants who dress Yumi and feed her every morning.',
    group: 'torio',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'Attendant',
        text: 'She dresses her, bathes her and feeds her, and never speaks out of turn.',
      },
    ],
  },
  {
    character: 'hwanji',
    name: 'Hwanji',
    intro: 'One of the two attendants who dress Yumi and feed her every morning.',
    group: 'torio',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'Attendant',
        text: 'She hums while she works. She would be in trouble if someone heard it.',
      },
    ],
  },
  {
    character: 'samjae',
    name: 'Samjae',
    intro: 'A scholar who comes to the village with a new invention.',
    group: 'torio',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Scholar',
        text: 'She arrives with colleagues and a machine that piles up stones. She has a very bad manner, and an excellent reason to be nervous.',
      },
    ],
  },
  {
    character: 'machine',
    name: 'The machine',
    intro: 'A device that stacks stones by itself, faster than any person.',
    late: true,
    group: 'torio',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'What was built to call the spirits',
        text: 'They switched it on to have a little more light. It took the light from everyone who was there, and has never stopped.',
        also: ['The father machine'],
      },
    ],
  },
  {
    character: 'spirits',
    name: 'The spirits',
    intro:
      'The creatures under the hot ground of Torio. They rise for beauty, and stay as light, heat and power.',
    group: 'torio',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Those who live underground',
        text: 'They love a good pile of stones. One of them has been asking for help, for a very long time.',
      },
    ],
  },
  // Kilahito
  {
    character: 'nikaro',
    name: 'Painter',
    intro:
      'A painter who walks the night streets of Kilahito, where nightmares come out of the dark. He works alone.',
    wiki: 'Nikaro',
    group: 'kilahito',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'Nightmare painter',
        text: 'He walks through a city of pink and blue light and turns nightmares into bamboo, always bamboo. He wants to be a hero, and told a lie about it once. For her he paints something that he has never dared to paint.',
        powers: 'Nightmare painter: what he paints, a nightmare becomes.',
        also: ['Nikaro'],
      },
    ],
  },
  {
    character: 'akane',
    name: 'Akane',
    intro: "A painter of Kilahito, elegant and popular, who used to be Painter's friend.",
    wiki: 'Akane',
    group: 'kilahito',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The one who brings people together',
        text: 'He was her friend, until the lie. She takes his strange new sister out to dinner, and that is how it starts again.',
      },
    ],
  },
  {
    character: 'tojin',
    name: 'Tojin',
    intro: 'A painter of Kilahito with enormous muscles, who is shy with women.',
    wiki: 'Tojin',
    group: 'kilahito',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Muscles and good manners',
        text: 'He trains his arms with great care, and blushes if anyone mentions them.',
      },
    ],
  },
  {
    character: 'masaka',
    name: 'Masaka',
    intro: 'A painter of Kilahito who is always wrapped up to the chin and rarely speaks.',
    wiki: 'Masaka',
    group: 'kilahito',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Many scarves, few words',
        text: 'She covers every inch of her skin. She has a good reason. Under the scarves there is not exactly one person.',
        powers: 'She is one of the Sleepless: a swarm of small creatures that lives as one person.',
      },
    ],
  },
  {
    character: 'izzy',
    name: 'Izzy',
    intro: 'A painter of Kilahito, loud and cheerful, who never misses an episode of her favourite drama.',
    wiki: 'Izzy',
    group: 'kilahito',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Expert in dramas',
        text: 'She sees everything coming, because she has watched every episode. She is wrong, with confidence.',
        also: ['Izumakamo'],
      },
    ],
  },
  {
    character: 'design',
    name: 'Design',
    intro: 'The owner of the noodle shop where Painter eats. She says disturbing things with a lovely smile.',
    wiki: 'Design',
    group: 'kilahito',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'Owner of the noodle shop',
        text: 'She is a lie that learned to walk, and chose the curves with mathematics. She gives advice on love, and it is terrible.',
        powers: 'A Cryptic from Roshar: a spren of patterns, here with a body made of light.',
      },
    ],
  },
  {
    character: 'hoid',
    name: 'Hoid',
    intro: 'A statue in the noodle shop, used as a coat rack. He is also the one who tells the story.',
    wiki: 'Hoid',
    group: 'kilahito',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'A coat rack',
        text: 'Something went wrong when he arrived, and he is a statue in a noodle shop. He listens to everything, holds the coats, and tells the story later.',
      },
    ],
  },
  {
    character: 'nightmare',
    name: 'The stable nightmare',
    intro: 'A nightmare that is stronger than the others. Painter has seen it, and nobody believes him.',
    group: 'kilahito',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'Something that has fed too often',
        text: 'It takes a shape and keeps it. Nobody believes the only painter who has seen it.',
      },
    ],
  },
];
