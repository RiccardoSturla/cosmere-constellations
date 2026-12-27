import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const whiteSand: Saga = {
  id: 'white-sand',
  title: 'White Sand',
  world: 'taldain',
  author: 'Brandon Sanderson',
  scenery: 'dunes',
  books: [
    {
      number: 1,
      title: 'White Sand',
      mood: {
        zenith: '#0c1830',
        haze: '#2b4763',
        horizon: '#a37f58',
        mist: '#b79a70',
        sun: '#f3dfae',
        mistAmount: 0.3,
        ash: 0.5,
      },
    },
  ],
  groups: [
    { id: 'diem', name: 'The Diem', color: '#fff3cf', center: [-16, 20, 4] },
    { id: 'council', name: 'Lossand', color: '#ffc78a', center: [16, 8, -4] },
    { id: 'dark', name: 'From the dark side', color: '#a9b8f5', center: [-4, -26, 2] },
  ],
  appearances: characters,
  bonds,
};
