import type { Atlas, Bond, Entry, Group, Reading, Saga } from './types';

export interface Star {
  /** `saga-id/character-id`: one star for each saga a character appears in. */
  key: string;
  character: string;
  saga: Saga;
  group: Group;
  name: string;
  intro: string;
  late: boolean;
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
  start: Bond['start'];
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
        intro: a.intro,
        late: a.late ?? false,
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
    saga.bonds.map(({ between: [a, b], start, stages }): Link => {
      const [from, to] = [star(`${saga.id}/${a}`), star(`${saga.id}/${b}`)];
      return { id: `${from.key}~${to.key}`, from, to, start, stages };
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

export const booksFinished = (reading: Reading, sagaId: string) => Math.floor(bookRead(reading, sagaId));

/** The book the reader is in the middle of, if there is one. */
export const openBook = (reading: Reading, sagaId: string) => {
  const read = bookRead(reading, sagaId);
  return Number.isInteger(read) ? undefined : Math.ceil(read);
};

/** Entries the reader can see, oldest first. */
export const knownEntries = (star: Star, reading: Reading) =>
  star.entries.filter((e) => e.book <= bookRead(reading, star.saga.id));

/** Met in the book that is still open: only who they are at the start can be told. */
export const isNew = (star: Star, reading: Reading) =>
  !star.late && star.entries[0]!.book === openBook(reading, star.saga.id);

export const isKnown = (star: Star, reading: Reading) =>
  knownEntries(star, reading).length > 0 || isNew(star, reading);

export const nameOf = (star: Star, reading: Reading) =>
  (knownEntries(star, reading).at(-1) ?? star.entries[0]!).alias ?? star.name;

/** The last thing the reader learned about what somebody can do. */
export const powersOf = (star: Star, reading: Reading) =>
  knownEntries(star, reading).findLast((e) => e.powers)?.powers;

/** Every other name the reader has heard for somebody. */
export const alsoOf = (star: Star, reading: Reading) =>
  knownEntries(star, reading).flatMap((e) => e.also ?? []);

export const isDead = (star: Star, reading: Reading) =>
  star.diesIn !== undefined && star.diesIn <= bookRead(reading, star.saga.id);

/** The stages the reader has reached, oldest first. None if the bond is still a secret. */
export function stagesOf({ from, to, start, stages }: Link, reading: Reading): Stage[] {
  if (!isKnown(from, reading) || !isKnown(to, reading)) return [];
  const known = stages.filter((s) => s.book <= bookRead(reading, from.saga.id));
  if (known.length || !start || stages[0]!.book !== openBook(reading, from.saga.id)) return known;
  return [{ book: stages[0]!.book, ...start }];
}

/** The latest stage the reader has reached. */
export const stageOf = (link: Link, reading: Reading) => stagesOf(link, reading).at(-1);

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
