import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const sunlitMan: Saga = {
  id: 'sunlit-man',
  title: 'The Sunlit Man',
  world: 'canticle',
  author: 'Brandon Sanderson',
  scenery: 'dawn',
  notice:
    'It happens many years after the first five books of The Stormlight Archive, and tells what became of one of their people.',
  books: [
    {
      number: 1,
      title: 'The Sunlit Man',
      mood: {
        zenith: '#080512',
        haze: '#331426',
        horizon: '#a03a1a',
        mist: '#8a4a3a',
        sun: '#ef8436',
        mistAmount: 0.45,
        ash: 0.8,
      },
    },
  ],
  groups: [
    { id: 'nomad', name: 'The man who runs', color: '#a9ccf2', center: [-10, 26, 4] },
    { id: 'beacon', name: 'Beacon', color: '#ffe0a0', center: [12, 0, 4] },
    { id: 'cities', name: 'The other cities', color: '#ff9a78', center: [-8, -30, -6] },
  ],
  appearances: characters,
  bonds,
};
