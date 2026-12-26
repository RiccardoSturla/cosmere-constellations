import type { Atlas, Reading } from './types';

/** Pairs of worlds joined by a character the reader already knows on both. */
export function routes(atlas: Atlas, reading: Reading): [string, string][] {
  const worldOf = new Map(atlas.sagas.map((s) => [s.id, s.world]));
  const found = new Map<string, [string, string]>();
  for (const { between, stages } of atlas.crossings) {
    if (!stages.some((s) => Object.entries(s.after).every(([id, book]) => (reading[id] ?? 0) >= book)))
      continue;
    const [a, b] = between.map((key) => worldOf.get(key.split('/')[0]!)!).sort() as [string, string];
    if (a !== b) found.set(`${a} ${b}`, [a, b]);
  }
  return [...found.values()];
}
