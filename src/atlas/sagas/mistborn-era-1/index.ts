import type { Saga } from '../../types';
import { bonds } from './bonds';
import { characters } from './characters';

export const mistbornEra1: Saga = {
  id: 'mistborn-era-1',
  title: 'Mistborn: The Original Trilogy',
  world: 'Scadrial',
  author: 'Brandon Sanderson',
  skyline: 'spires',
  books: [
    {
      number: 1,
      title: 'The Final Empire',
      mood: {
        zenith: '#181130',
        haze: '#47203f',
        horizon: '#8a3a30',
        mist: '#8d6f93',
        sun: '#ff6a35',
        mistAmount: 0.45,
        ash: 0.25,
      },
    },
    {
      number: 2,
      title: 'The Well of Ascension',
      mood: {
        zenith: '#121833',
        haze: '#393860',
        horizon: '#754a52',
        mist: '#a9aeca',
        sun: '#f0764a',
        mistAmount: 0.95,
        ash: 0.4,
      },
    },
    {
      number: 3,
      title: 'The Hero of Ages',
      mood: {
        zenith: '#220a16',
        haze: '#5a171d',
        horizon: '#a03815',
        mist: '#b0574a',
        sun: '#ffb04a',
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
    { id: 'powers', name: 'The powers', color: '#f6f3ff', center: [0, 62, -24] },
  ],
  appearances: characters,
  bonds,
};
