import type { Atlas } from './types';

/** A bond is read on the page of both people, so who does what has to be said by name. */
const UNCLEAR = /^(He|She|His|Her|Him|It|Its) /;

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
      if (!a.intro.trim()) say(a.character, 'has no intro');
      if (a.weight < 1 || a.weight > 10) say(a.character, 'weight must be from 1 to 10');
      if (a.diesIn !== undefined && (a.diesIn < 1 || a.diesIn > last)) say(a.character, 'wrong diesIn');
      rising(
        a.character,
        a.entries.map((e) => e.book),
      );
    }
    const pairs = new Set<string>();
    for (const { between, start, stages } of saga.bonds) {
      const where = between.join('~');
      const pair = [...between].sort().join('~');
      if (between[0] === between[1]) say(where, 'joins a character to itself');
      if (pairs.has(pair)) say(where, 'is written twice');
      pairs.add(pair);
      rising(
        where,
        stages.map((s) => s.book),
      );
      for (const { text } of start ? [start, ...stages] : stages) {
        if (UNCLEAR.test(text)) say(where, `does not say who: "${text}"`);
      }
      for (const id of between) {
        const from = first.get(`${saga.id}/${id}`);
        if (from === undefined) say(where, `unknown character "${id}"`);
        else if (stages[0] && stages[0].book < from) say(where, `starts before "${id}" is introduced`);
      }
    }
  }

  const length = new Map([...atlas.sagas, ...atlas.planned].map((s) => [s.id, s.books.length]));
  if (length.size < atlas.sagas.length + atlas.planned.length) problems.push('two sagas share an id');
  const told = new Set<string>();
  for (const { character, sightings } of atlas.travellers) {
    for (const { saga, book, after = {} } of sightings) {
      const key = `${saga}/${character}`;
      const say = (what: string) => problems.push(`${character}, seen in ${saga}: ${what}`);
      for (const [id, b] of [[saga, book] as const, ...Object.entries(after)]) {
        if (b < 1 || b > (length.get(id) ?? 0)) say(`"${id}" has no book ${b}`);
      }
      if (!atlas.sagas.some((s) => s.id === saga)) continue;
      const from = first.get(key);
      if (from === undefined) say('has no star there');
      else if (book < from) say('comes before the star is introduced');
      told.add(key);
    }
  }
  for (const [character, keys] of homes) {
    if (keys.length > 1 && !keys.every((k) => told.has(k))) {
      problems.push(`${character}: appears in several sagas but is not a traveller`);
    }
  }
  return problems;
}
