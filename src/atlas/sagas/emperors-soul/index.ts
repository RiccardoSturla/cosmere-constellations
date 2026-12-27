import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const emperorsSoul: Saga = {
  id: 'emperors-soul',
  title: "The Emperor's Soul",
  world: 'sel',
  author: 'Brandon Sanderson',
  scenery: 'palace',
  books: [
    {
      number: 1,
      title: "The Emperor's Soul",
      mood: {
        zenith: '#140a08',
        haze: '#4a2014',
        horizon: '#8f4a28',
        mist: '#b98a5a',
        sun: '#e8923c',
        mistAmount: 0.5,
        ash: 0.08,
      },
    },
  ],
  groups: [
    { id: 'cell', name: 'Around the prisoner', color: '#ffab9c', center: [-8, -12, 4] },
    { id: 'palace', name: 'The palace', color: '#ece0b2', center: [8, 16, -4] },
  ],
  appearances: characters,
  bonds,
};
