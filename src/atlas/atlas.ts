import { crossings } from './crossings';
import { mistbornEra1 } from './sagas/mistborn-era-1';
import type { Atlas } from './types';

export const atlas: Atlas = {
  sagas: [mistbornEra1],
  planned: [
    { id: 'mistborn-era-2', title: 'Mistborn: Wax and Wayne', world: 'Scadrial' },
    { id: 'stormlight-archive', title: 'The Stormlight Archive', world: 'Roshar' },
    { id: 'elantris', title: 'Elantris', world: 'Sel' },
    { id: 'warbreaker', title: 'Warbreaker', world: 'Nalthis' },
  ],
  crossings,
};
