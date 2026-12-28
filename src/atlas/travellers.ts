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
        saga: 'secret-history',
        book: 1,
        as: 'The Drifter',
        text: 'He comes to the Well to take something, and beats a dead man who tries to stop him.',
      },
      {
        saga: 'white-sand',
        book: 1,
        as: 'A musician',
        text: 'He never speaks and nobody names him: look for him in the drawings, behind everyone else.',
      },
      {
        saga: 'mistborn-era-2',
        book: 4,
        as: 'A chauffeur',
        text: 'The carriage has become a motorcar. The white gloves are the same.',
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
      {
        saga: 'emberdark',
        book: 1,
        as: 'The owner of a missing ship',
        text: 'He went out one day and left a dragon in charge of the washing up.',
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
        saga: 'mistborn-era-2',
        book: 1,
        as: 'The Survivor',
        text: 'Three centuries later he is a god with a scar, and half of the city prays to him.',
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
        as: 'Leader of the Ghostbloods',
        text: 'He is back, after a fashion, with a spike through one eye.',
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
      {
        saga: 'edgedancer',
        book: 1,
        as: 'A black sword',
        text: 'On the back of a new friend, it asks who needs destroying.',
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
  {
    character: 'khriss',
    name: 'Khriss',
    sightings: [
      {
        saga: 'white-sand',
        book: 1,
        as: 'Khriss',
        text: 'A duchess from the dark side, looking for a lost prince.',
      },
      {
        saga: 'secret-history',
        book: 1,
        as: 'Khriss',
        text: 'She explains to a ghost what gods are made of.',
      },
      {
        saga: 'mistborn-era-2',
        book: 3,
        as: 'A stranger at a ball',
        text: 'One dance with Wax, and a great many questions.',
      },
    ],
  },
  {
    character: 'shai',
    name: 'Shai',
    sightings: [
      {
        saga: 'emperors-soul',
        book: 1,
        as: 'Shai',
        text: 'A forger in a cell, with a hundred days to make a soul.',
      },
      {
        saga: 'mistborn-era-2',
        book: 4,
        as: 'Moonlight',
        text: 'She works for the Ghostbloods now. The stamps are the same.',
      },
    ],
  },
  {
    character: 'kaise',
    name: 'Kaise',
    sightings: [
      {
        saga: 'elantris',
        book: 1,
        as: 'Kaise',
        text: 'A little girl who does not want to go to bed while the adults plot.',
      },
      {
        saga: 'mistborn-era-2',
        book: 4,
        as: 'Codenames',
        text: 'She was asked for a codename, and gave her opinion of codenames.',
      },
    ],
  },
  {
    character: 'dusk',
    name: 'Sixth of the Dusk',
    sightings: [
      {
        saga: 'sixth-of-the-dusk',
        book: 1,
        as: 'Sixth of the Dusk',
        text: 'A trapper on an island that he calls Father.',
      },
      {
        saga: 'emberdark',
        book: 1,
        as: 'Dusk',
        text: 'The world has changed around him, and he goes further than any trapper did.',
      },
    ],
  },
  {
    character: '12124',
    name: 'Auxiliary',
    sightings: [
      { saga: 'stormlight-archive', book: 5, as: '12124', text: 'A highspren with a number for a name.' },
      {
        saga: 'sunlit-man',
        book: 1,
        as: 'Auxiliary',
        text: 'A voice in the head of a man who runs. It talks like a knight.',
      },
    ],
  },
  {
    character: 'sazed',
    name: 'Sazed',
    sightings: [
      { saga: 'mistborn-era-1', book: 1, as: 'Sazed', text: 'A steward who collects dead religions.' },
      { saga: 'secret-history', book: 1, as: 'Sazed', text: 'The one whom nobody was watching.' },
      {
        saga: 'mistborn-era-2',
        book: 1,
        after: { 'mistborn-era-1': 3 },
        as: 'Harmony',
        text: 'People pray to him with an earring.',
      },
    ],
  },
  {
    character: 'marsh',
    name: 'Marsh',
    sightings: [
      { saga: 'mistborn-era-1', book: 1, as: 'Marsh', text: 'The serious brother.' },
      {
        saga: 'secret-history',
        book: 1,
        as: 'Marsh',
        text: 'A hand that belongs to somebody else, except for one instant.',
      },
      { saga: 'mistborn-era-2', book: 1, as: 'Ironeyes', text: 'Children are told that he is Death.' },
    ],
  },
  {
    character: 'tensoon',
    name: 'TenSoon',
    sightings: [
      {
        saga: 'mistborn-era-1',
        book: 2,
        as: 'TenSoon',
        text: 'A kandra with a borrowed body and a conscience.',
      },
      {
        saga: 'mistborn-era-2',
        book: 2,
        as: 'The guardian',
        text: 'Three centuries later he is still a wolfhound, when he can choose.',
      },
    ],
  },
  {
    character: 'melaan',
    name: 'MeLaan',
    sightings: [
      { saga: 'mistborn-era-1', book: 3, as: 'MeLaan', text: 'A young kandra, who worships TenSoon.' },
      {
        saga: 'mistborn-era-2',
        book: 2,
        as: 'MeLaan',
        text: 'Harmony sends her where a good actress is needed.',
      },
    ],
  },
  {
    character: 'vin',
    name: 'Vin',
    sightings: [
      { saga: 'mistborn-era-1', book: 1, as: 'Vin', text: 'A street thief who learns to fly.' },
      { saga: 'secret-history', book: 1, as: 'Vin', text: 'The same end, seen from the other side.' },
    ],
  },
  {
    character: 'elend',
    name: 'Elend Venture',
    sightings: [
      { saga: 'mistborn-era-1', book: 1, as: 'Elend Venture', text: 'A nobleman with a book.' },
      { saga: 'secret-history', book: 1, as: 'Elend Venture', text: 'He goes on, and not alone.' },
    ],
  },
  {
    character: 'spook',
    name: 'Spook',
    sightings: [
      { saga: 'mistborn-era-1', book: 1, as: 'Spook', text: 'The youngest of the crew.' },
      { saga: 'secret-history', book: 1, as: 'Spook', text: 'The only one who can hear a dead man.' },
    ],
  },
  {
    character: 'goradel',
    name: 'Goradel',
    sightings: [
      { saga: 'mistborn-era-1', book: 1, as: 'Goradel', text: 'A soldier who chose the right side in time.' },
      { saga: 'secret-history', book: 1, as: 'Goradel', text: 'A messenger, on his last road.' },
    ],
  },
  {
    character: 'lord-ruler',
    name: 'The Lord Ruler',
    sightings: [
      { saga: 'mistborn-era-1', book: 1, as: 'The Lord Ruler', text: 'A god who sits on a throne.' },
      { saga: 'secret-history', book: 1, as: 'The Lord Ruler', text: 'On his way out, like everybody else.' },
    ],
  },
  {
    character: 'ruin',
    name: 'Ruin',
    sightings: [
      { saga: 'mistborn-era-1', book: 3, as: 'Ruin', text: 'What was locked in the Well.' },
      { saga: 'secret-history', book: 1, as: 'Ruin', text: 'A prisoner who enjoys the company.' },
    ],
  },
  {
    character: 'preservation',
    name: 'Preservation',
    sightings: [
      { saga: 'mistborn-era-1', book: 3, as: 'Preservation', text: 'The mists, and a plan.' },
      {
        saga: 'secret-history',
        book: 1,
        as: 'Preservation',
        text: 'A god with blurred edges, who forgets his words.',
      },
    ],
  },
  {
    character: 'nazh',
    name: 'Nazh',
    sightings: [
      {
        saga: 'secret-history',
        book: 1,
        as: 'Nazh',
        text: 'An assistant in evening dress, from a land of ghosts.',
      },
      {
        saga: 'emberdark',
        book: 1,
        as: 'Nazh',
        text: 'He keeps a ship safe, and walls do not stop him any more.',
      },
    ],
  },
  {
    character: 'crow',
    name: 'Captain Crow',
    sightings: [
      {
        saga: 'tress',
        book: 1,
        as: 'Captain Crow',
        text: 'A pirate captain with vines in her blood and a plan for a brave girl.',
      },
      {
        saga: 'emberdark',
        book: 1,
        as: 'Captain Crow',
        text: 'Another ship, the same heart. This time she works for the dragon.',
      },
    ],
  },
  {
    character: 'xisis',
    name: 'Xisis',
    sightings: [
      { saga: 'tress', book: 1, as: 'Xisis', text: 'A dragon at the bottom of a sea of spores.' },
      { saga: 'emberdark', book: 1, as: 'Xisis', text: 'The same dragon, with a contract in his hand.' },
    ],
  },
  {
    character: 'vathi',
    name: 'Vathi',
    sightings: [
      {
        saga: 'sixth-of-the-dusk',
        book: 1,
        as: 'Vathi',
        text: 'A scholar who talks too much on an island that listens.',
      },
      { saga: 'emberdark', book: 1, as: 'The president', text: 'She has a whole people to look after now.' },
    ],
  },
  {
    character: 'sak',
    name: 'Sak',
    sightings: [
      { saga: 'sixth-of-the-dusk', book: 1, as: 'Sak', text: 'A bird that shows corpses.' },
      { saga: 'emberdark', book: 1, as: 'Sak', text: 'She has learned to show something worse.' },
    ],
  },
  {
    character: 'kokerlii',
    name: 'Kokerlii',
    sightings: [
      { saga: 'sixth-of-the-dusk', book: 1, as: 'Kokerlii', text: 'A bird that hides thoughts, and sings.' },
      { saga: 'emberdark', book: 1, as: 'Kokerlii', text: 'An empty place on a shoulder.' },
    ],
  },
  {
    character: 'patji',
    name: 'Patji',
    sightings: [
      { saga: 'sixth-of-the-dusk', book: 1, as: 'Patji', text: 'An island that kills its children.' },
      { saga: 'emberdark', book: 1, as: 'Patji', text: 'An island with visiting hours.' },
    ],
  },
  {
    character: 'ones-above',
    name: 'The Ones Above',
    sightings: [
      {
        saga: 'sixth-of-the-dusk',
        book: 1,
        as: 'The Ones Above',
        text: 'Visitors who follow their own rules, to the letter.',
      },
      {
        saga: 'emberdark',
        book: 1,
        as: 'The Ones Above',
        text: 'They have faces now, and they are not all on the same side.',
      },
    ],
  },
  {
    character: 'lift',
    name: 'Lift',
    sightings: [
      {
        saga: 'stormlight-archive',
        book: 2,
        as: 'Lift',
        text: 'A thief who breaks into a palace for the dinner.',
      },
      { saga: 'edgedancer', book: 1, as: 'Lift', text: 'A girl who runs away from a comfortable bed.' },
    ],
  },
  {
    character: 'wyndle',
    name: 'Wyndle',
    sightings: [
      {
        saga: 'stormlight-archive',
        book: 2,
        as: 'Wyndle',
        text: 'A vine with a face and a great many worries.',
      },
      {
        saga: 'edgedancer',
        book: 1,
        as: 'Wyndle',
        text: 'The same vine, in a city that does not trust him.',
      },
    ],
  },
  {
    character: 'yanagawn',
    name: 'Yanagawn',
    sightings: [
      { saga: 'stormlight-archive', book: 2, as: 'Gawx', text: 'A young thief on his first big robbery.' },
      {
        saga: 'edgedancer',
        book: 1,
        as: 'Gawx',
        text: 'An emperor, whom one person still calls by his old name.',
      },
    ],
  },
  {
    character: 'nale',
    name: 'Nale',
    sightings: [
      { saga: 'stormlight-archive', book: 2, as: 'Nale', text: 'A man who kills with the right papers.' },
      {
        saga: 'edgedancer',
        book: 1,
        as: 'Darkness',
        text: 'What a girl calls him, when she has to call him something.',
      },
    ],
  },
  {
    character: 'szeth',
    name: 'Szeth',
    sightings: [
      { saga: 'stormlight-archive', book: 1, as: 'Szeth', text: 'An assassin in white, who weeps.' },
      { saga: 'edgedancer', book: 1, as: 'Szeth', text: 'A pupil who asks one question too many.' },
    ],
  },
  {
    character: 'rysn',
    name: 'Rysn',
    sightings: [
      { saga: 'stormlight-archive', book: 1, as: 'Rysn', text: 'An apprentice with a pot of grass.' },
      {
        saga: 'dawnshard',
        book: 1,
        as: 'Rysn',
        text: 'She has a ship, a chair and a course that nobody has come back from.',
      },
    ],
  },
  {
    character: 'chiri',
    name: 'Chiri-Chiri',
    sightings: [
      { saga: 'stormlight-archive', book: 2, as: 'Chiri-Chiri', text: 'A small thing that eats light.' },
      { saga: 'dawnshard', book: 1, as: 'Chiri-Chiri', text: 'She is ill, and the cure is on an island.' },
    ],
  },
  {
    character: 'vstim',
    name: 'Vstim',
    sightings: [
      { saga: 'stormlight-archive', book: 1, as: 'Vstim', text: 'A trader who teaches patience.' },
      { saga: 'dawnshard', book: 1, as: 'Vstim', text: 'He gives a ship away.' },
    ],
  },
  {
    character: 'lopen',
    name: 'Lopen',
    sightings: [
      {
        saga: 'stormlight-archive',
        book: 1,
        as: 'Lopen',
        text: 'A bridgeman with one arm and many cousins.',
      },
      {
        saga: 'dawnshard',
        book: 1,
        as: 'Lopen',
        text: 'Two arms, one spren, and an oath he did not expect to say.',
      },
    ],
  },
  {
    character: 'cord',
    name: 'Cord',
    sightings: [
      { saga: 'stormlight-archive', book: 3, as: 'Cord', text: 'The daughter of the best cook in the army.' },
      { saga: 'dawnshard', book: 1, as: 'Cord', text: 'She goes looking for the gods of her people.' },
    ],
  },
  {
    character: 'navani',
    name: 'Navani',
    sightings: [
      { saga: 'stormlight-archive', book: 1, as: 'Navani', text: "A king's mother who builds machines." },
      { saga: 'dawnshard', book: 1, as: 'Navani', text: 'She sends a ship where she cannot go.' },
    ],
  },
  {
    character: 'rushu',
    name: 'Rushu',
    sightings: [
      { saga: 'dawnshard', book: 1, as: 'Rushu', text: 'The scholar of the expedition.' },
      {
        saga: 'stormlight-archive',
        book: 4,
        as: 'Rushu',
        text: 'The best helper in the tower, when she remembers what for.',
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

/** True for those who are met on more than one world, and not only in more than one saga. */
export const roams = (atlas: Atlas, traveller: Traveller, reading: Reading) =>
  new Set(worldsOf(atlas, trail(traveller, reading))).size > 1;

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
