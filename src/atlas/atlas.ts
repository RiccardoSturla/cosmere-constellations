import { mistbornEra1 } from './sagas/mistborn-era-1';
import { stormlightArchive } from './sagas/stormlight-archive';
import { travellers } from './travellers';
import type { Atlas } from './types';
import { worlds } from './worlds';

export const atlas: Atlas = {
  worlds,
  sagas: [mistbornEra1, stormlightArchive],
  planned: [
    {
      id: 'mistborn-era-2',
      title: 'Mistborn: Wax and Wayne',
      world: 'scadrial',
      books: ['The Alloy of Law', 'Shadows of Self', 'The Bands of Mourning', 'The Lost Metal'],
    },
    { id: 'secret-history', title: 'Mistborn: Secret History', world: 'scadrial', books: ['Secret History'] },
    { id: 'elantris', title: 'Elantris', world: 'sel', books: ['Elantris'] },
    { id: 'warbreaker', title: 'Warbreaker', world: 'nalthis', books: ['Warbreaker'] },
    { id: 'white-sand', title: 'White Sand', world: 'taldain', books: ['White Sand'] },
    {
      id: 'shadows-for-silence',
      title: 'Shadows for Silence in the Forests of Hell',
      world: 'threnody',
      books: ['Shadows for Silence'],
    },
    {
      id: 'sixth-of-the-dusk',
      title: 'Sixth of the Dusk',
      world: 'first-of-the-sun',
      books: ['Sixth of the Dusk'],
    },
    { id: 'tress', title: 'Tress of the Emerald Sea', world: 'lumar', books: ['Tress of the Emerald Sea'] },
    {
      id: 'yumi',
      title: 'Yumi and the Nightmare Painter',
      world: 'komashi',
      books: ['Yumi and the Nightmare Painter'],
    },
    { id: 'sunlit-man', title: 'The Sunlit Man', world: 'canticle', books: ['The Sunlit Man'] },
  ],
  travellers,
};
