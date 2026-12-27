import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const yumi: Saga = {
  id: 'yumi',
  title: 'Yumi and the Nightmare Painter',
  world: 'komashi',
  author: 'Brandon Sanderson',
  scenery: 'hion',
  books: [
    {
      number: 1,
      title: 'Yumi and the Nightmare Painter',
      mood: {
        zenith: '#05040d',
        haze: '#161030',
        horizon: '#3a1f52',
        mist: '#2c2350',
        sun: '#ff8fdc',
        mistAmount: 0.7,
        ash: 0.25,
      },
    },
  ],
  groups: [
    { id: 'torio', name: 'Torio', color: '#ffcf8a', center: [-12, 20, 2] },
    { id: 'kilahito', name: 'Kilahito', color: '#8fe6f2', center: [8, -16, 2] },
  ],
  appearances: characters,
  bonds,
};
