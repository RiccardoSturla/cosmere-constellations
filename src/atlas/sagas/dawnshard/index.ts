import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const dawnshard: Saga = {
  id: 'dawnshard',
  title: 'Dawnshard',
  world: 'roshar',
  author: 'Brandon Sanderson',
  scenery: 'reef',
  notice:
    'It happens after Oathbringer, the third book of The Stormlight Archive, and gives its ending away.',
  books: [
    {
      number: 1,
      title: 'Dawnshard',
      mood: {
        zenith: '#04161f',
        haze: '#134a58',
        horizon: '#5fa39c',
        mist: '#9fd6cc',
        sun: '#e6fff0',
        mistAmount: 0.6,
        ash: 0.2,
      },
    },
  ],
  groups: [
    { id: 'ship', name: 'The Wandersail', color: '#ffd9a0', center: [-12, 16, 4] },
    { id: 'guests', name: 'Radiants and friends', color: '#a9d4ff', center: [12, 2, 2] },
    { id: 'island', name: 'Akinah', color: '#cfb0f5', center: [-6, -24, -6] },
  ],
  appearances: characters,
  bonds,
};
