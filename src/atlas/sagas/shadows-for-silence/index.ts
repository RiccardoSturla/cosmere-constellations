import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const shadowsForSilence: Saga = {
  id: 'shadows-for-silence',
  title: 'Shadows for Silence in the Forests of Hell',
  world: 'threnody',
  author: 'Brandon Sanderson',
  scenery: 'forest',
  books: [
    {
      number: 1,
      title: 'Shadows for Silence',
      mood: {
        zenith: '#040a0c',
        haze: '#10262a',
        horizon: '#2f5148',
        mist: '#5f8a78',
        sun: '#a8e0c0',
        mistAmount: 0.9,
        ash: 0.15,
      },
    },
  ],
  groups: [
    { id: 'inn', name: 'The waystop', color: '#ffd9a0', center: [-6, 14, 4] },
    { id: 'forest', name: 'The Forests', color: '#9fe0bc', center: [8, -18, -6] },
  ],
  appearances: characters,
  bonds,
};
