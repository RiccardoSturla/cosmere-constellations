import type { Atlas, Reading } from './atlas/types';

const KEY = 'cosmere-constellations-reading';
const LAST = 'cosmere-constellations-saga';

/** What the reader has finished, kept in this browser only. Nothing means a first visit. */
export function loadReading(atlas: Atlas): Reading | undefined {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (!saved || typeof saved !== 'object') return undefined;
    const reading: Reading = {};
    for (const { id, books } of [...atlas.sagas, ...atlas.planned]) {
      const book = Number((saved as Record<string, unknown>)[id]);
      // Halves are books still open.
      if (Number.isInteger(book * 2) && book > 0) reading[id] = Math.min(book, books.length);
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

/** The sky that was open last time. */
export function lastSaga(): string | null {
  try {
    return localStorage.getItem(LAST);
  } catch {
    return null;
  }
}

export function rememberSaga(id: string) {
  try {
    localStorage.setItem(LAST, id);
  } catch {
    // As above.
  }
}

/** True only once in this browser: the first sky explains how to move. */
export function firstSky(): boolean {
  try {
    if (localStorage.getItem('cosmere-constellations-greeted')) return false;
    localStorage.setItem('cosmere-constellations-greeted', 'yes');
    return true;
  } catch {
    return false;
  }
}
