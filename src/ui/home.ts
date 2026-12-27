import type { Saga } from '../atlas/types';
import { button, byId, el } from './dom';

const host = byId('home');
let leaving = 0;

/** The first page: what this is, and how far the reader is. No name is shown before the answer. */
export function showHome(
  sagas: Saga[],
  saga: Saga,
  current: number,
  firstVisit: boolean,
  onChoose: (book: number) => void,
  onSaga: (id: string) => void,
  onExplore: () => void,
) {
  // The page can be asked for again while it is still fading out.
  clearTimeout(leaving);
  host.classList.remove('leaving');
  const intro = 'Every character is a star, and every bond is a line between them.';
  const rule = 'The sky only shows what you have already read.';
  const question = current ? 'You have finished' : 'Which books have you finished?';
  const last = saga.books.length;
  host.replaceChildren(
    el('h1', '', 'Constellore'),
    el('p', 'lead', firstVisit || current ? `${intro} ${rule}` : rule),
    el(
      'div',
      'sagas',
      ...sagas.map(({ id, title }) => {
        const tab = button('saga', () => id !== saga.id && onSaga(id), title);
        tab.setAttribute('aria-pressed', String(id === saga.id));
        return tab;
      }),
    ),
    el('h2', '', question),
    el(
      'div',
      'choices',
      ...saga.books.map(({ number, title }) => {
        const label = number === 1 ? title : number === last ? 'All of them' : `Up to ${title}`;
        const choice = button('choice', () => onChoose(number), label);
        if (current) choice.setAttribute('aria-pressed', String(number === current));
        return choice;
      }),
    ),
    current
      ? button('enter', () => onChoose(current), 'Back to the sky')
      : el(
          'p',
          'note',
          `Not started yet? Come back after ${saga.books[0]!.title}: even the first sky gives its ending away.`,
        ),
    button('enter', onExplore, 'See all the worlds'),
  );
  host.hidden = false;
  document.body.classList.add('at-home');
}

export function hideHome() {
  if (host.hidden || host.classList.contains('leaving')) return;
  host.classList.add('leaving');
  document.body.classList.remove('at-home');
  leaving = window.setTimeout(() => {
    host.hidden = true;
    host.classList.remove('leaving');
    host.replaceChildren();
  }, 400);
}

export const isHome = () => document.body.classList.contains('at-home');
