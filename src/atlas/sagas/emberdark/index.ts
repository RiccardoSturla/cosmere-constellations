import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const emberdark: Saga = {
  id: 'emberdark',
  title: 'Isles of the Emberdark',
  world: 'first-of-the-sun',
  author: 'Brandon Sanderson',
  scenery: 'embers',
  notice: 'It tells what comes after Sixth of the Dusk, and repeats that story along the way.',
  books: [
    {
      number: 1,
      title: 'Isles of the Emberdark',
      mood: {
        zenith: '#040308',
        haze: '#1a0f1f',
        horizon: '#5c2418',
        mist: '#4a2430',
        sun: '#ff9a4a',
        mistAmount: 0.6,
        ash: 0.5,
      },
    },
  ],
  groups: [
    { id: 'sun', name: 'First of the Sun', color: '#b9e58c', center: [-14, 20, 4] },
    { id: 'crew', name: 'The Dynamic', color: '#8fd0ff', center: [12, -2, 2] },
    { id: 'powers', name: 'Those who want something', color: '#ff9a78', center: [-6, -32, -6] },
  ],
  appearances: characters,
  bonds,
};
