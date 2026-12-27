import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const elantris: Saga = {
  id: 'elantris',
  title: 'Elantris',
  world: 'sel',
  author: 'Brandon Sanderson',
  scenery: 'elantris',
  books: [
    {
      number: 1,
      title: 'Elantris',
      mood: {
        zenith: '#07121c',
        haze: '#1d4250',
        horizon: '#6f8478',
        mist: '#a9c2b6',
        sun: '#fff1c0',
        mistAmount: 0.55,
        ash: 0.12,
      },
    },
  ],
  groups: [
    { id: 'fallen', name: 'The fallen city', color: '#b9e4e8', center: [-24, 20, 4] },
    { id: 'court', name: 'The court of Arelon', color: '#cfb0f5', center: [24, 26, -6] },
    { id: 'teod', name: 'The princess and her family', color: '#a9ccf2', center: [4, -24, 8] },
    { id: 'derethi', name: 'The priests', color: '#ff9a78', center: [-24, -44, -6] },
  ],
  appearances: characters,
  bonds,
};
