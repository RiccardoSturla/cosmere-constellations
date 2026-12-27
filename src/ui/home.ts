import type { Atlas, Reading, Saga } from '../atlas/types';
import { button, byId, el, lightDismiss, svg } from './dom';

const host = byId('home');
let leaving = 0;

const picker = byId<HTMLDialogElement>('sagas');
lightDismiss(picker);

/** Lists every saga, with its world and how far the reader is. */
export function pickSaga(atlas: Atlas, saga: Saga, reading: Reading, onPick: (id: string) => void) {
  const worlds = new Map(atlas.worlds.map((w) => [w.id, w]));
  byId('saga-list').replaceChildren(
    ...atlas.sagas.map(({ id, title, world, books }) => {
      const read = reading[id] ?? 0;
      const progress = !read
        ? 'not read yet'
        : read < books.length
          ? `${read} of ${books.length} books`
          : 'finished';
      const mark = el('span', 'mark');
      mark.style.background = worlds.get(world)!.look.glow;
      const row = button(
        'result',
        () => {
          picker.close();
          if (id !== saga.id) onPick(id);
        },
        mark,
        el('span', 'who', title),
        el('span', 'what', `${worlds.get(world)!.name}, ${progress}`),
      );
      if (id === saga.id) row.setAttribute('aria-current', 'true');
      return row;
    }),
  );
  picker.showModal();
}

/** The first page: what this is, and how far the reader is. No name is shown before the answer. */
export function showHome(
  saga: Saga,
  current: number,
  firstVisit: boolean,
  onChoose: (book: number) => void,
  onSaga: () => void,
  onExplore: () => void,
) {
  // The page can be asked for again while it is still fading out.
  clearTimeout(leaving);
  host.classList.remove('leaving');
  const intro = 'Every character is a star, and every bond is a line between them.';
  const rule = 'The sky only shows what you have already read.';
  const last = saga.books.length;
  const single = last === 1;
  const question = single
    ? current
      ? 'You have finished it.'
      : 'Have you finished it?'
    : current
      ? 'You have finished'
      : 'Which books have you finished?';
  const chevron = svg('0 0 24 24', ['path', { d: 'M6 9.5l6 6 6-6' }]);
  const first = single ? 'The sky' : 'Even the first sky';
  host.replaceChildren(
    el('h1', '', 'Constellore'),
    el('p', 'lead', firstVisit || current ? `${intro} ${rule}` : rule),
    button('saga', onSaga, el('span', 'who', saga.title), el('span', 'what', 'Change saga', chevron)),
    el('h2', '', question),
    el(
      'div',
      'choices',
      ...(single && current ? [] : saga.books).map(({ number, title }) => {
        const label = single
          ? 'Yes, open its sky'
          : number === 1
            ? title
            : number === last
              ? 'All of them'
              : `Up to ${title}`;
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
          saga.notice ??
            `Not started yet? Come back after ${single ? 'the last page' : saga.books[0]!.title}. ${first} gives the ending away.`,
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
