import type { Atlas, Reading, Sighting, Traveller } from './types';

/**
 * People who walk from one world to another, often under a new name.
 * Sightings follow the order in which the books came out.
 */
export const travellers: Traveller[] = [
  {
    character: 'hoid',
    name: 'Hoid',
    sightings: [
      {
        saga: 'elantris',
        book: 1,
        as: 'A beggar',
        text: 'He helps to smuggle weapons into a fallen city. One line in the book, and it has a name in it.',
      },
      {
        saga: 'mistborn-era-1',
        book: 1,
        as: 'An informant',
        text: 'He sells rumours on a street corner of Luthadel, and Kelsier is one of the buyers.',
      },
      {
        saga: 'mistborn-era-1',
        book: 3,
        as: 'A beggar in Fadrex',
        text: 'Vin comes to him for news, feels that something is wrong and walks away.',
      },
      {
        saga: 'warbreaker',
        book: 1,
        as: 'A storyteller',
        text: 'He tells the history of the world to a queen, with sand and dust for scenery.',
      },
      {
        saga: 'stormlight-archive',
        book: 1,
        as: 'Wit',
        text: 'He insults a whole court for a living, and seems to know every other world in the sky.',
      },
      {
        saga: 'mistborn-era-2',
        book: 2,
        as: 'A coachman',
        text: 'He drives the carriage of Wax, and nobody asks where he learned to.',
      },
      {
        saga: 'mistborn-era-2',
        book: 3,
        as: 'A blind beggar',
        text: 'He gives Wax a coin that is much more than a coin.',
      },
      {
        saga: 'white-sand',
        book: 1,
        as: 'A musician',
        text: 'He never speaks and nobody names him: look for him in the drawings, behind everyone else.',
      },
      {
        saga: 'tress',
        book: 1,
        as: 'A cabin boy',
        text: 'A curse took his good sense and his good taste. He tells the story anyway.',
      },
      {
        saga: 'yumi',
        book: 1,
        as: 'A coat rack',
        text: 'He narrates the book while he stands frozen in a noodle shop, holding the coats.',
      },
      {
        saga: 'sunlit-man',
        book: 1,
        as: 'A voice from far away',
        text: 'Only his image comes, to say sorry to an old apprentice.',
      },
    ],
  },
  {
    character: 'kelsier',
    name: 'Kelsier',
    sightings: [
      {
        saga: 'mistborn-era-1',
        book: 1,
        as: 'Kelsier',
        text: 'The Survivor of Hathsin, the man who robbed an empire.',
      },
      {
        saga: 'stormlight-archive',
        book: 2,
        // On Roshar he is only a name. That he is alive, and leads the Ghostbloods, is told on Scadrial.
        after: { 'mistborn-era-1': 1, 'mistborn-era-2': 4 },
        as: 'Thaidakar',
        text: 'He never sets foot on Roshar. His agents there call him the Lord of Scars.',
      },
      {
        saga: 'secret-history',
        book: 1,
        as: 'Kelsier',
        text: 'What he did after the last page he was in.',
      },
      {
        saga: 'mistborn-era-2',
        book: 4,
        as: 'The Survivor',
        text: 'Three centuries later he leads the Ghostbloods, with a spike through one eye.',
      },
    ],
  },
  {
    character: 'demoux',
    name: 'Demoux',
    sightings: [
      { saga: 'mistborn-era-1', book: 1, as: 'Demoux', text: 'A soldier with a great deal of faith.' },
      {
        saga: 'stormlight-archive',
        book: 1,
        as: 'Thinker',
        text: 'One of three strangers who search a warm lake for Hoid. The author told readers who he is; the book does not.',
      },
    ],
  },
  {
    character: 'felt',
    name: 'Felt',
    sightings: [
      { saga: 'mistborn-era-1', book: 2, as: 'Felt', text: 'A spy of House Venture.' },
      {
        saga: 'stormlight-archive',
        book: 3,
        as: 'Felt',
        text: 'A foreign scout in the service of Dalinar. He never says how foreign.',
      },
    ],
  },
  {
    character: 'galladon',
    name: 'Galladon',
    sightings: [
      {
        saga: 'elantris',
        book: 1,
        as: 'Galladon',
        text: 'The first friend a prince finds in the fallen city.',
      },
      {
        saga: 'stormlight-archive',
        book: 1,
        as: 'Grump',
        text: 'The dark-skinned one of the three strangers, and the one in the worst mood. The author told readers who he is.',
      },
    ],
  },
  {
    character: 'baon',
    name: 'Baon',
    sightings: [
      { saga: 'white-sand', book: 1, as: 'Baon', text: 'A warrior from the dark side of the planet.' },
      {
        saga: 'stormlight-archive',
        book: 1,
        as: 'Blunt',
        text: 'The third of the strangers who look for Hoid. The author told readers who he is.',
      },
    ],
  },
  {
    character: 'vasher',
    name: 'Vasher',
    sightings: [
      { saga: 'warbreaker', book: 1, as: 'Vasher', text: 'A shabby man with a talking sword.' },
      {
        saga: 'stormlight-archive',
        book: 2,
        as: 'Zahel',
        text: 'A swordmaster who talks about colours and teaches Kaladin to fight.',
      },
    ],
  },
  {
    character: 'vivenna',
    name: 'Vivenna',
    sightings: [
      {
        saga: 'warbreaker',
        book: 1,
        as: 'Vivenna',
        text: 'A princess who crosses the border to save her sister.',
      },
      {
        saga: 'stormlight-archive',
        book: 3,
        as: 'Azure',
        text: 'She holds the wall of Kholinar and hunts for a man and a sword.',
      },
    ],
  },
  {
    character: 'nightblood',
    name: 'Nightblood',
    sightings: [
      {
        saga: 'warbreaker',
        book: 1,
        as: 'Nightblood',
        text: 'A sword that was told to destroy evil, and cannot tell what evil is.',
      },
      {
        saga: 'stormlight-archive',
        book: 2,
        as: 'A black sword',
        text: 'A new owner, the same cheerful question.',
      },
    ],
  },
  {
    character: 'sigzil',
    name: 'Sigzil',
    sightings: [
      {
        saga: 'stormlight-archive',
        book: 1,
        as: 'Sigzil',
        text: 'A bridgeman who was once the apprentice of a storyteller.',
      },
      {
        saga: 'sunlit-man',
        book: 1,
        as: 'Nomad',
        text: 'Many years later he runs from world to world, chased by an army and by the sunrise.',
      },
    ],
  },
  {
    character: 'design',
    name: 'Design',
    sightings: [
      {
        saga: 'stormlight-archive',
        book: 3,
        as: 'Design',
        text: 'A Cryptic who chose the strangest partner in the sky.',
      },
      {
        saga: 'yumi',
        book: 1,
        as: 'Design',
        text: 'She has a human shape now, and runs a noodle shop.',
      },
    ],
  },
];

