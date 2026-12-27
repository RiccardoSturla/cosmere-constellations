import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const mistbornEra1: Saga = {
  id: 'mistborn-era-1',
  title: 'Mistborn: The Original Trilogy',
  world: 'scadrial',
  author: 'Brandon Sanderson',
  scenery: 'spires',
  books: [
    {
      number: 1,
      title: 'The Final Empire',
      mood: {
        zenith: '#13070d',
        haze: '#360e18',
        horizon: '#7a1e1c',
        mist: '#6b3038',
        sun: '#ff4a26',
        mistAmount: 0.5,
        ash: 0.25,
      },
    },
    {
      number: 2,
      title: 'The Well of Ascension',
      mood: {
        zenith: '#120b14',
        haze: '#32202f',
        horizon: '#67393a',
        mist: '#8a6a70',
        sun: '#f2603f',
        mistAmount: 0.95,
        ash: 0.4,
      },
    },
    {
      number: 3,
      title: 'The Hero of Ages',
      mood: {
        zenith: '#1a0507',
        haze: '#560f10',
        horizon: '#a82a10',
        mist: '#8a3020',
        sun: '#ffb45e',
        mistAmount: 0.6,
        ash: 1,
      },
    },
  ],
  groups: [
    { id: 'crew', name: "Kelsier's crew", color: '#a9ccf2', center: [2, 4, 8] },
    { id: 'houses', name: 'The great houses', color: '#cfb0f5', center: [-27, 33, -8] },
    { id: 'ministry', name: 'Throne and Ministry', color: '#ff9a78', center: [25, 37, -12] },
    { id: 'terris', name: 'Terris', color: '#86dccb', center: [30, -12, 0] },
    { id: 'kandra', name: 'The kandra', color: '#ecbd92', center: [23, -45, -8] },
    { id: 'rulers', name: 'Soldiers and rulers', color: '#ece0b2', center: [-12, -50, -4] },
    { id: 'urteau', name: 'Urteau', color: '#f5a8c0', center: [-31, -20, 4] },
    { id: 'strangers', name: 'Passing through', color: '#c8d6a4', center: [-36, 8, 6] },
    { id: 'powers', name: 'The powers', color: '#f6f3ff', center: [0, 62, -24] },
  ],
  appearances: characters,
  bonds,
};
