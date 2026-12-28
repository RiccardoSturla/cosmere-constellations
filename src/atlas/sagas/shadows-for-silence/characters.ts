import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // The waystop
  {
    character: 'silence',
    name: 'Silence Montane',
    intro:
      'The owner of a waystop, an inn in the Forests of Hell, where the dead walk between the trees. She has debts, and a second trade.',
    wiki: 'Silence_Montane',
    group: 'inn',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'Innkeeper, bounty hunter',
        text: 'She pours beer with a stern face, and hunts killers at night under another name, because taxes have to be paid. Do not kindle flame, do not shed blood, do not run at night. In one evening she breaks more than one of these rules.',
        also: ['The White Fox'],
      },
    ],
  },
  {
    character: 'william-ann',
    name: 'William Ann',
    intro: "Silence's daughter, who works at the inn and wants to be trusted with more.",
    wiki: 'William_Ann',
    group: 'inn',
    weight: 8,
    entries: [
      {
        book: 1,
        role: 'Her daughter',
        text: 'She is fourteen and named after her father. She goes into the Forests for the first time, runs when she must not, and her mother has to give her everything she has.',
      },
    ],
  },
  {
    character: 'sebruki',
    name: 'Sebruki',
    intro: 'A little girl whom Silence has taken in after bandits destroyed her home.',
    wiki: 'Sebruki',
    group: 'inn',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The child who does not cry',
        text: 'Bandits killed her family. She pays with a coin to have one of them killed, and nobody at the inn laughs.',
      },
    ],
  },
  {
    character: 'dob',
    name: 'Dob',
    intro: 'The stableman at the inn.',
    group: 'inn',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'Stableman',
        text: 'He is slow, faithful, and quick on the one night when he has to be.',
      },
    ],
  },
  {
    character: 'grandmother',
    name: "Silence's grandmother",
    intro: 'The woman who raised Silence, long ago, and whose rules Silence still repeats.',
    group: 'inn',
    weight: 5,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'A voice, and something in a room',
        text: 'She taught Silence everything with a hard hand. She is dead, and she is still in the house, behind a door with silver on it.',
      },
    ],
  },
  {
    character: 'daggon',
    name: 'Daggon',
    intro: 'A regular at the inn, who loves the stories about the famous bounty hunters.',
    wiki: 'Daggon',
    group: 'inn',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'A regular customer',
        text: 'He drinks his beer and tells the story of the White Fox. He does not suspect who fills his cup.',
      },
    ],
  },
  {
    character: 'lamentation',
    name: 'Lamentation Winebare',
    intro: 'A guest at the inn, on her way with a group of travellers.',
    wiki: 'Lamentation_Winebare',
    group: 'inn',
    weight: 3,
    entries: [
      {
        book: 1,
        role: 'A lady with a pack',
        text: 'She travels with the soldiers of the forts, and asks more questions than the innkeeper likes.',
      },
    ],
  },
  // The hunters and the hunted
  {
    character: 'chesterton',
    name: 'Chesterton Divide',
    intro: 'A bandit and a murderer, with a large price on his head.',
    wiki: 'Chesterton_Divide',
    group: 'forest',
    weight: 6,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The bounty',
        text: 'He killed whole families along the roads. He sits down to dinner at the inn, and does not know that he is being weighed.',
      },
    ],
  },
  {
    character: 'red-hunter',
    name: 'Red',
    intro: 'A man who hangs around the inn and lives by the bounties of others.',
    wiki: 'Red',
    group: 'forest',
    weight: 4,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The other hunter',
        text: 'He waits until somebody else has done the work. He brings fire and noise into the Forests, and the Forests notice.',
      },
    ],
  },
  {
    character: 'theopolis',
    name: 'Theopolis',
    intro: 'A tax collector from the forts, to whom Silence owes money.',
    wiki: 'Theopolis',
    group: 'forest',
    weight: 7,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The tax man',
        text: "He has followed the money for years, and wants the inn, the girl and the silver. He slaps an old lady's granddaughter, and there is blood, and there is a door.",
      },
    ],
  },
  {
    character: 'shades',
    name: 'The shades',
    intro: 'The ghosts of the Forests. Fire, blood and running make them furious, and silver holds them off.',
    wiki: 'Shade',
    group: 'forest',
    weight: 5,
    entries: [
      {
        book: 1,
        role: 'The dead of the Forests',
        text: 'Green eyes among the trees. They ignore you if you know the rules. When you break them the eyes turn red.',
      },
    ],
  },
];
