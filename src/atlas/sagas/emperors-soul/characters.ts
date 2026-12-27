import type { Appearance } from '../../types';

export const characters: Appearance[] = [
  // The palace
  {
    character: 'shai',
    name: 'Shai',
    wiki: 'Shai',
    group: 'cell',
    weight: 10,
    entries: [
      {
        book: 1,
        role: 'Forger',
        text: 'She can persuade a table that it has always been beautiful. They catch her with a stolen sceptre and offer her a deal: a new soul for an emperor who has lost his, in a hundred days. Everybody knows that it cannot be done. She stays longer than she should, because it is the best thing she will ever make.',
      },
    ],
  },
  {
    character: 'gaotona',
    name: 'Gaotona',
    wiki: 'Gaotona',
    group: 'palace',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'The honest arbiter',
        text: 'He comes every day to a thief who disgusts him, and every day he understands a little more. In the end he burns a book, and keeps what was in it.',
      },
    ],
  },
  {
    character: 'frava',
    name: 'Frava',
    wiki: 'Frava',
    group: 'palace',
    weight: 6,
    entries: [
      {
        book: 1,
        role: 'The arbiter with a plan',
        text: 'She has decided that the thief will die when the work is done. She keeps the plans, and thinks nobody has noticed.',
      },
    ],
  },
  {
    character: 'ashravan',
    name: 'Ashravan',
    wiki: 'Ashravan',
    group: 'palace',
    weight: 7,
    entries: [
      {
        book: 1,
        role: 'An emperor without a soul',
        text: 'An assassin has left his body whole and his mind empty. He was kind once, before comfort made him lazy. The new soul remembers which of the two he wanted to be.',
      },
    ],
  },
  {
    character: 'kurshina',
    name: 'Kurshina',
    group: 'palace',
    weight: 2,
    diesIn: 1,
    entries: [
      {
        book: 1,
        role: 'The empress',
        text: 'She died in the attack that the palace does not talk about. The mourning gives everybody a hundred days.',
      },
    ],
  },
  {
    character: 'zu',
    name: 'Zu',
    wiki: 'Zu',
    group: 'cell',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'Captain of the guard',
        text: 'He belongs to those who think that the empire is theirs by birth. He is waiting for the order.',
      },
    ],
  },
  {
    character: 'hurli',
    name: 'Hurli',
    group: 'cell',
    weight: 2,
    entries: [
      {
        book: 1,
        role: 'A guard who plays cards',
        text: 'He loses to the prisoner, day after day, and tells her more than he should.',
      },
    ],
  },
  {
    character: 'bloodsealer',
    name: 'The Bloodsealer',
    wiki: 'Bloodsealer',
    group: 'cell',
    weight: 4,
    entries: [
      {
        book: 1,
        role: 'The other craft',
        text: 'Every day he paints her door with her own blood, so that his creatures can find her. He is paid, and he enjoys it.',
      },
    ],
  },
];
