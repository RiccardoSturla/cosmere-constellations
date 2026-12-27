import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const tress: Saga = {
  id: 'tress',
  title: 'Tress of the Emerald Sea',
  world: 'lumar',
  author: 'Brandon Sanderson',
  scenery: 'spores',
  books: [
    {
      number: 1,
      title: 'Tress of the Emerald Sea',
      mood: {
        zenith: '#04141a',
        haze: '#0d4a4a',
        horizon: '#27754f',
        mist: '#5cb285',
        sun: '#c9f5b0',
        mistAmount: 0.35,
        ash: 0.7,
      },
    },
  ],
  groups: [
    { id: 'rock', name: 'The Rock', color: '#ffd9a0', center: [-16, 24, 4] },
    { id: 'ship', name: "The Crow's Song", color: '#9fe8bf', center: [10, -2, 2] },
    { id: 'far', name: 'Beyond the emerald', color: '#cfb0f5', center: [-10, -34, -8] },
  ],
  appearances: characters,
  bonds,
};
