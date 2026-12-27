import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const sixthOfTheDusk: Saga = {
  id: 'sixth-of-the-dusk',
  title: 'Sixth of the Dusk',
  world: 'first-of-the-sun',
  author: 'Brandon Sanderson',
  scenery: 'islands',
  books: [
    {
      number: 1,
      title: 'Sixth of the Dusk',
      mood: {
        zenith: '#05131f',
        haze: '#0f4358',
        horizon: '#3a8780',
        mist: '#74bdb0',
        sun: '#e6b55c',
        mistAmount: 0.45,
        ash: 0.05,
      },
    },
  ],
  groups: [
    { id: 'island', name: 'The island', color: '#b9e58c', center: [-6, 12, 4] },
    { id: 'company', name: 'From the sea', color: '#8fc4ff', center: [8, -16, -4] },
  ],
  appearances: characters,
  bonds,
};
