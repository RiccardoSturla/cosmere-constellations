import type { Atlas } from './types';

/** Finds mistakes in the data. An empty list means the atlas is sound. */
export function validate(atlas: Atlas): string[] {
  const problems: string[] = [];
  const homes = new Map<string, string[]>();
  const first = new Map<string, number>();

  const worlds = new Set(atlas.worlds.map((w) => w.id));
  if (worlds.size < atlas.worlds.length) problems.push('two worlds share an id');
  for (const { id, world } of [...atlas.sagas, ...atlas.planned]) {
    if (!worlds.has(world)) problems.push(`${id}: unknown world "${world}"`);
  }

  for (const saga of atlas.sagas) {
    const say = (where: string, what: string) => problems.push(`${saga.id}/${where}: ${what}`);
    const last = saga.books.length;
    saga.books.forEach((b, i) => {
      if (b.number !== i + 1) say(b.title, `is book ${b.number} but comes in position ${i + 1}`);
    });
    const rising = (where: string, books: number[]) => {
      if (!books.length) say(where, 'has no text');
      books.forEach((b, i) => {
        if (b < 1 || b > last) say(where, `book ${b} does not exist`);
        if (i && b <= books[i - 1]!) say(where, 'books must be in rising order');
      });
    };
    for (const a of saga.appearances) {
      const key = `${saga.id}/${a.character}`;
      if (first.has(key)) say(a.character, 'appears twice');
      first.set(key, a.entries[0]?.book ?? 0);
      homes.set(a.character, [...(homes.get(a.character) ?? []), key]);
      if (!saga.groups.some((g) => g.id === a.group)) say(a.character, `unknown group "${a.group}"`);
      if (a.weight < 1 || a.weight > 10) say(a.character, 'weight must be from 1 to 10');
      if (a.diesIn !== undefined && (a.diesIn < 1 || a.diesIn > last)) say(a.character, 'wrong diesIn');
      rising(
        a.character,
        a.entries.map((e) => e.book),
      );
    }
    const pairs = new Set<string>();
    for (const { between, stages } of saga.bonds) {
      const where = between.join('~');
      const pair = [...between].sort().join('~');
      if (between[0] === between[1]) say(where, 'joins a character to itself');
      if (pairs.has(pair)) say(where, 'is written twice');
      pairs.add(pair);
      rising(
        where,
        stages.map((s) => s.book),
      );
      for (const id of between) {
        const from = first.get(`${saga.id}/${id}`);
        if (from === undefined) say(where, `unknown character "${id}"`);
        else if (stages[0] && stages[0].book < from) say(where, `starts before "${id}" is introduced`);
      }
    }
  }

  const told = new Set<string>();
  for (const { between, stages } of atlas.crossings) {
    const where = between.join(' ~ ');
    const sagas = between.map((key) => key.split('/')[0]!);
    if (sagas[0] === sagas[1]) problems.push(`${where}: a crossing must join two sagas`);
    for (const key of between) if (!first.has(key)) problems.push(`${where}: unknown character "${key}"`);
    for (const { after, kind } of stages) {
      if (!sagas.every((s) => (after[s] ?? 0) > 0)) {
        problems.push(`${where}: "after" must name both sagas, or it spoils one of them`);
      }
      if (kind === 'self') for (const key of between) told.add(key);
    }
  }
  for (const [character, keys] of homes) {
    if (keys.length > 1 && !keys.every((k) => told.has(k))) {
      problems.push(
        `${character}: appears in several sagas, so a "self" crossing must say when readers learn it`,
      );
    }
  }
  return problems;
}
