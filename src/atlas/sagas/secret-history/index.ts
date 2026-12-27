import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const secretHistory: Saga = {
  id: 'secret-history',
  title: 'Mistborn: Secret History',
  world: 'scadrial',
  author: 'Brandon Sanderson',
  scenery: 'afterlife',
  notice:
    'The hidden side of The Original Trilogy, to be read after all three books. It also gives away a secret of The Bands of Mourning.',
  books: [
    {
      number: 1,
      title: 'Secret History',
      mood: {
        zenith: '#080a14',
        haze: '#232a42',
        horizon: '#6b7690',
        mist: '#aab4cc',
        sun: '#dfe8ff',
        mistAmount: 1,
        ash: 0.35,
      },
    },
  ],
  groups: [
    { id: 'crew', name: 'The people he left', color: '#a9ccf2', center: [-14, -16, 6] },
    { id: 'powers', name: 'Gods', color: '#f6f3ff', center: [6, 28, -12] },
    { id: 'walkers', name: 'From elsewhere', color: '#c8d6a4', center: [24, -10, 2] },
  ],
  appearances: characters,
  bonds,
};
