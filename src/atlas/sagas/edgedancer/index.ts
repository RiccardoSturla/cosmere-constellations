import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const edgedancer: Saga = {
  id: 'edgedancer',
  title: 'Edgedancer',
  world: 'roshar',
  author: 'Brandon Sanderson',
  scenery: 'trenches',
  notice:
    'It happens right after Words of Radiance, the second book of The Stormlight Archive, and gives its ending away.',
  books: [
    {
      number: 1,
      title: 'Edgedancer',
      mood: {
        zenith: '#0a1626',
        haze: '#3b4560',
        horizon: '#c08a5c',
        mist: '#d9b48c',
        sun: '#ffd694',
        mistAmount: 0.4,
        ash: 0.12,
      },
    },
  ],
  groups: [
    { id: 'run', name: 'On the run', color: '#c9f0a8', center: [-10, 16, 6] },
    { id: 'city', name: 'Yeddaw', color: '#ffd9a0', center: [14, 4, -2] },
    { id: 'hunt', name: 'The hunters', color: '#a9b8f5', center: [-8, -22, -4] },
  ],
  appearances: characters,
  bonds,
};
