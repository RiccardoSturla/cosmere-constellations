import type { Star, Step } from '../atlas/graph';
import { alsoOf, isDead, isNew, knownEntries, nameOf, powersOf, stageOf } from '../atlas/graph';
import { KINDS } from '../atlas/kinds';
import type { BondKind, Reading, Sighting, Traveller } from '../atlas/types';
import { button, byId, chevron, closeIcon, el, isWide, orbitIcon, swatch } from './dom';

export interface Neighbour {
  star: Star;
  kind: BondKind;
  text: string;
  /** What the bond was before the book that changed it. */
  change?: { was: BondKind; book: string } | undefined;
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

const row = (title: string, { kind, text, change }: Omit<Neighbour, 'star'>, onClick: () => void) =>
  button(
    'bond',
    onClick,
    swatch(kind),
    el('span', 'who', title),
    el('span', 'kind', KINDS[kind].name),
    el('span', 'what', text),
    change && el('span', 'was', swatch(change.was), `${KINDS[change.was].name} until ${change.book}`),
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

function head(title: string, subtitle: (Node | string)[], { close, back }: Actions) {
  const heading = el('h2', '', title);
  heading.tabIndex = -1;
  const role = el('p', 'role', ...subtitle);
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
  panel.classList.remove('tall', 'whole');
  panel.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
}

export function closePanel() {
  panel.hidden = true;
}

/** The group in words, because its colour alone would say nothing to many readers. */
function belongs(star: Star, reading: Reading) {
  if (isNew(star, reading)) return ['Just met'];
  const mark = el('span', 'mark');
  mark.style.background = star.group.color;
  return [mark, star.group.name, ...(isDead(star, reading) ? [el('span', 'dead', 'Dead')] : [])];
}

/** Everything known about somebody, one book after the other. */
function wholeStory(star: Star, reading: Reading) {
  const entries = knownEntries(star, reading);
  const powers = powersOf(star, reading);
  const also = alsoOf(star, reading);
  const facts = [
    powers && el('p', 'fact', el('strong', '', 'Powers'), ` ${powers}`),
    also.length > 0 && el('p', 'fact', el('strong', '', 'Also called'), ` ${also.join(', ')}`),
  ];
  // The last book is already told above.
  const books = entries
    .slice(0, -1)
    .map((e) =>
      el(
        'li',
        '',
        el('span', 'title', star.saga.books[e.book - 1]!.title),
        el('strong', '', e.role),
        el('p', '', e.text),
      ),
    );
  return [...facts, books.length > 0 && el('ol', 'chapters', ...books)].filter(
    (n) => n !== false && n !== undefined && n !== '',
  );
}

/** Buttons that leave only one kind of bond in the list. */
function filters(near: Neighbour[], rows: HTMLElement[]) {
  const kinds = [...new Set(near.map((n) => n.kind))];
  if (near.length < 5 || kinds.length < 2)
    return el('h3', '', near.length === 1 ? '1 bond' : `${near.length} bonds`);
  const count = (kind?: BondKind) => near.filter((n) => !kind || n.kind === kind).length;
  const chips = [undefined, ...kinds.sort((a, b) => count(b) - count(a))].map((kind) => {
    const chip = button(
      'chip',
      () => {
        for (const c of chips) c.setAttribute('aria-pressed', String(c === chip));
        rows.forEach((r, i) => {
          r.hidden = kind !== undefined && near[i]!.kind !== kind;
        });
      },
      kind && swatch(kind),
      `${kind ? KINDS[kind].name : 'All bonds'} ${count(kind)}`,
    );
    chip.setAttribute('aria-pressed', String(!kind));
    return chip;
  });
  const list = el('div', 'chips', ...chips);
  list.setAttribute('role', 'group');
  list.setAttribute('aria-label', 'Kinds of bond');
  return list;
}

export function showStar(
  star: Star,
  reading: Reading,
  near: Neighbour[],
  elsewhere: Elsewhere | undefined,
  actions: Actions,
) {
  const latest = knownEntries(star, reading).at(-1);
  // Who they are comes first: it is what a reader who has forgotten is looking for.
  const content: Node[] = [
    head(nameOf(star, reading), belongs(star, reading), actions),
    el('p', 'intro', star.intro),
  ];
  const tools = el('div', 'tools-row');
  if (latest) {
    content.push(el('p', 'story', el('strong', '', `${latest.role}. `), latest.text));
    const more = wholeStory(star, reading);
    if (more.length) {
      const rest = el('div', 'rest', ...more);
      rest.hidden = true;
      const toggle = button(
        'more',
        () => {
          rest.hidden = !rest.hidden;
          panel.classList.toggle('whole', !rest.hidden);
          toggle.setAttribute('aria-expanded', String(!rest.hidden));
          toggle.textContent = rest.hidden ? 'Whole story so far' : 'Less';
        },
        'Whole story so far',
      );
      toggle.setAttribute('aria-expanded', 'false');
      tools.append(toggle);
      content.push(rest);
    }
  } else {
    const { title } = star.saga.books[star.entries[0]!.book - 1]!;
    content.push(el('p', 'story', `The rest of their story opens when you finish ${title}.`));
  }
  if (near.length) {
    tools.append(button('trace', () => actions.trace(star), 'Connect to…'));
  }
  const rows = near.map((n) => row(nameOf(n.star, reading), n, () => actions.go(n.star)));
  content.push(
    tools,
    near.length ? filters(near, rows) : el('p', 'none', 'No bond can be told yet.'),
    ...rows,
  );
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
  // The address of the wiki page would give away a name that is still hidden.
  if (star.wiki && latest && !latest.alias) {
    const link = el('a', 'wiki', 'Coppermind article (spoils every book)');
    link.href = `https://coppermind.net/wiki/${star.wiki}`;
    link.target = '_blank';
    link.rel = 'noopener';
    content.push(link);
  }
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
    head(title, [path.length === 1 ? 'Directly linked' : `${path.length} bonds apart`], actions),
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

  panel.addEventListener('pointerdown', (e) => {
    const target = e.target as Element;
    if (isWide() || !target.closest('.panel-head') || target.closest('button')) return;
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
