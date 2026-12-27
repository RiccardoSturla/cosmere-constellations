import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const mistbornEra2: Saga = {
  id: 'mistborn-era-2',
  title: 'Mistborn: Wax and Wayne',
  world: 'scadrial',
  author: 'Brandon Sanderson',
  scenery: 'elendel',
  notice:
    'Set three centuries after The Original Trilogy: even this first sky gives the end of that one away.',
  books: [
    {
      number: 1,
      title: 'The Alloy of Law',
      mood: {
        zenith: '#071318',
        haze: '#12343a',
        horizon: '#4f6a55',
        mist: '#7f9a8c',
        sun: '#f2b45c',
        mistAmount: 0.8,
        ash: 0,
      },
    },
    {
      number: 2,
      title: 'Shadows of Self',
      mood: {
        zenith: '#0c0b1a',
        haze: '#2a1f42',
        horizon: '#6a3a4e',
        mist: '#7a6590',
        sun: '#f08a5a',
        mistAmount: 1,
        ash: 0,
      },
    },
    {
      number: 3,
      title: 'The Bands of Mourning',
      mood: {
        zenith: '#06121f',
        haze: '#16395a',
        horizon: '#5f8fae',
        mist: '#a9cfe2',
        sun: '#ffe2a6',
        mistAmount: 0.7,
        ash: 0.12,
      },
    },
    {
      number: 4,
      title: 'The Lost Metal',
      mood: {
        zenith: '#10070d',
        haze: '#3b1420',
        horizon: '#94402a',
        mist: '#9a5a4a',
        sun: '#ff9b4a',
        mistAmount: 0.9,
        ash: 0.2,
      },
    },
  ],
  groups: [
    { id: 'circle', name: 'Wax and his circle', color: '#a9ccf2', center: [-4, 2, 8] },
    { id: 'city', name: 'Elendel', color: '#ece0b2', center: [26, 30, -6] },
    { id: 'roughs', name: 'The Roughs', color: '#f0b98a', center: [-30, -24, 4] },
    { id: 'set', name: 'The Set', color: '#ff9a78', center: [24, -34, -8] },
    { id: 'kandra', name: 'Servants of Harmony', color: '#ecbd92', center: [-30, 38, -4] },
    { id: 'south', name: 'The southerners', color: '#86dccb', center: [-26, -52, -2] },
    { id: 'ghosts', name: 'The Ghostbloods', color: '#cfb0f5', center: [26, -68, -6] },
    { id: 'gods', name: 'Gods', color: '#f6f3ff', center: [0, 66, -22] },
  ],
  appearances: characters,
  bonds,
};
