import type { Atlas, Reading } from '../atlas/types';
import { button, byId, el, lightDismiss } from './dom';

const dialog = byId<HTMLDialogElement>('sagas');

export function openSagas(atlas: Atlas, current: string, reading: Reading, onPick: (id: string) => void) {
  const charted = atlas.sagas.map((saga) => {
    const read = reading[saga.id] ?? 0;
    const progress = read ? `${read} of ${saga.books.length} books finished` : 'Not started';
    const item = button(
      'saga',
      () => {
        dialog.close();
        if (saga.id !== current) onPick(saga.id);
      },
      el('span', 'who', saga.title),
      el('span', 'what', `${saga.world}. ${progress}`),
    );
    if (saga.id === current) item.setAttribute('aria-current', 'true');
    return item;
  });
  const planned = atlas.planned.map((saga) =>
    el('li', '', el('span', 'who', saga.title), el('span', 'what', saga.world)),
  );
  byId('saga-list').replaceChildren(
    ...charted,
    ...(planned.length ? [el('h3', '', 'Not charted yet'), el('ul', 'planned', ...planned)] : []),
  );
  dialog.showModal();
}

lightDismiss(dialog);
