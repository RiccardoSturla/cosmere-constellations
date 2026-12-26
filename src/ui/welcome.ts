import type { Saga } from '../atlas/types';
import { button, byId, el } from './dom';

const host = byId('welcome');
let leaving = 0;

/** Asks how far the reader is before showing any name. */
export function askReading(saga: Saga, firstVisit: boolean): Promise<number> {
  // Another saga can be opened while the last question is still fading out.
  clearTimeout(leaving);
  host.classList.remove('leaving');
  return new Promise((resolve) => {
    const choose = (book: number) => {
      host.classList.add('leaving');
      document.body.classList.remove('waiting');
      leaving = window.setTimeout(() => {
        host.hidden = true;
        host.classList.remove('leaving');
        host.replaceChildren();
      }, 400);
      resolve(book);
    };
    const title = el('h1', '', firstVisit ? 'Constellore' : saga.title);
    host.replaceChildren(
      title,
      el(
        'p',
        'lead',
        firstVisit
          ? 'Every character is a star, and every bond is a line between them. The sky only shows what you have already read.'
          : 'The sky only shows what you have already read.',
      ),
      el(
        'h2',
        '',
        firstVisit ? `Which books of ${saga.title} have you finished?` : 'Which books have you finished?',
      ),
      el(
        'div',
        'choices',
        ...saga.books.map(({ number, title: name }) => {
          const upTo = number === 1 ? name : `Up to ${name}`;
          return button(
            'choice',
            () => choose(number),
            number === saga.books.length && number > 1 ? 'All of them' : upTo,
          );
        }),
      ),
      el(
        'p',
        'note',
        `Not started yet? Come back after ${saga.books[0]!.title}: even the first sky gives its ending away.`,
      ),
    );
    host.hidden = false;
    document.body.classList.add('waiting');
  });
}
