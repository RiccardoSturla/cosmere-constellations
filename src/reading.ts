import type { Atlas, Reading } from './atlas/types';

const KEY = 'constellore-reading';

/** What the reader has finished, kept in this browser only. Nothing means a first visit. */
export function loadReading(atlas: Atlas): Reading | undefined {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (!saved || typeof saved !== 'object') return undefined;
    const reading: Reading = {};
    for (const { id, books } of atlas.sagas) {
      const book = Number((saved as Record<string, unknown>)[id]);
      if (Number.isInteger(book) && book > 0) reading[id] = Math.min(book, books.length);
    }
    return Object.keys(reading).length ? reading : undefined;
  } catch {
    return undefined;
  }
}

export function saveReading(reading: Reading) {
  try {
    localStorage.setItem(KEY, JSON.stringify(reading));
  } catch {
    // Private windows may refuse storage: the site still works, it just forgets.
  }
}
