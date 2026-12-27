import type { Atlas, Bond, Entry, Group, Reading, Saga } from './types';

export interface Star {
  /** `saga-id/character-id`: one star for each saga a character appears in. */
  key: string;
  character: string;
  saga: Saga;
  group: Group;
  name: string;
  wiki: string | undefined;
  weight: number;
  diesIn: number | undefined;
  entries: Entry[];
}

export type Stage = Bond['stages'][number];

export interface Link {
  id: string;
  from: Star;
  to: Star;
  stages: Stage[];
}

export interface Graph {
  stars: Star[];
  links: Link[];
  byKey: Map<string, Star>;
}

export interface Step {
  from: Star;
  to: Star;
  link: Link;
}

export function buildGraph(atlas: Atlas): Graph {
  const stars = atlas.sagas.flatMap((saga) =>
    saga.appearances.map((a): Star => {
      const group = saga.groups.find((g) => g.id === a.group);
      if (!group) throw new Error(`${saga.id}/${a.character}: unknown group "${a.group}"`);
      return {
        key: `${saga.id}/${a.character}`,
        character: a.character,
        saga,
        group,
        name: a.name,
        wiki: a.wiki,
        weight: a.weight,
        diesIn: a.diesIn,
        entries: a.entries,
      };
    }),
  );
  const byKey = new Map(stars.map((s) => [s.key, s]));
  const star = (key: string) => {
    const found = byKey.get(key);
    if (!found) throw new Error(`Bond with an unknown character: ${key}`);
    return found;
  };
  const links = atlas.sagas.flatMap((saga) =>
    saga.bonds.map(({ between: [a, b], stages }): Link => {
      const [from, to] = [star(`${saga.id}/${a}`), star(`${saga.id}/${b}`)];
      return { id: `${from.key}~${to.key}`, from, to, stages };
    }),
  );
  return { stars, links, byKey };
}

/** The part of the graph drawn when one saga is open. */
export function sagaGraph(graph: Graph, sagaId: string): Graph {
  const stars = graph.stars.filter((s) => s.saga.id === sagaId);
  const links = graph.links.filter((l) => l.from.saga.id === sagaId);
  return { stars, links, byKey: new Map(stars.map((s) => [s.key, s])) };
}

export const bookRead = (reading: Reading, sagaId: string) => reading[sagaId] ?? 0;

/** Entries the reader can see, oldest first. */
export const knownEntries = (star: Star, reading: Reading) =>
  star.entries.filter((e) => e.book <= bookRead(reading, star.saga.id));

export const isKnown = (star: Star, reading: Reading) => knownEntries(star, reading).length > 0;

export const nameOf = (star: Star, reading: Reading) =>
  knownEntries(star, reading).at(-1)?.alias ?? star.name;

export const isDead = (star: Star, reading: Reading) =>
  star.diesIn !== undefined && star.diesIn <= bookRead(reading, star.saga.id);

/** The latest stage the reader has reached, or nothing if the bond is still a secret. */
export const stageOf = (link: Link, reading: Reading): Stage | undefined =>
  isKnown(link.from, reading) && isKnown(link.to, reading)
    ? link.stages.filter((s) => s.book <= bookRead(reading, link.from.saga.id)).at(-1)
    : undefined;

export const otherEnd = (link: Link, star: Star) => (link.from === star ? link.to : link.from);

/** Known bonds of a star, the most important characters first. */
export const linksOf = (graph: Graph, star: Star, reading: Reading) =>
  graph.links
    .filter((l) => (l.from === star || l.to === star) && stageOf(l, reading))
    .sort((a, b) => otherEnd(b, star).weight - otherEnd(a, star).weight);

/** Shortest chain of known bonds between two characters. */
export function findPath(graph: Graph, from: Star, to: Star, reading: Reading): Step[] | undefined {
  const cameBy = new Map<Star, Step | undefined>([[from, undefined]]);
  const queue = [from];
  for (const star of queue) {
    if (star === to) break;
    for (const link of linksOf(graph, star, reading)) {
      const next = otherEnd(link, star);
      if (cameBy.has(next)) continue;
      cameBy.set(next, { from: star, to: next, link });
      queue.push(next);
    }
  }
  if (from === to || !cameBy.has(to)) return undefined;
  const steps: Step[] = [];
  for (let step = cameBy.get(to); step; step = cameBy.get(step.from)) steps.unshift(step);
  return steps;
}
