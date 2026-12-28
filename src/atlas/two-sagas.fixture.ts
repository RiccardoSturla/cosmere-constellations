import type { Atlas, Saga, SkyMood, World } from './types';

const mood: SkyMood = {
  zenith: '#0d2238',
  haze: '#1f5566',
  horizon: '#6fa39a',
  mist: '#a8c9cc',
  sun: '#dff5ff',
  mistAmount: 0.5,
  ash: 0,
};
const saga = (id: string, title: string, books: string[], others: Partial<Saga>): Saga => ({
  id,
  title,
  world: `${id}-world`,
  author: 'Test',
  books: books.map((t, i) => ({ number: i + 1, title: t, mood })),
  groups: [{ id: 'all', name: 'Everyone', color: '#cfe8ff', center: [0, 0, 0] }],
  appearances: [],
  bonds: [],
  ...others,
});
const person = (character: string, name: string, weight: number) => ({
  character,
  name,
  intro: `Test introduction of ${name}.`,
  wiki: name,
  group: 'all',
  weight,
  entries: [{ book: 1, role: 'Test role', text: `Test text about ${name}.` }],
});

const world = (id: string, name: string, place: World['place'], sea: string): World => ({
  id,
  name,
  premise: 'A planet made up for tests.',
  place,
  radius: 9,
  look: {
    sea,
    land: '#7f8f5a',
    high: '#d8cfa4',
    ice: '#ffffff',
    cloud: '#ffffff',
    glow: '#a8dcff',
    water: 0.5,
    clouds: 0.4,
    detail: 2,
  },
});

/** Invented data for tests: one person walks from the first saga into the second. */
export const twoSagas: Atlas = {
  worlds: [
    world('first-world', 'First world', [-30, 6, 0], '#1d4f74'),
    world('second-world', 'Second world', [32, -4, -10], '#5a2f74'),
  ],
  sagas: [
    saga('first', 'First saga', ['Book one'], {
      appearances: [person('wanderer', 'The Wanderer', 9), person('friend', 'The Friend', 5)],
      bonds: [{ between: ['wanderer', 'friend'], stages: [{ book: 1, kind: 'alliance', text: 'Friends.' }] }],
    }),
    saga('second', 'Second saga', ['Book one', 'Book two'], {
      appearances: [person('wanderer', 'A Stranger', 8), person('rival', 'The Rival', 6)],
      bonds: [{ between: ['wanderer', 'rival'], stages: [{ book: 1, kind: 'conflict', text: 'Enemies.' }] }],
    }),
  ],
  planned: [],
  travellers: [
    {
      character: 'wanderer',
      name: 'The Wanderer',
      sightings: [
        { saga: 'first', book: 1, as: 'The Wanderer', text: 'At home.' },
        { saga: 'second', book: 2, as: 'A Stranger', text: 'Far away.' },
      ],
    },
  ],
};
