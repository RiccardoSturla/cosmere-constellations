import type { Atlas, Reading, Saga } from '../atlas/types';
import { button, byId, chevron, el, lightDismiss } from './dom';

const host = byId('home');
let leaving = 0;

const picker = byId<HTMLDialogElement>('sagas');
lightDismiss(picker);

const progress = ({ books }: Saga, read: number) =>
  !read ? 'Not read yet' : read < books.length ? `${read} of ${books.length} books` : 'Finished';

/** Lists every saga under its world, with how far the reader is. */
export function pickSaga(atlas: Atlas, saga: Saga, reading: Reading, onPick: (id: string) => void) {
  const rows = atlas.worlds.flatMap((world) => {
    const here = atlas.sagas.filter((s) => s.world === world.id);
    if (!here.length) return [];
    const mark = el('span', 'mark');
    mark.style.background = world.look.glow;
    return [
      el('h3', '', mark, world.name),
      ...here.map((s) => {
        const read = reading[s.id] ?? 0;
        const row = button(
          read ? 'pick read' : 'pick',
          () => {
            picker.close();
            onPick(s.id);
          },
          el('span', 'who', s.title),
          el('span', 'what', progress(s, read)),
        );
        if (s.id === saga.id) row.setAttribute('aria-current', 'true');
        return row;
      }),
    ];
  });
  byId('saga-list').replaceChildren(...rows);
  picker.showModal();
  picker.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
}

interface Actions {
  /** Opens the sky, up to this book. */
  choose: (book: number) => void;
  /** Turns to the next saga (1) or to the one before (-1). */
  turn: (way: 1 | -1) => void;
  list: () => void;
  /** The finger drags the page sideways by some pixels. */
  drag: (dx: number, seconds: number) => void;
}

/** What the home page needs to know about the saga in front. */
export interface Stage {
  saga: Saga;
  world: string;
  /** Last book finished, or 0. */
  current: number;
  /** Place in the list of sagas. */
  index: number;
  total: number;
}

const stage = el('div', 'stage');
const count = el('p', 'count');
let actions: Actions;

const arrow = (way: 1 | -1) => {
  const item = button('tool step', () => actions.turn(way), chevron(way < 0 ? 'left' : 'right'));
  item.setAttribute('aria-label', way < 0 ? 'Previous saga' : 'Next saga');
  return item;
};
host.append(
  el(
    'div',
    'hello',
    el('h1', '', 'Constellore'),
    el(
      'p',
      'lead',
      'Every character is a star, and every bond a line. You only see what you have already read.',
    ),
  ),
  stage,
  el(
    'div',
    'turn',
    arrow(-1),
    count,
    arrow(1),
    button('tool all', () => actions.list(), 'All sagas'),
  ),
);

/** The first page: one saga at a time, and how far the reader is in it. */
export function showHome({ saga, world, current, index, total }: Stage, does: Actions, way: 1 | -1 | 0 = 0) {
  // The page can be asked for again while it is still fading out.
  clearTimeout(leaving);
  host.classList.remove('leaving');
  actions = does;
  const { books, notice } = saga;
  const last = books.length;
  const where = !current
    ? `On ${world}. ${last === 1 ? 'One book' : `${last} books`}.`
    : current === last
      ? `On ${world}. You have finished ${last === 1 ? 'it' : `all ${last} books`}.`
      : `On ${world}. You have read up to ${books[current - 1]!.title}.`;
  const choices = el(
    'div',
    'choices',
    ...books.map(({ number, title }) => {
      const label = number === 1 ? title : number === last ? 'All of them' : `Up to ${title}`;
      const choice = button('choice', () => does.choose(number), label);
      if (current) choice.setAttribute('aria-pressed', String(number === current));
      return choice;
    }),
  );
  const heading = el('h2', 'saga-name', saga.title);
  heading.setAttribute('aria-live', 'polite');
  stage.replaceChildren(heading, el('p', 'where', where));
  if (current) {
    stage.append(button('primary go', () => does.choose(current), 'Open the sky'));
    if (last > 1) {
      choices.hidden = true;
      const more = button(
        'enter',
        () => {
          choices.hidden = !choices.hidden;
          more.setAttribute('aria-expanded', String(!choices.hidden));
        },
        'Change how far I have read',
      );
      more.setAttribute('aria-expanded', 'false');
      stage.append(more, choices);
    }
  } else {
    if (last > 1) stage.append(el('h3', '', 'How far have you read?'), choices);
    else stage.append(button('primary go', () => does.choose(1), 'I have finished it, open the sky'));
    stage.append(
      el(
        'p',
        'note',
        notice ?? `Not started yet? ${last > 1 ? 'Even the first sky' : 'The sky'} gives the ending away.`,
      ),
    );
  }
  count.textContent = `${index + 1} of ${total}`;
  if (way) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    stage.animate(
      [
        { opacity: 0, transform: still ? 'none' : `translateX(${way * 56}px)` },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 380, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    );
  }
  host.hidden = false;
  document.body.classList.add('at-home');
}

