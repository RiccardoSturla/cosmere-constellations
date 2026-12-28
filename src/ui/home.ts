import type { Atlas, Reading, Saga } from '../atlas/types';
import type { Insets } from '../scene/labels';
import { button, byId, chevron, el, isWide, lightDismiss } from './dom';

const host = byId('home');
let leaving = 0;

const picker = byId<HTMLDialogElement>('sagas');
lightDismiss(picker);

/** Opens a list to choose from. */
export function openPicker(title: string, rows: Node[]) {
  byId('sagas-title').textContent = title;
  byId('saga-list').replaceChildren(...rows);
  picker.showModal();
  picker.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
}

/** A line of that list. */
export function pickRow(name: string, note: string, onPick: () => void, read = false) {
  return button(
    read ? 'pick read' : 'pick',
    () => {
      picker.close();
      onPick();
    },
    el('span', 'who', name),
    el('span', 'what', note),
  );
}

const progress = ({ books }: Saga, read: number) =>
  !read
    ? 'Not read yet'
    : !Number.isInteger(read)
      ? 'Reading'
      : read < books.length
        ? `${read} of ${books.length} books`
        : 'Finished';

/** Lists every saga under its world, with how far the reader is. */
export function pickSaga(
  atlas: Atlas,
  saga: Saga | undefined,
  reading: Reading,
  onPick: (id: string) => void,
) {
  // Before the first answer, how long a saga is says more than what has not been read.
  const fresh = !Object.keys(reading).length;
  const size = ({ books }: Saga) => (books.length === 1 ? 'One book' : `${books.length} books`);
  const rows = atlas.worlds.flatMap((world) => {
    const here = atlas.sagas.filter((s) => s.world === world.id);
    if (!here.length) return [];
    const mark = el('span', 'mark');
    mark.style.background = world.look.glow;
    return [
      el('h3', '', mark, world.name),
      ...here.map((s) => {
        const read = reading[s.id] ?? 0;
        const note = fresh ? size(s) : progress(s, read);
        const row = pickRow(s.title, note, () => onPick(s.id), read > 0);
        if (s.id === saga?.id) row.setAttribute('aria-current', 'true');
        return row;
      }),
    ];
  });
  openPicker('Choose a saga', rows);
}

interface Actions {
  /** Opens the sky, up to this book. A half is a book still open. */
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
  /** Last book finished, or 0. With a half, the next one is still open. */
  current: number;
  /** Place in the list of sagas. */
  index: number;
  total: number;
}

/** Which saga this is, and under it or beside it what the reader can answer. */
const front = el('div', 'front');
const stage = el('div', 'stage');
const count = el('p', 'count');
let actions: Actions;

const arrow = (way: 1 | -1) => {
  const item = button('tool step', () => actions.turn(way), chevron(way < 0 ? 'left' : 'right'));
  item.setAttribute('aria-label', way < 0 ? 'Previous saga' : 'Next saga');
  return item;
};
host.append(
  front,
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

/** The page of the sagas: one at a time, and how far the reader is in it. */
export function showHome({ saga, world, current, index, total }: Stage, does: Actions, way: 1 | -1 | 0 = 0) {
  // The page can be asked for again while it is still fading out.
  clearTimeout(leaving);
  host.classList.remove('leaving');
  actions = does;
  const { books, notice } = saga;
  const last = books.length;
  const open = Number.isInteger(current) ? undefined : books[Math.floor(current)]!;
  const where = open
    ? `On ${world}. You are reading ${last === 1 ? 'it' : open.title}.`
    : !current
      ? `On ${world}. ${last === 1 ? 'One book' : `${last} books`}.`
      : current === last
        ? `On ${world}. You have finished ${last === 1 ? 'it' : `all ${last} books`}.`
        : `On ${world}. You have read up to ${books[current - 1]!.title}.`;
  const choices = el(
    'div',
    'choices',
    ...books.map(({ number, title }) => {
      const choice = button('choice', () => does.choose(number), title);
      if (current) choice.setAttribute('aria-pressed', String(number === Math.ceil(current)));
      return choice;
    }),
  );
  const heading = el('h1', 'saga-name', saga.title);
  heading.setAttribute('aria-live', 'polite');
  front.replaceChildren(heading, el('p', 'where', where));
  stage.replaceChildren();
  if (current) {
    stage.append(button('primary go', () => does.choose(current), 'Open the sky'));
    if (open) {
      const title = last === 1 ? 'it' : open.title;
      stage.append(button('enter', () => does.choose(open.number), `I have finished ${title}`));
    }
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
    if (last > 1) stage.append(el('h2', '', 'Which book have you reached?'), choices);
    else stage.append(button('primary go', () => does.choose(1), 'I have read it, or I am reading it'));
    stage.append(
      el(
        'p',
        'note',
        notice ??
          (last > 1
            ? 'Still in the middle of it? Choose it anyway: the sky keeps the ending to itself.'
            : 'Still in the middle of it? The sky keeps the ending to itself.'),
      ),
    );
  }
  count.textContent = `${index + 1} of ${total}`;
  if (way) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const part of [front, stage]) {
      part.animate(
        [
          { opacity: 0, transform: still ? 'none' : `translateX(${way * 56}px)` },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 380, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
      );
    }
  }
  host.hidden = false;
  document.body.classList.add('at-home');
}

/** The part of the page left free by the words, where the shape of the sky can be seen. */
export function openSkyAt(): Insets {
  const place = (what: string) => host.querySelector(what)!.getBoundingClientRect();
  if (isWide()) {
    return {
      top: 72,
      left: front.offsetLeft - 16,
      right: innerWidth - stage.offsetLeft + 24,
      bottom: innerHeight - place('h1').top + 8,
    };
  }
  return {
    top: byId('top').offsetHeight + 8,
    left: 0,
    right: 0,
    bottom: innerHeight - place('.saga-name').top + 4,
  };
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
    host.classList.add('dragged');
  }
  const seconds = Math.max(1, e.timeStamp - last.time) / 1000;
  speed = (e.clientX - last.x) / seconds;
  actions.drag(e.clientX - last.x, seconds);
  last = { x: e.clientX, time: e.timeStamp };
  host.style.setProperty('--dragged', `${dx}px`);
  host.style.setProperty('--faded', String(1 - Math.min(0.7, Math.abs(dx) / 320)));
});
const drop = (e: PointerEvent) => {
  if (start?.id !== e.pointerId) return;
  const dx = e.clientX - start.x;
  start = undefined;
  if (!sideways) return;
  host.classList.remove('dragged');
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
