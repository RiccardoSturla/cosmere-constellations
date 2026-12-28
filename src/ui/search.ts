import { alsoOf, isKnown, isNew, knownEntries, nameOf, powersOf, type Star } from '../atlas/graph';
import type { Reading, Saga } from '../atlas/types';
import { plain, slip } from '../spelling';
import { button, byId, el, lightDismiss } from './dom';

const dialog = byId<HTMLDialogElement>('search');
const query = byId<HTMLInputElement>('query');
const results = byId('results');
let refresh = () => {};

/** What is said about somebody in one line, and every word that finds them. */
function describe(star: Star, reading: Reading) {
  const latest = knownEntries(star, reading).at(-1);
  // A group can be a surprise, so it waits for the end of the book.
  const group = latest ? star.group.name : undefined;
  return {
    star,
    name: nameOf(star, reading),
    also: alsoOf(star, reading),
    group,
    what: isNew(star, reading) ? star.intro : `${latest?.role} · ${group}`,
    rest: plain([latest?.role, powersOf(star, reading), group].join(' ')),
  };
}

/**
 * Lists every known character: those of the saga in front come first.
 * It is also the way in for people who do not use the canvas.
 */
export function openSearch(
  title: string,
  stars: Star[],
  reading: Reading,
  front: Saga,
  onPick: (star: Star) => void,
) {
  byId('search-title').textContent = title;
  query.value = '';
  const known = stars
    .filter((star) => isKnown(star, reading))
    .map((star) => describe(star, reading))
    .sort(
      (a, b) =>
        Number(b.star.saga === front) - Number(a.star.saga === front) || a.name.localeCompare(b.name, 'en'),
    );
  refresh = () => {
    const wanted = plain(query.value.trim());
    const byName = known.filter((c) => plain(c.name).includes(wanted));
    const byOther = known.filter((c) => !byName.includes(c) && c.also.some((n) => plain(n).includes(wanted)));
    const byRest = known.filter(
      (c) => !byName.includes(c) && !byOther.includes(c) && c.rest.includes(wanted),
    );
    let found = [...byName, ...byOther, ...byRest];
    const guessed = !found.length;
    if (guessed) {
      found = known
        .map((c) => ({ c, gap: Math.min(...[c.name, ...c.also].map((n) => slip(wanted, n) ?? 9)) }))
        .filter(({ gap }) => gap < 9)
        .sort((a, b) => a.gap - b.gap)
        .slice(0, 6)
        .map(({ c }) => c);
    }
    results.replaceChildren(
      ...found.map(({ star, name, also, what }) => {
        const mark = el('span', 'mark');
        mark.style.background = star.group.color;
        return button(
          'result',
          () => {
            dialog.close();
            onPick(star);
          },
          mark,
          el('span', 'who', name, byOther.some((c) => c.star === star) && el('small', '', also.join(', '))),
          el('span', 'what', star.saga === front ? what : `${what} · ${star.saga.title}`),
        );
      }),
    );
    if (guessed && found.length) results.prepend(el('p', 'empty', 'Nobody by that name. Did you mean:'));
    if (!found.length) {
      const why = known.length
        ? 'Nobody by that name in the books you have finished.'
        : 'Say how far you have read first: then everybody you know is here.';
      results.append(el('p', 'empty', why));
    }
  };
  refresh();
  dialog.showModal();
  results.scrollTop = 0;
  // On a phone the keyboard would cover the list.
  if (matchMedia('(pointer: coarse)').matches) query.blur();
  else query.focus();
}

query.addEventListener('input', () => refresh());
query.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  results.querySelector('button')?.click();
});
lightDismiss(dialog);
