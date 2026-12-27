import type { Star, Step } from '../atlas/graph';
import { knownEntries, nameOf, stageOf } from '../atlas/graph';
import { KINDS } from '../atlas/kinds';
import type { Reading, Sighting, Traveller } from '../atlas/types';
import { button, byId, chevron, closeIcon, el, orbitIcon, swatch } from './dom';

export interface Neighbour {
  star: Star;
  kind: keyof typeof KINDS;
  text: string;
}

/** The same person in other sagas, once the reader can tell. */
export interface Elsewhere {
  traveller: Traveller;
  sightings: (Sighting & { title: string })[];
  /** Known on more than one world, so there is a way to draw. */
  roams: boolean;
}

interface Actions {
  go: (star: Star) => void;
  meet: (traveller: Traveller, sighting: Sighting) => void;
  follow: (traveller: Traveller) => void;
  trace: (from: Star) => void;
  close: () => void;
  /** Goes back to the star seen before this one, if there is one. */
  back?: { name: string; go: () => void } | undefined;
}

const panel = byId('panel');

const row = (title: string, { kind, text }: Omit<Neighbour, 'star'>, onClick: () => void) =>
  button(
    'bond',
    onClick,
    swatch(kind),
    el('span', 'who', title),
    el('span', 'kind', KINDS[kind].name),
    el('span', 'what', text),
  );

export const sightingRow = (sighting: Sighting, place: string, onClick: () => void) =>
  button(
    'bond sighting',
    onClick,
    orbitIcon(),
    el('span', 'who', sighting.as),
    el('span', 'kind', place),
    el('span', 'what', sighting.text),
  );

function head(title: string, subtitle: string, color: string | undefined, { close, back }: Actions) {
  const heading = el('h2', '', title);
  heading.tabIndex = -1;
  const role = el('p', 'role', subtitle);
  if (color) role.style.color = color;
  const shut = button('close', close, closeIcon());
  shut.setAttribute('aria-label', 'Close');
  const grip = el('span', 'grip');
  grip.setAttribute('aria-hidden', 'true');
  const names = el('div', 'names', heading, role);
  if (!back) return el('div', 'panel-head', grip, names, shut);
  const before = button('back', back.go, chevron('left'));
  before.setAttribute('aria-label', `Back to ${back.name}`);
  return el('div', 'panel-head', grip, before, names, shut);
}

function open(...content: Node[]) {
  panel.replaceChildren(...content);
  panel.hidden = false;
  panel.scrollTop = 0;
  panel.style.transform = '';
  panel.classList.remove('tall');
  panel.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
}

export function closePanel() {
  panel.hidden = true;
}

export function showStar(
  star: Star,
  reading: Reading,
  near: Neighbour[],
  elsewhere: Elsewhere | undefined,
  actions: Actions,
) {
  const entries = knownEntries(star, reading);
  const latest = entries.at(-1)!;
  const earlier = entries.slice(0, -1);
  const content: Node[] = [
    head(nameOf(star, reading), latest.role, star.group.color, actions),
    el('p', 'story', latest.text),
  ];
  if (earlier.length) {
    content.push(
      el(
        'details',
        '',
        el('summary', '', 'Before this book'),
        ...earlier.map((e) =>
          el('p', '', el('strong', '', `${star.saga.books[e.book - 1]!.title}. `), e.text),
        ),
      ),
    );
  }
  const actionsRow = el(
    'div',
    'actions',
    button('primary', () => actions.trace(star), 'Trace a connection'),
  );
  // The address of the wiki page would give away a name that is still hidden.
  if (star.wiki && !latest.alias) {
    const link = el('a', '', 'Coppermind (spoilers)');
    link.href = `https://coppermind.net/wiki/${star.wiki}`;
    link.target = '_blank';
    link.rel = 'noopener';
    actionsRow.append(link);
  }
  content.push(actionsRow);
  if (elsewhere) {
    const { traveller, sightings, roams } = elsewhere;
    content.push(
      el('h3', '', `${traveller.name}, elsewhere in the Cosmere`),
      ...sightings.map((s) => sightingRow(s, s.title, () => actions.meet(traveller, s))),
    );
    if (roams) {
      content.push(
        el(
          'div',
          'actions',
          button('', () => actions.follow(traveller), `Follow ${traveller.name} across the worlds`),
        ),
      );
    }
  }
  content.push(
    el('h3', '', near.length === 1 ? '1 bond' : `${near.length} bonds`),
    ...near.map((n) => row(nameOf(n.star, reading), n, () => actions.go(n.star))),
  );
  open(...content);
}

export function showPath(path: Step[], reading: Reading, actions: Actions) {
  const from = path[0]!.from;
  const to = path.at(-1)!.to;
  const title = `${nameOf(from, reading)} to ${nameOf(to, reading)}`;
  const steps = el(
    'ol',
    'path',
    ...path.map((step) => {
      const { kind, text } = stageOf(step.link, reading)!;
      const names = `${nameOf(step.from, reading)} to ${nameOf(step.to, reading)}`;
      return el(
        'li',
        '',
        row(names, { kind, text }, () => actions.go(step.to)),
      );
    }),
  );
  open(
    head(title, path.length === 1 ? 'Directly linked' : `${path.length} bonds apart`, undefined, actions),
    steps,
    el(
      'div',
      'actions',
      button('primary', () => actions.trace(from), `Trace another from ${nameOf(from, reading)}`),
    ),
  );
}

/** On a phone the panel is a sheet: drag it down to close it, up to make it taller. */
export function makeSheet(close: () => void, onResize: () => void) {
  let start: { y: number; at: number; id: number } | undefined;
  let moved = 0;
  let speed = 0;
  let last = { y: 0, time: 0 };
  const narrow = matchMedia('(max-width: 759px)');
  panel.addEventListener('pointerdown', (e) => {
    const target = e.target as Element;
    if (!narrow.matches || !target.closest('.panel-head') || target.closest('button')) return;
    start = { y: e.clientY, at: e.timeStamp, id: e.pointerId };
    last = { y: e.clientY, time: e.timeStamp };
    moved = 0;
    speed = 0;
    panel.setPointerCapture(e.pointerId);
    panel.classList.add('dragging');
  });
  panel.addEventListener('pointermove', (e) => {
    if (start?.id !== e.pointerId) return;
    moved = e.clientY - start.y;
    speed = (e.clientY - last.y) / Math.max(1, e.timeStamp - last.time);
    last = { y: e.clientY, time: e.timeStamp };
    // It resists when pulled up: there is only one taller size.
    panel.style.transform = `translateY(${moved > 0 ? moved : moved * 0.25}px)`;
  });
  const drop = (e: PointerEvent) => {
    if (start?.id !== e.pointerId) return;
    start = undefined;
    panel.classList.remove('dragging');
    panel.style.transform = '';
    if (e.type === 'pointercancel') return;
    const tall = panel.classList.contains('tall');
    if (moved > panel.offsetHeight * 0.4 || speed > 0.5) {
      // A tall sheet first goes back to its usual size.
      if (tall && moved < panel.offsetHeight * 0.6) {
        panel.classList.remove('tall');
        panel.scrollTop = 0;
        onResize();
      } else close();
    } else if (Math.abs(moved) < 4) {
      // A touch on the head does the same as a pull.
      panel.classList.toggle('tall');
      onResize();
    } else if (moved < -30 || speed < -0.4) {
      panel.classList.add('tall');
      onResize();
    }
  };
  panel.addEventListener('pointerup', drop);
  panel.addEventListener('pointercancel', drop);
}
