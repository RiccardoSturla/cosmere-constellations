import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['raoden', 'galladon'],
    start: {
      kind: 'alliance',
      text: 'Galladon explains to Raoden how things work in Elantris, and expects him to give up.',
    },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'The optimist and the other one. Neither would have lasted a month alone.',
      },
    ],
  },
  {
    between: ['raoden', 'karata'],
    start: { kind: 'conflict', text: 'Karata wants him out of her territory.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Raoden helps Karata to save one child, and she brings him her people.',
      },
    ],
  },
  {
    between: ['raoden', 'shaor'],
    start: { kind: 'conflict', text: "Shaor's people attack anybody who carries food." },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: "Shaor's followers want food, and take it. Raoden decides to give it to them.",
      },
    ],
  },
  {
    between: ['raoden', 'taan'],
    stages: [{ book: 1, kind: 'alliance', text: 'Raoden shows Taan the carvings under the dirt.' }],
  },
  {
    between: ['raoden', 'saolin'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Saolin is his first captain, and the first grave that hurts.' },
    ],
  },
  {
    between: ['raoden', 'kahar'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Raoden gives a broom to a man who had lost everything else.' },
    ],
  },
  {
    between: ['raoden', 'ien'],
    start: { kind: 'family', text: 'The light that brought him up.' },
    stages: [{ book: 1, kind: 'family', text: 'The light that brought him up.' }],
  },
  {
    between: ['raoden', 'iadon'],
    start: { kind: 'family', text: 'The son thinks of the people, and the father of the accounts.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'The son who thought of the people, and the father who thought of the accounts.',
      },
    ],
  },
  {
    between: ['raoden', 'sarene'],
    start: { kind: 'love', text: 'They have written to each other for a year, and have never met.' },
    stages: [
      {
        book: 1,
        kind: 'love',
        text: 'They write letters, they marry by contract, they meet as strangers. In that order.',
      },
    ],
  },
  {
    between: ['raoden', 'roial'],
    start: { kind: 'alliance', text: 'Roial and the prince used to meet, to talk about a better country.' },
    stages: [
      { book: 1, kind: 'alliance', text: "Roial and his friends kept meeting after the prince's funeral." },
    ],
  },
  {
    between: ['raoden', 'lukel'],
    start: { kind: 'alliance', text: 'Old friends.' },
    stages: [
      { book: 1, kind: 'alliance', text: 'Lukel is one of the friends who mourned him over good wine.' },
    ],
  },
  {
    between: ['raoden', 'dilaf'],
    stages: [{ book: 1, kind: 'conflict', text: 'A new light against an old hatred.' }],
  },
  {
    between: ['raoden', 'hoid'],
    stages: [{ book: 1, kind: 'alliance', text: 'Raoden needs weapons, and a beggar brings them.' }],
  },
  {
    between: ['galladon', 'sarene'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Galladon watches the two of them pretend not to be in love, with great patience.',
      },
    ],
  },
  {
    between: ['galladon', 'karata'],
    stages: [{ book: 1, kind: 'alliance', text: 'They build something in which neither of them believed.' }],
  },
  {
    between: ['galladon', 'hoid'],
    stages: [{ book: 1, kind: 'alliance', text: 'They meet at the gate over crates that do not exist.' }],
  },
  {
    between: ['karata', 'dilaf'],
    stages: [{ book: 1, kind: 'conflict', text: "Dilaf's monks kill Karata in Teod." }],
  },
  {
    between: ['shaor', 'saolin'],
    stages: [{ book: 1, kind: 'conflict', text: "Saolin holds the line against Shaor's people." }],
  },
  {
    between: ['taan', 'karata'],
    stages: [{ book: 1, kind: 'conflict', text: 'They shared a ruin by fighting over each street.' }],
  },
  {
    between: ['kahar', 'galladon'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'The old man starts to clean, and even Galladon has nothing to say.',
      },
    ],
  },
  {
    between: ['sarene', 'iadon'],
    start: { kind: 'conflict', text: 'Sarene is polite to the king, and it drives him mad.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Sarene is polite to the king, and it drives him mad.' }],
  },
  {
    between: ['sarene', 'eventeo'],
    start: { kind: 'family', text: 'Father and daughter, both stubborn, with a sea between them.' },
    stages: [
      { book: 1, kind: 'family', text: 'Father and daughter, both stubborn, with a sea between them.' },
    ],
  },
  {
    between: ['sarene', 'ashe'],
    start: {
      kind: 'alliance',
      text: 'Ashe has been with Sarene since she was a child. He is her adviser, and her conscience.',
    },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Ashe has been with Sarene since she was a child. He is her best adviser, and her conscience.',
      },
    ],
  },
  {
    between: ['sarene', 'kiin'],
    start: { kind: 'family', text: 'The uncle who disappeared, and turns out to be an excellent cook.' },
    stages: [
      { book: 1, kind: 'family', text: 'The uncle who disappeared, and turns out to be an excellent cook.' },
    ],
  },
  {
    between: ['sarene', 'hrathen'],
    start: {
      kind: 'conflict',
      text: 'A princess and a priest who want the same country for different reasons.',
    },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The best conversation in the city, between two people who want to defeat each other.',
      },
    ],
  },
  {
    between: ['sarene', 'roial'],
    stages: [{ book: 1, kind: 'alliance', text: 'Roial is the first one at court to take her seriously.' }],
  },
  {
    between: ['sarene', 'telrii'],
    stages: [{ book: 1, kind: 'conflict', text: 'Sarene sees what Telrii has sold.' }],
  },
  {
    between: ['sarene', 'shuden'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Shuden lets Sarene try his dance, and she lands on the floor.' },
    ],
  },
  {
    between: ['sarene', 'eondel'],
    stages: [{ book: 1, kind: 'alliance', text: 'Eondel would lend his army to nobody else.' }],
  },
  { between: ['sarene', 'ahan'], stages: [{ book: 1, kind: 'conflict', text: 'Sarene trusted him.' }] },
  {
    between: ['sarene', 'dilaf'],
    stages: [{ book: 1, kind: 'conflict', text: 'Dilaf wants Sarene to die as his wife did.' }],
  },
  {
    between: ['sarene', 'torena'],
    start: {
      kind: 'mentor',
      text: 'Sarene teaches the ladies of the court to fence, and Torena is the best of them.',
    },
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Sarene teaches Torena to hold a sword, in a room full of embroidery.',
      },
    ],
  },
  {
    between: ['sarene', 'kaise'],
    start: { kind: 'family', text: 'Cousins.' },
    stages: [{ book: 1, kind: 'family', text: 'The only relative who asks the right questions.' }],
  },
  {
    between: ['sarene', 'lukel'],
    start: { kind: 'family', text: 'Cousins, who argue as if they had grown up together.' },
    stages: [{ book: 1, kind: 'family', text: 'Cousins, who argue as if they had grown up together.' }],
  },
  {
    between: ['iadon', 'eshen'],
    start: { kind: 'family', text: 'King and queen.' },
    stages: [
      { book: 1, kind: 'conflict', text: 'The king has a queen, and one night he needs an offering.' },
    ],
  },
  {
    between: ['iadon', 'telrii'],
    stages: [{ book: 1, kind: 'conflict', text: 'A king who counts coins, and a duke who counts days.' }],
  },
  {
    between: ['roial', 'ahan'],
    stages: [{ book: 1, kind: 'conflict', text: 'Old friends. One of them opens the door to the soldiers.' }],
  },
  {
    between: ['roial', 'telrii'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Telrii has him killed, on a night when he had come to plan a better country.',
      },
    ],
  },
  {
    between: ['eondel', 'telrii'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Eondel walks into the palace with his men, and does not mean to come out.',
      },
    ],
  },
  {
    between: ['eondel', 'roial'],
    stages: [{ book: 1, kind: 'alliance', text: 'Eondel loved Roial like an older brother.' }],
  },
  {
    between: ['shuden', 'torena'],
    stages: [{ book: 1, kind: 'love', text: 'Torena steps on his feet, and Shuden does not complain.' }],
  },
  {
    between: ['ahan', 'torena'],
    start: { kind: 'family', text: 'Father and daughter.' },
    stages: [{ book: 1, kind: 'family', text: 'Torena learns what her father has done.' }],
  },
  {
    between: ['ahan', 'hrathen'],
    stages: [{ book: 1, kind: 'alliance', text: 'Ahan sells information to the winning side.' }],
  },
  {
    between: ['kiin', 'daora'],
    start: { kind: 'love', text: 'Husband and wife.' },
    stages: [{ book: 1, kind: 'love', text: 'A pirate, and the woman who made him stay on land.' }],
  },
  {
    between: ['kiin', 'lukel'],
    start: { kind: 'family', text: 'A father who can cook, and a son who can sell.' },
    stages: [{ book: 1, kind: 'family', text: 'A father who can cook, and a son who can sell.' }],
  },
  {
    between: ['kiin', 'adien'],
    start: { kind: 'family', text: 'Father and son.' },
    stages: [{ book: 1, kind: 'family', text: "Kiin keeps his son's secret behind closed shutters." }],
  },
  {
    between: ['kiin', 'eventeo'],
    stages: [{ book: 1, kind: 'conflict', text: 'Two brothers and one throne, long ago.' }],
  },
  {
    between: ['lukel', 'jalla'],
    start: { kind: 'love', text: 'Lukel talks for both of them.' },
    stages: [{ book: 1, kind: 'love', text: 'Lukel talks for both of them.' }],
  },
  {
    between: ['daora', 'kaise'],
    start: { kind: 'family', text: 'Daora sends her to bed when the talk becomes interesting.' },
    stages: [{ book: 1, kind: 'family', text: 'Daora sends her to bed when the talk becomes interesting.' }],
  },
  {
    between: ['kaise', 'daorn'],
    start: { kind: 'family', text: 'Brother and sister, who spy as a team.' },
    stages: [{ book: 1, kind: 'family', text: 'They spy as a team.' }],
  },
  {
    between: ['adien', 'raoden'],
    stages: [{ book: 1, kind: 'alliance', text: 'Adien knows a distance that nobody has measured.' }],
  },
  {
    between: ['hrathen', 'dilaf'],
    start: { kind: 'conflict', text: 'Hrathen has been given an assistant with too much fervour.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Hrathen thinks he has an assistant who is too fervent. Dilaf has watched him from the beginning.',
      },
    ],
  },
  {
    between: ['hrathen', 'wyrn'],
    start: { kind: 'conflict', text: 'An order, a date, and no thanks.' },
    stages: [{ book: 1, kind: 'conflict', text: 'An order, a date, and no thanks.' }],
  },
  {
    between: ['hrathen', 'telrii'],
    stages: [{ book: 1, kind: 'alliance', text: 'Hrathen buys Telrii a throne.' }],
  },
  {
    between: ['hrathen', 'fjon'],
    start: { kind: 'conflict', text: 'Hrathen takes his place.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Hrathen removes Fjon with a promotion.' }],
  },
  {
    between: ['hrathen', 'omin'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Two priests in one town. One of them has a crowd, the other one has peace.',
      },
    ],
  },
  {
    between: ['dilaf', 'wyrn'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'The Wyrn trusts the monk with the carved bones more than the priest in armour.',
      },
    ],
  },
  {
    between: ['ashe', 'ien'],
    stages: [{ book: 1, kind: 'alliance', text: 'Ashe finds a mad Seon, and does not leave him alone.' }],
  },
  {
    between: ['eventeo', 'wyrn'],
    stages: [{ book: 1, kind: 'conflict', text: 'Eventeo kneels to save his people. He does not mean it.' }],
  },
  {
    between: ['omin', 'sarene'],
    stages: [{ book: 1, kind: 'alliance', text: 'Omin is the only one who asks Sarene how she is.' }],
  },
];
