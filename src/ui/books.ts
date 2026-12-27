import type { Saga } from '../atlas/types';
import { button, byId, el, svg } from './dom';

const host = byId('books');
const SPARK = 'M12 1c1 7.5 3.5 10 11 11-7.5 1-10 3.5-11 11-1-7.5-3.5-10-11-11 7.5-1 10-3.5 11-11z';

export function drawBooks(saga: Saga, current: number, onPick: (book: number) => void) {
  // With one book there is nothing to go back to.
  host.hidden = saga.books.length < 2;
  host.dataset.current = saga.books[current - 1]?.title ?? '';
  host.replaceChildren(
    ...saga.books.map(({ number, title }) => {
      const item = button(
        number <= current ? 'book done' : 'book',
        () => onPick(number),
        svg('0 0 24 24', ['path', { d: SPARK }]),
        el('span', '', title),
      );
      item.setAttribute('aria-pressed', String(number === current));
      return item;
    }),
  );
}
