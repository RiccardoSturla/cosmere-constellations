import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['siri', 'vivenna'],
    start: {
      kind: 'family',
      text: 'Sisters. One was trained for a wedding, and the other one is sent to it.',
    },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Each of them came to save the other one. They have to learn who the other one has become.',
      },
    ],
  },
  {
    between: ['siri', 'dedelin'],
    start: { kind: 'family', text: 'Father and daughter.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Dedelin sends Siri because he can bear to lose her, and she knows it.',
      },
    ],
  },
  {
    between: ['siri', 'susebron'],
    start: { kind: 'love', text: 'The bride is terrified of the groom.' },
    stages: [
      { book: 1, kind: 'love', text: 'They were a treaty. Then they were two people with a picture book.' },
    ],
  },
  {
    between: ['siri', 'treledees'],
    start: { kind: 'conflict', text: 'Treledees explains her duty to her as one explains a machine.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'Treledees explains her duty to Siri as one explains a machine.' },
    ],
  },
  {
    between: ['siri', 'bluefingers'],
    start: { kind: 'alliance', text: 'Bluefingers is the only one in the palace who gives her advice.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Bluefingers warns her about the priests, and it is true that somebody wants her dead.',
      },
    ],
  },
  {
    between: ['siri', 'lightsong'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Lightsong teases Siri, and watches over her more than he admits.' },
    ],
  },
  {
    between: ['siri', 'hoid'],
    stages: [{ book: 1, kind: 'alliance', text: 'Siri asks for a story, and gets a warning.' }],
  },
  {
    between: ['siri', 'mab'],
    start: { kind: 'alliance', text: 'The kitchen was the best room in the palace.' },
    stages: [{ book: 1, kind: 'alliance', text: 'The kitchen was the best room in the palace.' }],
  },
  {
    between: ['siri', 'ridger'],
    start: { kind: 'family', text: 'Brother and sister.' },
    stages: [{ book: 1, kind: 'family', text: 'Siri was the sister who climbed out of windows.' }],
  },
  {
    between: ['vivenna', 'dedelin'],
    start: { kind: 'family', text: 'Vivenna is his favourite daughter.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Vivenna is his favourite, and that is why she is not the one who left.',
      },
    ],
  },
  {
    between: ['vivenna', 'fafen'],
    start: { kind: 'family', text: 'Sisters.' },
    stages: [{ book: 1, kind: 'family', text: 'Vivenna taught Fafen the prayers, and the patience.' }],
  },
  {
    between: ['vivenna', 'parlin'],
    start: { kind: 'alliance', text: 'Parlin follows her without asking why.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Parlin follows Vivenna without asking why, and he should have asked.',
      },
    ],
  },
  {
    between: ['vivenna', 'lemex'],
    stages: [
      { book: 1, kind: 'conflict', text: 'Lemex dies, and Vivenna wakes up with his crime inside her.' },
    ],
  },
  {
    between: ['vivenna', 'denth'],
    start: { kind: 'alliance', text: 'Denth makes her laugh, and tells her how the city works.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Denth was the first friend Vivenna made in the city, and the worst.',
      },
    ],
  },
  {
    between: ['vivenna', 'tonk-fah'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Tonk Fah made her laugh. Then Vivenna finds out what was in the cellar.',
      },
    ],
  },
  {
    between: ['vivenna', 'jewels'],
    start: { kind: 'conflict', text: 'Two faiths that find each other obscene.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Two faiths that find each other obscene.' }],
  },
  {
    between: ['vivenna', 'clod'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Vivenna is afraid of Clod, and he gives her a chance to run.' },
    ],
  },
  {
    between: ['vivenna', 'vasher'],
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Vasher is rude, he is impossible, and he teaches Vivenna to wake up a cloak.',
      },
    ],
  },
  {
    between: ['vivenna', 'nightblood'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The sword likes Vivenna very much. She is sick when she touches it.',
      },
    ],
  },
  {
    between: ['dedelin', 'lemex'],
    start: { kind: 'alliance', text: 'A king, and the last of his spies.' },
    stages: [{ book: 1, kind: 'alliance', text: 'A king, and the last of his spies.' }],
  },
  {
    between: ['dedelin', 'fafen'],
    start: { kind: 'family', text: 'Father and daughter.' },
    stages: [
      { book: 1, kind: 'family', text: 'Fafen is his daughter too, and she is not part of any treaty.' },
    ],
  },
  {
    between: ['susebron', 'treledees'],
    start: { kind: 'alliance', text: 'Treledees leads the priests who speak for the God King.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: "The priests took the God King's voice so that he could not use his power, and called it devotion.",
      },
    ],
  },
  {
    between: ['susebron', 'bluefingers'],
    stages: [{ book: 1, kind: 'conflict', text: "The secretary knows every key in the God King's palace." }],
  },
  {
    between: ['susebron', 'lightsong'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'One god gives his life, and the other one opens his mouth and speaks.',
      },
    ],
  },
  {
    between: ['lightsong', 'llarimar'],
    start: { kind: 'alliance', text: 'A god who jokes, and a priest who takes notes.' },
    stages: [{ book: 1, kind: 'family', text: 'Priest and god. Before that, two brothers in a boat.' }],
  },
  {
    between: ['lightsong', 'blushweaver'],
    start: { kind: 'love', text: 'They joke about it every day, so that neither has to say it.' },
    stages: [{ book: 1, kind: 'love', text: 'They joke about it every day, so that neither has to say it.' }],
  },
  {
    between: ['lightsong', 'allmother'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Allmother has refused him for years. This time Lightsong comes without a joke.',
      },
    ],
  },
  {
    between: ['lightsong', 'mercystar'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Lightsong plays the detective in her palace, and Mercystar plays the victim.',
      },
    ],
  },
  {
    between: ['lightsong', 'hopefinder'],
    stages: [{ book: 1, kind: 'alliance', text: 'A game with a child, and an army as the prize.' }],
  },
  {
    between: ['lightsong', 'bluefingers'],
    stages: [
      { book: 1, kind: 'conflict', text: 'Lightsong sees who has won only when he is already in a cage.' },
    ],
  },
  {
    between: ['blushweaver', 'bluefingers'],
    stages: [{ book: 1, kind: 'conflict', text: 'Bluefingers has her killed to prove that he is serious.' }],
  },
  {
    between: ['blushweaver', 'hopefinder'],
    stages: [{ book: 1, kind: 'alliance', text: 'Blushweaver collects the words that wake an army.' }],
  },
  {
    between: ['blushweaver', 'allmother'],
    stages: [{ book: 1, kind: 'conflict', text: 'Two ways to be a goddess.' }],
  },
  {
    between: ['bluefingers', 'denth'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: "Bluefingers pays, and the mercenary makes it look like somebody else's war.",
      },
    ],
  },
  {
    between: ['treledees', 'bluefingers'],
    stages: [{ book: 1, kind: 'conflict', text: 'Treledees never looked at his own secretary.' }],
  },
  {
    between: ['nanrovah', 'denth'],
    stages: [{ book: 1, kind: 'conflict', text: 'Denth holds his daughter in a cellar.' }],
  },
  {
    between: ['nanrovah', 'vasher'],
    stages: [{ book: 1, kind: 'alliance', text: 'A monster with a sword brings his little girl home.' }],
  },
  {
    between: ['vasher', 'nightblood'],
    start: { kind: 'alliance', text: 'Vasher carries the sword, and tells it to be quiet.' },
    stages: [{ book: 1, kind: 'family', text: 'Vasher made it, and he has to carry it.' }],
  },
  {
    between: ['vasher', 'denth'],
    start: { kind: 'conflict', text: 'They know each other, and it is an old story.' },
    stages: [
      { book: 1, kind: 'conflict', text: "Friends, once. One of them killed the other one's sister." },
    ],
  },
  {
    between: ['vasher', 'shashara'],
    stages: [
      {
        book: 1,
        kind: 'love',
        text: 'Vasher loved Shashara, and he killed her so that there would never be a second sword.',
      },
    ],
  },
  {
    between: ['vasher', 'arsteel'],
    start: { kind: 'conflict', text: 'People say that Vasher killed him.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Vasher killed him in a duel, and will not say how.' }],
  },
  {
    between: ['vasher', 'vahr'],
    start: { kind: 'conflict', text: 'A bargain in a cell.' },
    stages: [{ book: 1, kind: 'conflict', text: 'A bargain in a cell, and a quick end.' }],
  },
  {
    between: ['vasher', 'susebron'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Vasher gives a king the secret of the statues in his streets.' },
    ],
  },
  {
    between: ['vasher', 'lightsong'],
    stages: [
      { book: 1, kind: 'alliance', text: 'They pass each other, a god who hides and a god who jokes.' },
    ],
  },
  {
    between: ['denth', 'tonk-fah'],
    start: { kind: 'alliance', text: 'Partners for years.' },
    stages: [
      { book: 1, kind: 'alliance', text: "Two old friends, and one of them holds the other one's leash." },
    ],
  },
  {
    between: ['denth', 'jewels'],
    start: { kind: 'alliance', text: 'Jewels works for him, and believes in the work.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Jewels believes in the work. She does not ask what the work is.' },
    ],
  },
  { between: ['denth', 'shashara'], stages: [{ book: 1, kind: 'family', text: 'Shashara was his sister.' }] },
  {
    between: ['denth', 'arsteel'],
    start: { kind: 'alliance', text: 'A friend whom Denth has not finished mourning.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Denth misses him, and has made a purpose of it.' }],
  },
  {
    between: ['denth', 'parlin'],
    stages: [{ book: 1, kind: 'conflict', text: 'A question asked too hard, in a cellar.' }],
  },
  {
    between: ['jewels', 'clod'],
    start: { kind: 'alliance', text: 'Jewels looks after him, and corrects anybody who calls him a thing.' },
    stages: [{ book: 1, kind: 'love', text: 'Jewels talks to Clod as if he could answer.' }],
  },
  {
    between: ['nightblood', 'shashara'],
    stages: [{ book: 1, kind: 'family', text: 'Shashara gave it life, and only one order.' }],
  },
];
