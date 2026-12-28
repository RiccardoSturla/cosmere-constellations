import type { Saga } from '../atlas/types';
import { button, byId, el, svg } from './dom';

const host = byId('books');
const SPARK = 'M12 1c1 7.5 3.5 10 11 11-7.5 1-10 3.5-11 11-1-7.5-3.5-10-11-11 7.5-1 10-3.5 11-11z';
const HALF = 'M12 1v22c-1-7.5-3.5-10-11-11 7.5-1 10-3.5 11-11z';

/** The books of the saga in order. `current` is a half when the next book is still open. */
export function drawBooks(saga: Saga, current: number, onPick: (book: number) => void) {
  const open = Number.isInteger(current) ? 0 : Math.ceil(current);
  // With one book, finished, there is nothing to go back to.
  host.hidden = saga.books.length < 2 && !open;
  host.dataset.current = open
    ? `Reading ${saga.books[open - 1]!.title}`
    : (saga.books[current - 1]?.title ?? '');
  host.replaceChildren(
    ...saga.books.map(({ number, title }) => {
      const item = button(
        number <= current ? 'book done' : number === open ? 'book open' : 'book',
        () => onPick(number),
        svg('0 0 24 24', ['path', { d: SPARK }], ['path', { d: HALF, class: 'half' }]),
        el('span', '', title, number === open && el('small', '', 'reading')),
      );
      item.setAttribute('aria-pressed', String(number === (open || current)));
      return item;
    }),
  );
}
