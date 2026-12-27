import { describe, expect, it } from 'vitest';
import { atlas } from './atlas';
import { buildGraph, findPath, isDead, knownEntries, linksOf, nameOf, sagaGraph, stageOf } from './graph';
import { layout } from './layout';
import { roams, routes, trail, travellerAt, worldsOf } from './travellers';
import { twoSagas } from './two-sagas.fixture';
import type { Reading } from './types';
import { validate } from './validate';

const graph = buildGraph(atlas);
const era1 = sagaGraph(graph, 'mistborn-era-1');
const skies = atlas.sagas.map((saga) => ({
  saga,
  sky: sagaGraph(graph, saga.id),
  last: { [saga.id]: saga.books.length },
}));
const star = (id: string) => era1.byKey.get(`mistborn-era-1/${id}`)!;
const finished = (book: number) => ({ 'mistborn-era-1': book });

describe('the published atlas', () => {
  it('has no mistakes in its data', () => expect(validate(atlas)).toEqual([]));

  it('gives every character at least one bond', () => {
    const alone = skies.flatMap(({ sky, last }) =>
      sky.stars.filter((s) => !linksOf(sky, s, last).length).map((s) => s.key),
    );
    expect(alone).toEqual([]);
  });

  it('never names a hidden character in the texts of an earlier book', () => {
    const leaks: string[] = [];
    for (const { sky, saga } of skies) {
      for (const { number } of saga.books.slice(0, -1)) {
        const reading = { [saga.id]: number };
        const secret = sky.stars.flatMap((s) => {
          const known = knownEntries(s, reading);
          return known.length && !known.at(-1)!.alias ? [] : [s.name.replace(/^The /, '').split(' ')[0]!];
        });
        const texts = [
          ...sky.stars.flatMap((s) => knownEntries(s, reading).flatMap((e) => [e.role, e.text])),
          ...sky.links.flatMap((l) => stageOf(l, reading)?.text ?? []),
        ];
        for (const name of secret) {
          if (name === 'Human') continue;
          leaks.push(...texts.filter((t) => new RegExp(`\\b${name}\\b`).test(t)).map((t) => `${name}: ${t}`));
        }
      }
    }
    expect(leaks).toEqual([]);
  });
});

describe('reading progress', () => {
  it('hides characters and bonds of later books', () => {
    expect(knownEntries(star('tensoon'), finished(1))).toEqual([]);
    expect(knownEntries(star('vin'), finished(2))).toHaveLength(2);
    expect(linksOf(era1, star('vin'), finished(1)).some((l) => l.to === star('zane'))).toBe(false);
  });

  it('keeps a spoiler name covered until its book', () => {
    expect(nameOf(star('ruin'), finished(2))).toBe('The thing in the Well');
    expect(nameOf(star('ruin'), finished(3))).toBe('Ruin');
  });

  it('changes the kind of a bond as the story moves on', () => {
    const link = era1.links.find((l) => l.from === star('vin') && l.to === star('marsh'))!;
    expect(stageOf(link, finished(1))?.kind).toBe('mentor');
    expect(stageOf(link, finished(3))?.kind).toBe('conflict');
  });

  it('marks the dead only from the book in which they die', () => {
    expect(isDead(star('elend'), finished(2))).toBe(false);
    expect(isDead(star('elend'), finished(3))).toBe(true);
  });
});

describe('paths', () => {
  it('finds the shortest chain, in order', () => {
    const path = findPath(era1, star('mare'), star('shan'), finished(1))!;
    expect(path[0]!.from).toBe(star('mare'));
    expect(path.at(-1)!.to).toBe(star('shan'));
    expect(path).toHaveLength(3);
    path.slice(1).forEach((step, i) => {
      expect(step.from).toBe(path[i]!.to);
    });
  });

  it('does not walk through bonds the reader has not reached', () => {
    expect(findPath(era1, star('vin'), star('beldre'), finished(1))).toBeUndefined();
    expect(findPath(era1, star('vin'), star('beldre'), finished(3))).toHaveLength(2);
  });
});

describe('layout', () => {
  const cases = skies.flatMap(({ saga, sky }) =>
    [true, false].map((wide) => [saga.title, wide, sky] as const),
  );
  it.each(cases)('is repeatable and keeps stars apart (%s, landscape: %s)', (_, landscape, sky) => {
    const points = layout(sky, landscape);
    expect(points).toEqual(layout(sky, landscape));
    const all = [...points.values()];
    let nearest = Number.POSITIVE_INFINITY;
    all.forEach((p, i) => {
      for (const q of all.slice(i + 1))
        nearest = Math.min(nearest, Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]));
    });
    expect(nearest).toBeGreaterThan(3);
  });
});

