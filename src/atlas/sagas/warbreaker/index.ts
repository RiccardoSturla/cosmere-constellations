import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const warbreaker: Saga = {
  id: 'warbreaker',
  title: 'Warbreaker',
  world: 'nalthis',
  author: 'Brandon Sanderson',
  scenery: 'tropics',
  books: [
    {
      number: 1,
      title: 'Warbreaker',
      mood: {
        zenith: '#0a0f26',
        haze: '#3b2560',
        horizon: '#b04a6c',
        mist: '#c8709a',
        sun: '#f0914a',
        mistAmount: 0.4,
        ash: 0,
      },
    },
  ],
  groups: [
    { id: 'idris', name: 'The house of Idris', color: '#d6e4f0', center: [-20, 34, 2] },
    { id: 'gods', name: 'The Court of Gods', color: '#ffb3dc', center: [20, 4, -4] },
    { id: 'streets', name: 'People with swords', color: '#ffcf8a', center: [-16, -34, 6] },
  ],
  appearances: characters,
  bonds,
};
