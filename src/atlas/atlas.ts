import { crossings } from './crossings';
import { mistbornEra1 } from './sagas/mistborn-era-1';
import type { Atlas } from './types';
import { worlds } from './worlds';

export const atlas: Atlas = {
  worlds,
  sagas: [mistbornEra1],
  planned: [
    { id: 'mistborn-era-2', title: 'Mistborn: Wax and Wayne', world: 'scadrial' },
    { id: 'stormlight-archive', title: 'The Stormlight Archive', world: 'roshar' },
    { id: 'elantris', title: 'Elantris', world: 'sel' },
    { id: 'warbreaker', title: 'Warbreaker', world: 'nalthis' },
    { id: 'white-sand', title: 'White Sand', world: 'taldain' },
    { id: 'shadows-for-silence', title: 'Shadows for Silence in the Forests of Hell', world: 'threnody' },
    { id: 'sixth-of-the-dusk', title: 'Sixth of the Dusk', world: 'first-of-the-sun' },
  ],
  crossings,
};
