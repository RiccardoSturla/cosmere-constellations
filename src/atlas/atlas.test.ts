import { describe, expect, it } from 'vitest';
import { atlas } from './atlas';
import { buildGraph, findPath, isDead, knownEntries, linksOf, nameOf, sagaGraph, stageOf } from './graph';
import { layout } from './layout';
import { routes } from './routes';
import { twoSagas } from './two-sagas.fixture';
import { validate } from './validate';

const graph = buildGraph(atlas);
const era1 = sagaGraph(graph, 'mistborn-era-1');
const star = (id: string) => era1.byKey.get(`mistborn-era-1/${id}`)!;
const finished = (book: number) => ({ 'mistborn-era-1': book });

describe('the published atlas', () => {
  it('has no mistakes in its data', () => expect(validate(atlas)).toEqual([]));

  it('gives every character at least one bond', () => {
    const last = { 'mistborn-era-1': 3 };
    expect(era1.stars.filter((s) => !linksOf(era1, s, last).length).map((s) => s.key)).toEqual([]);
  });

  it('never names a hidden character in the texts of an earlier book', () => {
    const leaks: string[] = [];
    for (const book of [1, 2]) {
      const secret = era1.stars.flatMap((s) => {
        const known = knownEntries(s, finished(book));
        return known.length && !known.at(-1)!.alias ? [] : [s.name.split(' ')[0]!];
      });
      const texts = [
        ...era1.stars.flatMap((s) => knownEntries(s, finished(book)).flatMap((e) => [e.role, e.text])),
        ...era1.links.flatMap((l) => stageOf(l, finished(book))?.text ?? []),
      ];
      for (const name of secret) {
        if (name === 'Human' || name === 'The') continue;
        leaks.push(...texts.filter((t) => new RegExp(`\\b${name}\\b`).test(t)).map((t) => `${name}: ${t}`));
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
  it.each([true, false])('is repeatable and keeps stars apart (landscape: %s)', (landscape) => {
    const points = layout(era1, landscape);
    expect(points).toEqual(layout(era1, landscape));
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

  it('reveals a crossing only when both sagas have been read far enough', () => {
    const crossing = both.links.find((l) => l.from === here && l.to === there)!;
    expect(stageOf(crossing, { first: 1 })).toBeUndefined();
    expect(stageOf(crossing, { first: 1, second: 1 })).toBeUndefined();
    expect(stageOf(crossing, { first: 1, second: 2 })?.kind).toBe('self');
  });

  it('finds paths from one saga to another', () => {
    const path = findPath(both, both.byKey.get('first/friend')!, both.byKey.get('second/rival')!, {
      first: 1,
      second: 2,
    });
    expect(path?.map((s) => s.to.key)).toEqual(['first/wanderer', 'second/wanderer', 'second/rival']);
  });

  it('keeps crossings out of the sky of a single saga', () => {
    expect(sagaGraph(both, 'first').links).toHaveLength(1);
  });

  it('reports a wanderer whose identity is never explained', () => {
    expect(validate({ ...twoSagas, crossings: [] })).toEqual([expect.stringContaining('wanderer')]);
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