/** Points at the answer the page is waiting for. */
export function askAgain() {
  const target = stage.querySelector<HTMLElement>('.choices:not([hidden]) .choice, .go');
  target?.scrollIntoView({ block: 'nearest' });
  target?.focus();
}

export function hideHome() {
  if (host.hidden || host.classList.contains('leaving')) return;
  host.classList.add('leaving');
  document.body.classList.remove('at-home');
  leaving = window.setTimeout(() => {
    host.hidden = true;
    host.classList.remove('leaving');
  }, 400);
}

export const isHome = () => document.body.classList.contains('at-home');

/* Swiping sideways turns to another saga: the page follows the finger, then goes on or comes back. */

let start: { x: number; y: number; id: number } | undefined;
let sideways = false;
let last = { x: 0, time: 0 };
let speed = 0;
host.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' || start) return;
  start = { x: e.clientX, y: e.clientY, id: e.pointerId };
  last = { x: e.clientX, time: e.timeStamp };
  sideways = false;
  speed = 0;
});
host.addEventListener('pointermove', (e) => {
  if (start?.id !== e.pointerId) return;
  const [dx, dy] = [e.clientX - start.x, e.clientY - start.y];
  if (!sideways) {
    if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
    sideways = true;
    host.setPointerCapture(e.pointerId);
    stage.style.transition = 'none';
  }
  const seconds = Math.max(1, e.timeStamp - last.time) / 1000;
  speed = (e.clientX - last.x) / seconds;
  actions.drag(e.clientX - last.x, seconds);
  last = { x: e.clientX, time: e.timeStamp };
  stage.style.transform = `translateX(${dx}px)`;
  stage.style.opacity = String(1 - Math.min(0.7, Math.abs(dx) / 320));
});
const drop = (e: PointerEvent) => {
  if (start?.id !== e.pointerId) return;
  const dx = e.clientX - start.x;
  start = undefined;
  if (!sideways) return;
  stage.style.transition = '';
  stage.style.transform = '';
  stage.style.opacity = '';
  const far = Math.abs(dx) > 90 || (Math.abs(speed) > 450 && speed * dx > 0);
  if (e.type === 'pointerup' && far) actions.turn(dx < 0 ? 1 : -1);
};
// Or the browser takes the swipe for a scroll, and swallows the touch that comes after it.
host.addEventListener(
  'touchmove',
  (e) => {
    if (sideways && e.cancelable) e.preventDefault();
  },
  { passive: false },
);
host.addEventListener('pointerup', drop);
host.addEventListener('pointercancel', drop);
// The finger that swiped must not press the button it started on.
host.addEventListener(
  'click',
  (e) => {
    if (!sideways) return;
    sideways = false;
    e.stopPropagation();
  },
  true,
);
