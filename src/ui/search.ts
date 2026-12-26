import { knownEntries, nameOf, type Star } from '../atlas/graph';
import type { Reading } from '../atlas/types';
import { button, byId, el, lightDismiss } from './dom';

const dialog = byId<HTMLDialogElement>('search');
const query = byId<HTMLInputElement>('query');
const results = byId('results');
let refresh = () => {};

const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Lists every known character. It is also the way in for people who do not use the canvas. */
export function openSearch(title: string, stars: Star[], reading: Reading, onPick: (star: Star) => void) {
  byId('search-title').textContent = title;
  query.value = '';
  const known = stars
    .map((star) => ({ star, name: nameOf(star, reading), role: knownEntries(star, reading).at(-1)?.role }))
    .filter((c): c is typeof c & { role: string } => c.role !== undefined)
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
  refresh = () => {
    const wanted = plain(query.value.trim());
    const byName = known.filter((c) => plain(c.name).includes(wanted));
    const byRole = known.filter((c) => !byName.includes(c) && plain(c.role).includes(wanted));
    const found = [...byName, ...byRole];
    results.replaceChildren(
      ...found.map(({ star, name, role }) => {
        const mark = el('span', 'mark');
        mark.style.background = star.group.color;
        return button(
          'result',
          () => {
            dialog.close();
            onPick(star);
          },
          mark,
          el('span', 'who', name),
          el('span', 'what', role),
        );
      }),
    );
    if (!found.length) {
      results.append(el('p', 'empty', 'Nobody by that name in the books you have finished.'));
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