describe('several sagas', () => {
  const both = buildGraph(twoSagas);
  const [here, there] = ['first/wanderer', 'second/wanderer'].map((k) => both.byKey.get(k)!) as [
    (typeof both.stars)[number],
    (typeof both.stars)[number],
  ];

  it('accepts a character who appears in two sagas', () => {
    expect(validate(twoSagas)).toEqual([]);
    expect(here.character).toBe(there.character);
    expect(here).not.toBe(there);
  });

  it('keeps every sky to its own saga', () => {
    expect(sagaGraph(both, 'first').links).toHaveLength(1);
    expect(sagaGraph(both, 'first').stars).toHaveLength(2);
  });

  it('reports somebody who appears twice without being a traveller', () => {
    expect(validate({ ...twoSagas, travellers: [] })).toEqual([expect.stringContaining('wanderer')]);
  });

  it('reports a traveller seen where there is no star, or too early', () => {
    const [wanderer] = twoSagas.travellers;
    const lost = { ...wanderer!, character: 'ghost' };
    expect(validate({ ...twoSagas, travellers: [wanderer!, lost] })).toHaveLength(2);
    const early = { ...wanderer!, sightings: wanderer!.sightings.map((s) => ({ ...s, book: 0 })) };
    expect(validate({ ...twoSagas, travellers: [early] })).not.toEqual([]);
  });
});

describe('travellers', () => {
  const find = (id: string) => atlas.travellers.find((t) => t.character === id)!;
  const names = (id: string, reading: Reading) => trail(find(id), reading).map((s) => s.as);

  it('are nobody special until they are met in two sagas', () => {
    expect(names('hoid', { 'mistborn-era-1': 3 })).toEqual([]);
    expect(names('hoid', { 'mistborn-era-1': 1, 'stormlight-archive': 1 })).toEqual(['An informant', 'Wit']);
  });

  it('keep their name when their story goes on', () => {
    expect(names('dusk', { 'sixth-of-the-dusk': 1, emberdark: 1 })).toEqual(['Sixth of the Dusk', 'Dusk']);
  });

  it('are followed through sagas that have no sky yet', () => {
    const [first, second] = atlas.sagas;
    const sparse = { ...atlas, sagas: [first!], planned: [{ ...second!, books: ['Secret History'] }] };
    const reading = { 'mistborn-era-1': 1, 'secret-history': 1 };
    expect(travellerAt(sparse, 'secret-history', 'vin', reading)?.name).toBe('Vin');
  });

  it('roam only when they leave their world', () => {
    const scadrial = { 'mistborn-era-1': 3, 'mistborn-era-2': 4 };
    expect(names('marsh', scadrial)).toEqual(['Marsh', 'Ironeyes']);
    expect(roams(atlas, find('marsh'), scadrial)).toBe(false);
    expect(roams(atlas, find('hoid'), { elantris: 1, warbreaker: 1 })).toBe(true);
  });

  it('never tell that Kelsier is on Roshar before the book that says so', () => {
    const both = { 'mistborn-era-1': 3, 'stormlight-archive': 5 };
    expect(names('kelsier', both)).toEqual([]);
    expect(names('kelsier', { ...both, 'mistborn-era-2': 3 })).toEqual(['Kelsier', 'The Survivor']);
    expect(names('kelsier', { ...both, 'mistborn-era-2': 4 })).toContain('Thaidakar');
  });

  it('are found from their star in each sky', () => {
    const reading = { 'mistborn-era-1': 1, 'stormlight-archive': 1 };
    expect(travellerAt(atlas, 'stormlight-archive', 'hoid', reading)?.name).toBe('Hoid');
    expect(travellerAt(atlas, 'stormlight-archive', 'kaladin', reading)).toBeUndefined();
  });

  it('do not stand still in the list of their worlds', () => {
    const sightings = trail(find('hoid'), { 'mistborn-era-1': 3, 'stormlight-archive': 1 });
    expect(worldsOf(atlas, sightings)).toEqual(['scadrial', 'roshar']);
  });
});

describe('the worlds', () => {
  it('reports a saga on a world that does not exist', () => {
    const broken = { ...twoSagas, worlds: twoSagas.worlds.slice(1) };
    expect(validate(broken)).toEqual(['first: unknown world "first-world"']);
  });

  it('gives every world at least one saga, charted or planned', () => {
    const used = new Set([...atlas.sagas, ...atlas.planned].map((s) => s.world));
    expect(atlas.worlds.filter((w) => !used.has(w.id))).toEqual([]);
  });

  it('joins two worlds only when the reader knows who travelled', () => {
    expect(routes(twoSagas, { first: 1, second: 1 })).toEqual([]);
    expect(routes(twoSagas, { first: 1, second: 2 })).toEqual([['first-world', 'second-world']]);
  });

  it('never joins a world to itself', () => {
    const shared = { ...twoSagas, sagas: twoSagas.sagas.map((s) => ({ ...s, world: 'first-world' })) };
    expect(routes(shared, { first: 1, second: 2 })).toEqual([]);
  });
});