const has = (reading: Reading, saga: string, book: number) => (reading[saga] ?? 0) >= book;

const isSeen = ({ saga, book, after = {} }: Sighting, reading: Reading) =>
  has(reading, saga, book) && Object.entries(after).every(([id, b]) => has(reading, id, b));

/** What the reader can put together about a traveller: nothing, until two of their sagas are known. */
export function trail(traveller: Traveller, reading: Reading): Sighting[] {
  const seen = traveller.sightings.filter((s) => isSeen(s, reading));
  return new Set(seen.map((s) => s.saga)).size > 1 ? seen : [];
}

/** The traveller behind a character, once the reader can tell. */
export const travellerAt = (atlas: Atlas, saga: string, character: string, reading: Reading) =>
  atlas.travellers.find((t) => t.character === character && trail(t, reading).some((s) => s.saga === saga));

/** Worlds in the order in which a traveller is met there, without standing still. */
export const worldsOf = (atlas: Atlas, sightings: Sighting[]) => {
  const worldOf = new Map([...atlas.sagas, ...atlas.planned].map((s) => [s.id, s.world]));
  return sightings.map((s) => worldOf.get(s.saga)!).filter((world, i, all) => world !== all[i - 1]);
};

/** Pairs of worlds joined by somebody the reader has met on both. */
export function routes(atlas: Atlas, reading: Reading): [string, string][] {
  const found = new Map<string, [string, string]>();
  for (const traveller of atlas.travellers) {
    const stops = worldsOf(atlas, trail(traveller, reading));
    stops.slice(1).forEach((world, i) => {
      const pair = [stops[i]!, world].sort() as [string, string];
      found.set(pair.join(' '), pair);
    });
  }
  return [...found.values()];
}
