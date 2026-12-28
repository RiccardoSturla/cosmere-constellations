import type { Bond } from '../../types';

export const bonds: Bond[] = [
  {
    between: ['tress', 'charlie'],
    start: {
      kind: 'love',
      text: 'A girl with cups, and a boy with stories. Neither of them has said it yet.',
    },
    stages: [
      {
        book: 1,
        kind: 'love',
        text: 'Charlie sent her a cup for every princess he did not marry. Tress crosses three seas for him, with him beside her all the way.',
      },
    ],
  },
  {
    between: ['tress', 'lem'],
    start: { kind: 'family', text: 'Father and daughter.' },
    stages: [{ book: 1, kind: 'family', text: 'Lem asks if she is sure. Then he looks for a barrel.' }],
  },
  {
    between: ['tress', 'ulba'],
    start: { kind: 'family', text: 'Mother and daughter.' },
    stages: [
      {
        book: 1,
        kind: 'family',
        text: 'Ulba taught her to think of others first, and it works on pirates too.',
      },
    ],
  },
  {
    between: ['tress', 'crow'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The captain notices that this girl is not afraid of spores, and starts to count what she is worth.',
      },
    ],
  },
  {
    between: ['tress', 'fort'],
    start: { kind: 'alliance', text: 'The first kind word on the ship is written on a board.' },
    stages: [{ book: 1, kind: 'alliance', text: 'The first kind word on the ship is written on a board.' }],
  },
  {
    between: ['tress', 'ann'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Tress is a captain without experience, and Ann is a gunner without aim.',
      },
    ],
  },
  {
    between: ['tress', 'salay'],
    stages: [{ book: 1, kind: 'alliance', text: 'Salay asks Tress to stay, for the good of the others.' }],
  },
  {
    between: ['tress', 'laggart'],
    start: { kind: 'conflict', text: 'Laggart would like to throw her overboard.' },
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Laggart shows her how a cannon works, and would like to throw her overboard.',
      },
    ],
  },
  {
    between: ['tress', 'dougs'],
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'The Dougs would follow Tress anywhere. She should really learn their names.',
      },
    ],
  },
  {
    between: ['tress', 'ulaam'],
    stages: [{ book: 1, kind: 'alliance', text: 'Ulaam is the only one on board who enjoys her questions.' }],
  },
  {
    between: ['tress', 'hoid'],
    stages: [
      {
        book: 1,
        kind: 'mentor',
        text: 'Hoid tries to help Tress with a mouth that only says stupid things.',
      },
    ],
  },
  {
    between: ['tress', 'sorceress'],
    stages: [{ book: 1, kind: 'conflict', text: 'A window washer knocks at the door of a tower.' }],
  },
  {
    between: ['tress', 'xisis'],
    stages: [
      { book: 1, kind: 'alliance', text: 'Tress reads the terms, and offers the dragon a better servant.' },
    ],
  },
  {
    between: ['charlie', 'duke'],
    start: { kind: 'family', text: 'A father who is ashamed, and a son who is not sorry.' },
    stages: [{ book: 1, kind: 'family', text: 'A father who is ashamed, and a son who is not sorry.' }],
  },
  {
    between: ['charlie', 'sorceress'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'The Sorceress turned Charlie into something small, and gave him orders.',
      },
    ],
  },
  {
    between: ['charlie', 'hoid'],
    stages: [{ book: 1, kind: 'alliance', text: 'Two men under a curse, and neither can say it.' }],
  },
  {
    between: ['crow', 'laggart'],
    start: { kind: 'alliance', text: 'Laggart would die for his captain.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Laggart would die for Crow. She would let him.' }],
  },
  {
    between: ['crow', 'xisis'],
    stages: [
      { book: 1, kind: 'conflict', text: 'Crow goes to the dragon for a cure, and stays as a servant.' },
    ],
  },
  {
    between: ['crow', 'salay'],
    stages: [{ book: 1, kind: 'conflict', text: 'Crow keeps the crew guilty, so that nobody can leave.' }],
  },
  {
    between: ['fort', 'ann'],
    start: { kind: 'alliance', text: 'Fort writes the bill, and Ann drives in the nails.' },
    stages: [{ book: 1, kind: 'alliance', text: 'Fort writes the bill, and Ann drives in the nails.' }],
  },
  {
    between: ['salay', 'fort'],
    start: { kind: 'alliance', text: 'Shipmates who trust each other.' },
    stages: [
      {
        book: 1,
        kind: 'alliance',
        text: 'Salay and Fort decided together that something had to be done about the captain.',
      },
    ],
  },
  {
    between: ['ann', 'laggart'],
    start: { kind: 'conflict', text: 'Laggart guards the cannon. Mostly from Ann.' },
    stages: [{ book: 1, kind: 'conflict', text: 'Laggart guards the cannon. Mostly from Ann.' }],
  },
  {
    between: ['ulaam', 'hoid'],
    stages: [{ book: 1, kind: 'alliance', text: 'Ulaam came to find him, saw the socks, and stayed.' }],
  },
  {
    between: ['hoid', 'sorceress'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'A bet with the Sorceress. Hoid is losing it, until the last page.',
      },
    ],
  },
  {
    between: ['lem', 'ulba'],
    start: { kind: 'love', text: 'Two people who have little, and share it well.' },
    stages: [{ book: 1, kind: 'love', text: 'Two people who had little, and shared it well.' }],
  },
  {
    between: ['dougs', 'crow'],
    stages: [
      {
        book: 1,
        kind: 'conflict',
        text: 'Crow has not learned their names either, and is not ashamed of it.',
      },
    ],
  },
];
