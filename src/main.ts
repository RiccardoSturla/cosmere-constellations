import '@fontsource/goudy-bookletter-1911/400.css';
import '@fontsource-variable/alegreya/wght.css';
import '@fontsource-variable/alegreya/wght-italic.css';
import './styles.css';
import { atlas } from './atlas/atlas';
import {
  bookRead,
  booksFinished,
  buildGraph,
  findPath,
  type Graph,
  isKnown,
  linksOf,
  nameOf,
  openBook,
  otherEnd,
  type Star,
  type Step,
  sagaGraph,
  stageOf,
  stagesOf,
} from './atlas/graph';
import { roams, routes, trail, travellerAt, worldsOf } from './atlas/travellers';
import type { BondKind, Reading, Saga, Sighting, Traveller } from './atlas/types';
import { firstSky, lastSaga, loadReading, rememberSaga, saveReading } from './reading';
import { Cosmos } from './scene/cosmos';
import { Observatory } from './scene/observatory';
import { drawBooks } from './ui/books';
import { makeCosmere } from './ui/cosmere';
import { byId, closeIcon, isLow, isWide, lightDismiss } from './ui/dom';
import { askAgain, hideHome, isHome, openSkyAt, pickSaga, showHome } from './ui/home';
import { makeLegend } from './ui/legend';
import { closePanel, makeSheet, type Neighbour, showPath, showStar } from './ui/panel';
import { openSearch } from './ui/search';
import { look } from './view';

const whole = buildGraph(atlas);
const saved = loadReading(atlas);
const reading = saved ?? {};
/** The furthest book the reader agreed to see, so going back and forth asks only once. */
const agreed: Reading = Object.fromEntries(
  Object.keys(reading).map((id) => [id, booksFinished(reading, id)]),
);
const muted = new Set<BondKind>();

const last = lastSaga();
let saga: Saga =
  atlas.sagas.find((s) => s.id === last) ?? atlas.sagas.find((s) => reading[s.id]) ?? atlas.sagas[0]!;
let sky: Graph = sagaGraph(whole, saga.id);
let focus: Star | undefined;
let path: Step[] | undefined;
/** The start of a path that waits for its other end. */
let tracing: Star | undefined;
/** Stars seen before the one in front, so the reader can go back. */
let visited: Star[] = [];
/** Draws the sky of a saga already chosen on the home page, while the mist is still closing. */
let waiting: (() => void) | undefined;
/** Set while the reader is among the worlds, with the one in front or the person being followed. */
let space: Place | undefined;
interface Place {
  world?: string | undefined;
  traveller?: Traveller | undefined;
  /** The opening page, over the whole chart: a first visit starts here. */
  welcome?: boolean | undefined;
}

const canvas = byId<HTMLCanvasElement>('sky');
const panel = byId('panel');
const cosmos = new Cosmos(atlas);
const cosmere = makeCosmere(atlas, {
  visit: (world) => goTo({ world }),
  enter: (id) => descend(id),
  choose: chooseSaga,
  follow,
  meet,
  finished,
});
cosmos.names = cosmere.names;
let observatory: Observatory | undefined;
try {
  const reshape = () => {
    waiting?.();
    render();
    if (isHome()) return;
    settle();
    compose();
  };
  observatory = new Observatory(canvas, byId('names'), cosmos, touch, touchWorld, reshape, (way) => {
    if (space?.world) goTo({ world: besides(space.world, way) });
  });
} catch {
  document.body.classList.add('no-sky');
}

/** The world after this one, or before it. */
const besides = (world: string, way: 1 | -1) => {
  const { worlds } = atlas;
  return worlds[(worlds.findIndex((w) => w.id === world) + way + worlds.length) % worlds.length]!.id;
};

const knownStars = () => sky.stars.filter((s) => isKnown(s, reading));

const NO_SKY = 'This browser cannot draw the sky, but the search still lists every character.';
/** With less room than this for each star, in square pixels, the sky at rest only names the main characters. */
const ROOM = 8000;

let hush = 0;
function say(message: string, seconds = 0) {
  const status = byId('status');
  // Without a sky, silence would be an empty page.
  const text = message || (observatory || isHome() || space ? '' : NO_SKY);
  clearTimeout(hush);
  if (text) status.textContent = text;
  status.classList.toggle('shown', text !== '');
  if (seconds) hush = window.setTimeout(() => status.classList.remove('shown'), seconds * 1000);
}

function render(event?: 'reveal' | 'trace') {
  if (isHome()) return outline();
  const travellers = new Set(
    sky.stars.filter((s) => isKnown(s, reading) && travellerAt(atlas, saga.id, s.character, reading)),
  );
  const crowded = (innerWidth * (innerHeight - 180)) / Math.max(1, knownStars().length) < ROOM;
  observatory?.show(look(sky, reading, { focus, path, muted, travellers, crowded }), event);
}

/** Behind the home page: the bare shape of the first book, so everybody sees what they will find. */
function outline() {
  if (!observatory) return;
  const seen = { [saga.id]: 1 };
  observatory.show(look(sky, seen, { asleep: true, silhouette: true }), 'reveal');
  observatory.setInsets(openSkyAt());
  observatory.frameStars(
    sky.stars.filter((s) => isKnown(s, seen)),
    1.6,
  );
}

/** Tells the sky which part of the screen is free. */
function settle() {
  const top = byId('top').offsetHeight + 8;
  // On a phone the books stand on the bar of the places.
  const foot = innerHeight - byId('foot').getBoundingClientRect().top + 4;
  const key = byId('legend');
  // Where the panel will be, and not where it is while it slides in.
  const side = panel.hidden ? undefined : { left: panel.offsetLeft, top: panel.offsetTop };
  const wide = isWide();
  document.body.classList.toggle('reading', side !== undefined);
  observatory?.setInsets({
    top,
    left:
      wide && !key.hidden ? key.getBoundingClientRect().right + 8 : isLow() ? byId('places').offsetWidth : 0,
    right: side && wide ? innerWidth - side.left : 0,
    bottom: side && !wide ? innerHeight - side.top + 4 : foot,
    block: side && !wide ? undefined : byId('lens').getBoundingClientRect(),
  });
}

/** Points the camera at the world in front, or at all of them. */
function survey(duration?: number) {
  const wide = isWide();
  const page = cosmere.page.getBoundingClientRect();
  const insets = {
    top: byId('top').offsetHeight + 8,
    left: 0,
    right: 0,
    bottom: byId('foot').offsetHeight + 4,
  };
  if (!wide || innerWidth < innerHeight) insets.bottom = innerHeight - page.top;
  // On a low screen the words need their own side.
  else if (space?.world || space?.traveller || innerHeight < 560) insets.left = page.right;
  if (space?.world) cosmos.visit(space.world, insets, duration);
  else cosmos.overview(insets, duration);
}

/** Points the camera at whatever matters now. */
function compose(duration?: number) {
  if (path) observatory?.frameStars([path[0]!.from, ...path.map((s) => s.to)], duration);
  else if (focus) {
    const star = focus;
    observatory?.approach(
      star,
      linksOf(sky, star, reading).map((l) => otherEnd(l, star)),
    );
  } else observatory?.frameStars(knownStars(), duration);
}

const actions = { go: visit, trace: startTrace, close, meet, follow };

/** The way back from the star in front. */
const before = () => {
  const star = visited.at(-1);
  return star && { name: nameOf(star, reading), go: () => select(star, true) };
};

function select(star: Star, returning = false) {
  if (returning) visited.pop();
  else if (focus && focus !== star) visited.push(focus);
  opened(true);
  tracing = undefined;
  path = undefined;
  focus = star;
  say('');
  drawPanel();
  render();
  settle();
  compose();
}

function drawPanel() {
  if (path) return showPath(path, reading, { ...actions, back: before() });
  if (!focus) return closePanel();
  const star = focus;
  const near = linksOf(sky, star, reading).map((link): Neighbour => {
    const stages = stagesOf(link, reading);
    const { kind, text } = stages.at(-1)!;
    // The book in which the bond became what it is now, and what it was before.
    const turn = stages.findLastIndex((s, i) => i > 0 && s.kind !== stages[i - 1]!.kind);
    const change =
      turn > 0 ? { was: stages[turn - 1]!.kind, book: saga.books[stages[turn]!.book - 1]!.title } : undefined;
    return { star: otherEnd(link, star), kind, text, change };
  });
  const traveller = travellerAt(atlas, saga.id, star.character, reading);
  const titles = new Map([...atlas.sagas, ...atlas.planned].map((s) => [s.id, s.title]));
  const sightings = traveller
    ? trail(traveller, reading)
        .filter((s) => s.saga !== saga.id)
        .map((s) => ({ ...s, title: titles.get(s.saga)! }))
    : [];
  const elsewhere = traveller && { traveller, sightings, roams: roams(atlas, traveller, reading) };
  showStar(star, reading, near, elsewhere, { ...actions, back: before() });
}

/** Goes to a star, even one that shines in another saga. */
function visit(star: Star) {
  if (space) return descend(star.saga.id, undefined, star);
  if (star.saga === saga) {
    if (isHome()) enter(1.8);
    return select(star);
  }
  const arrive = () => {
    leaveSpace();
    openSaga(star.saga.id);
    select(star);
  };
  if (!observatory) return arrive();
  const from = saga.world;
  close();
  hideHome();
  enterSpace();
  observatory.voyage(from, star.saga.world, arrive);
}

/** Goes where a traveller was seen: to their star, or to the world when its sky is not drawn. */
function meet(traveller: Traveller, { saga: id }: Sighting) {
  const star = whole.byKey.get(`${id}/${traveller.character}`);
  if (star) return visit(star);
  const world = atlas.planned.find((s) => s.id === id)!.world;
  if (space) goTo({ world });
  else explore({ world });
}

function follow(traveller: Traveller) {
  if (space) goTo({ traveller });
  else explore({ traveller });
}

function close() {
  if (!focus && !path && !tracing) return;
  opened(false);
  visited = [];
  focus = undefined;
  path = undefined;
  tracing = undefined;
  say('');
  closePanel();
  render();
  settle();
  compose(1.2);
}

function startTrace(from: Star) {
  tracing = from;
  openSearch(
    `Connect ${nameOf(from, reading)} to`,
    sky.stars.filter((s) => s !== from),
    reading,
    saga,
    (to) => trace(from, to),
  );
}

function trace(from: Star, to: Star) {
  tracing = undefined;
  const found = findPath(sky, from, to, reading);
  if (!found) {
    say(`No bond joins ${nameOf(from, reading)} and ${nameOf(to, reading)} yet`, 4);
    return;
  }
  if (focus) {
    visited.push(focus);
    // The path is a step of its own: Back returns to the card it started from.
    if (history.state?.open) history.pushState({ view: 'sky', open: true }, '');
  }
  opened(true);
  focus = undefined;
  path = found;
  say('');
  drawPanel();
  render('trace');
  settle();
  compose();
}

function touch(star: Star | undefined) {
  if (tracing) {
    if (star && star !== tracing) trace(tracing, star);
    return;
  }
  if (star) select(star);
  else close();
}

byId('search').addEventListener('close', () => {
  // The list was closed without a choice: the other end can still be touched in the sky.
  setTimeout(() => {
    if (tracing) say(`Touch the star to connect to ${nameOf(tracing, reading)}`);
  });
});

/* Books */

/** The colours of the last book finished: those of a book still open would already say something. */
const moodOf = (book: number) => saga.books[Math.max(1, Math.floor(book)) - 1]!.mood;

/**
 * How far the reader is once they have chosen a book: at its end, or somewhere in the middle.
 * Nothing if they go back. It asks only the first time, because an ending cannot be unseen.
 */
function askBook(book: number): Promise<number | undefined> {
  if (book <= bookRead(agreed, saga.id)) return Promise.resolve(book);
  const dialog = byId<HTMLDialogElement>('confirm');
  const { id, books, notice } = saga;
  byId('confirm-title').textContent = `Have you finished ${books[book - 1]!.title}?`;
  byId('confirm-text').textContent =
    `${notice ? `${notice} ` : ''}The whole sky shows who dies, who lies and how it ends. If you are still reading, it only shows who people are when you meet them.`;
  dialog.returnValue = 'no';
  dialog.showModal();
  return new Promise((resolve) => {
    dialog.addEventListener(
      'close',
      () => {
        if (dialog.returnValue === 'yes') {
          agreed[id] = book;
          resolve(book);
        } else resolve(dialog.returnValue === 'reading' ? book - 0.5 : undefined);
      },
      { once: true },
    );
  });
}

async function readUpTo(choice: number) {
  const before = bookRead(reading, saga.id);
  if (choice === before) return;
  const book = await askBook(choice);
  if (book === undefined || book === before) return;
  const count = () => ({
    stars: knownStars().length,
    links: sky.links.filter((l) => stageOf(l, reading)).length,
  });
  const kinds = () => new Map(sky.links.map((l) => [l, stageOf(l, reading)?.kind]));
  const were = kinds();
  const old = count();
  reading[saga.id] = book;
  saveReading(reading);
  const now = count();
  const changed = [...kinds()].filter(([l, kind]) => were.get(l) && kind && were.get(l) !== kind).length;
  path = undefined;
  tracing = undefined;
  if (focus && !isKnown(focus, reading)) focus = undefined;
  visited = visited.filter((v) => isKnown(v, reading));
  drawBooks(saga, book, readUpTo);
  drawPanel();
  observatory?.setMood(moodOf(book));
  render('reveal');
  settle();
  compose();
  const open = openBook(reading, saga.id);
  say(
    open
      ? `In the middle of ${saga.books[open - 1]!.title}: nothing here spoils it`
      : book > before
        ? `${now.stars - old.stars} new stars, ${now.links - old.links} new bonds${changed ? `, ${changed} changed` : ''}`
        : `Back to the end of ${saga.books[book - 1]!.title}`,
    3.5,
  );
}

/* Sagas */

/** Puts a saga in front, with its colours. The sky itself is drawn apart. */
function setSaga(id: string) {
  saga = atlas.sagas.find((s) => s.id === id)!;
  sky = sagaGraph(whole, id);
  focus = undefined;
  path = undefined;
  tracing = undefined;
  visited = [];
  waiting = undefined;
  closePanel();
  say('');
  byId('saga-title').textContent = saga.title;
  document.documentElement.dataset.world = saga.world;
  document.documentElement.dataset.saga = saga.id;
  rememberSaga(id);
}

/** Opens the sky of a saga, or its home page when there is nothing to show yet. */
function openSaga(id: string, page?: 'home') {
  setSaga(id);
  observatory?.open(saga, sky, moodOf(bookRead(reading, id)));
  render();
  if (bookRead(reading, id) && page !== 'home') enter(3.2);
  else home();
}

/** Turns the home page to another saga: the words change at once, and its sky comes round behind them. */
function turnTo(id: string, way: 1 | -1) {
  if (id === saga.id) return;
  setSaga(id);
  drawHome(way);
  if (!observatory) return;
  const draw = () => {
    if (waiting !== draw) return;
    waiting = undefined;
    observatory!.open(saga, sky, moodOf(bookRead(reading, saga.id)));
    render();
  };
  waiting = draw;
  observatory.turn(way, draw);
}

/** Lets the reader choose from the whole list. */
function chooseSaga() {
  pickSaga(atlas, space ? undefined : saga, reading, (id) => {
    if (space) return descend(id);
    if (id === saga.id) return;
    const place = (of: string) => atlas.sagas.findIndex((s) => s.id === of);
    if (isHome()) turnTo(id, place(id) > place(saga.id) ? 1 : -1);
    else descend(id);
  });
}

/* Worlds */

const enterSpace = () => {
  space = {};
  document.documentElement.dataset.world = '';
  document.documentElement.dataset.saga = '';
  document.body.classList.add('in-space');
};
const leaveSpace = () => {
  space = undefined;
  cosmere.hide();
  document.body.classList.remove('in-space');
};

const knownTravellers = () => atlas.travellers.filter((t) => roams(atlas, t, reading));

/** Shows the page and the camera for the place in `space`. */
function arrange(duration?: number) {
  const { world, traveller, welcome } = space!;
  const sightings = traveller && trail(traveller, reading);
  cosmos.setTrail(sightings && worldsOf(atlas, sightings));
  if (welcome) cosmere.showWelcome();
  else if (world) cosmere.showWorld(world, reading);
  else if (sightings) cosmere.showTraveller(traveller, sightings);
  else cosmere.showAll(knownTravellers());
  survey(duration);
}

/** The reader finished a book of a saga, on the page of its world: somebody may be recognised. */
function finished(id: string, book: number) {
  const before = knownTravellers();
  if (book) reading[id] = book;
  else delete reading[id];
  agreed[id] = Math.max(Math.floor(book), bookRead(agreed, id));
  saveReading(reading);
  cosmos.setRoutes(routes(atlas, reading));
  const fresh = knownTravellers().filter((t) => !before.includes(t));
  if (fresh.length) say(`You can now follow ${fresh.map((t) => t.name).join(', ')}`, 4);
}

/** A first visit starts from the whole chart: a single saga in front would hide all the others. */
function welcome(sky: Observatory) {
  setSaga(saga.id);
  sky.open(saga, sagaGraph(whole, saga.id), moodOf(1));
  enterSpace();
  mark('cosmere');
  space = { welcome: true };
  history.replaceState(stateOf(space), '');
  sky.begin(() => arrange(3.2));
}

/** Rises from the sky until every world can be seen, or goes on to one place among them. */
function explore(place: Place = {}) {
  waiting?.();
  step('cosmere');
  history.replaceState(stateOf(place), '');
  close();
  say('');
  hideHome();
  enterSpace();
  cosmos.setRoutes(routes(atlas, reading));
  const arrive = () => {
    space = place;
    arrange(3.2);
  };
  if (observatory) observatory.ascend(saga.world, arrive);
  else arrive();
}

const stateOf = ({ world, traveller, welcome }: Place) => ({
  view: 'cosmere',
  world,
  traveller: traveller?.character,
  welcome,
});

/** Travels to a world, or back to where all of them can be seen. Every place is a step of the history. */
function goTo(place: Place) {
  if (!space || byId('cosmere').hidden) return;
  if (space.world === place.world && space.traveller === place.traveller && space.welcome === place.welcome)
    return;
  // Going from planet to planet is one step: Back returns to all of them.
  if (space.world && place.world) history.replaceState(stateOf(place), '');
  else history.pushState(stateOf(place), '');
  space = place;
  arrange();
}

/** The place among the worlds written in the history. */
const placeNow = (): Place => ({
  world: history.state?.world,
  traveller: atlas.travellers.find((t) => t.character === history.state?.traveller),
  welcome: history.state?.welcome,
});

function touchWorld(world: string | undefined) {
  if (!world && space?.welcome) return;
  // Touching the empty space leaves a world, but does not lose the person being followed.
  if (world || !space?.traveller) goTo({ world });
}

/** Falls from space into the sky of a saga. */
function descend(id: string, page?: 'home', star?: Star) {
  const { world } = atlas.sagas.find((s) => s.id === id)!;
  mark(page ?? (bookRead(reading, id) ? 'sky' : 'home'));
  cosmere.hide();
  const arrive = () => {
    leaveSpace();
    openSaga(id, page);
    if (star) select(star);
  };
  if (observatory) observatory.descend(world, arrive);
  else arrive();
}

/* Home, sky and space are steps of the browser history, so its Back button works too. */

type Page = 'home' | 'sky' | 'cosmere';
const tabs: Record<Page, HTMLElement> = {
  home: byId('to-sagas'),
  sky: byId('to-sky'),
  cosmere: byId('to-worlds'),
};
/** Shows which place the reader is in. */
function mark(page: Page) {
  for (const [name, tab] of Object.entries(tabs)) {
    if (name === page) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
}

const step = (view: Page) => {
  mark(view);
  if (history.state?.view === view) return;
  if (history.state?.view) history.pushState({ view }, '');
  else history.replaceState({ view }, '');
};

/** An open panel is a step too: on a phone, Back closes it. */
function opened(open: boolean) {
  const now = history.state;
  if (now?.view !== 'sky' || (now.open ?? false) === open) return;
  if (open && now.open === undefined) history.pushState({ view: 'sky', open }, '');
  else history.replaceState({ view: 'sky', open }, '');
}

function home() {
  waiting?.();
  close();
  say('');
  step('home');
  drawHome();
  render();
}

function drawHome(way?: 1 | -1) {
  const { sagas, worlds } = atlas;
  const index = sagas.indexOf(saga);
  showHome(
    {
      saga,
      world: worlds.find((w) => w.id === saga.world)!.name,
      current: bookRead(reading, saga.id),
      index,
      total: sagas.length,
    },
    {
      async choose(picked) {
        const before = bookRead(reading, saga.id);
        const book = picked === before ? picked : await askBook(picked);
        if (book === undefined) return;
        const change = book !== before;
        reading[saga.id] = book;
        saveReading(reading);
        waiting?.();
        if (change) observatory?.setMood(moodOf(book));
        enter(change ? 3.2 : 1.8);
      },
      turn: (to) => turnTo(sagas[(index + to + sagas.length) % sagas.length]!.id, to),
      list: chooseSaga,
      drag: (dx, seconds) => observatory?.rig.drag(dx * 0.35, 0, seconds),
    },
    way,
  );
}

function enter(duration: number) {
  waiting?.();
  step('sky');
  hideHome();
  drawBooks(saga, bookRead(reading, saga.id), readUpTo);
  settle();
  render('reveal');
  compose(duration);
  say('');
  if (observatory && firstSky()) {
    const touch = matchMedia('(pointer: coarse)').matches;
    say(
      touch
        ? 'Touch a star. Two fingers move and zoom.'
        : 'Click a star to meet somebody. Drag to turn, scroll to zoom.',
      7,
    );
  }
}

addEventListener('popstate', () => {
  for (const dialog of document.querySelectorAll('dialog')) dialog.close();
  const view = history.state?.view;
  const inSky = !space && !isHome();
  if (inSky && view === 'sky') {
    const start = path && visited.at(-1);
    if (start) select(start, true);
    else if (focus || path) {
      visited = [];
      focus = undefined;
      path = undefined;
      closePanel();
      render();
      settle();
      compose(1.2);
    }
    // The panel was already closed: this step has nothing more to undo.
    else history.back();
  } else if (view === 'cosmere') {
    if (!space || byId('cosmere').hidden) return explore(placeNow());
    space = placeNow();
    arrange();
  } else if (space) descend(saga.id, view === 'home' ? 'home' : undefined);
  else if (view === 'sky' && bookRead(reading, saga.id)) enter(1.8);
  else home();
});

/* Tools */

const legend = makeLegend(muted, () => render(), settle);
if (innerWidth >= 1100) byId('open-legend').click();
makeSheet(close, settle);

for (const shut of document.querySelectorAll('dialog .close')) shut.append(closeIcon());
lightDismiss(byId<HTMLDialogElement>('about'));
byId('open-about').addEventListener('click', () => byId<HTMLDialogElement>('about').showModal());
// The name of the site leads back to its opening page, as on any other.
byId('go-home').addEventListener('click', () => {
  if (space) goTo({ welcome: true });
  else explore({ welcome: true });
});
byId('pick-saga').addEventListener('click', chooseSaga);
tabs.home.addEventListener('click', () => (space ? descend(saga.id, 'home') : home()));
tabs.sky.addEventListener('click', () => {
  if (!bookRead(reading, saga.id)) {
    if (space) return descend(saga.id, 'home');
    say('Say how far you have read, and the sky opens', 4);
    return askAgain();
  }
  if (space) descend(saga.id);
  else if (isHome()) enter(1.8);
  else if (focus || path) close();
  else compose(1.2);
});
tabs.cosmere.addEventListener('click', () => (space ? goTo({}) : explore()));
const searchAll = () => {
  tracing = undefined;
  say('');
  openSearch('Find a character', whole.stars, reading, saga, visit);
};
byId('open-search').addEventListener('click', searchAll);

byId('closer').addEventListener('click', () => observatory?.rig.zoom(0.7, undefined, 0.45));
byId('farther').addEventListener('click', () => observatory?.rig.zoom(1.4, undefined, 0.45));
byId('show-all').addEventListener('click', () => {
  observatory?.frameStars(knownStars(), 1.2);
});

addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape' && observatory?.hurry()) return;
  if (e.key === '/') {
    e.preventDefault();
    return searchAll();
  }
  if (isHome()) {
    const way = { ArrowLeft: -1, ArrowRight: 1 }[e.key] as 1 | -1 | undefined;
    const at = atlas.sagas.indexOf(saga) + (way ?? 0);
    if (way) turnTo(atlas.sagas[(at + atlas.sagas.length) % atlas.sagas.length]!.id, way);
    return;
  }
  if (space) {
    const way = { ArrowLeft: -1, ArrowRight: 1 }[e.key] as 1 | -1 | undefined;
    const typing = e.target instanceof HTMLSelectElement || e.target === canvas;
    if (way && space.world && !typing) return goTo({ world: besides(space.world, way) });
    if (e.key !== 'Escape' || byId('cosmere').hidden) return;
    if (space.welcome) return;
    if (space.world || space.traveller) goTo({});
    else descend(saga.id);
    return;
  }
  if (e.key === 'Escape') {
    if (focus || path || tracing) close();
    else if (legend.isOpen() && innerWidth < 1100) legend.close();
  }
});
canvas.addEventListener('keydown', (e) => {
  const turn: Record<string, [number, number]> = {
    ArrowLeft: [40, 0],
    ArrowRight: [-40, 0],
    ArrowUp: [0, 30],
    ArrowDown: [0, -30],
  };
  const way = turn[e.key];
  if (way) {
    e.preventDefault();
    if (e.shiftKey && !space) observatory?.rig.pan(...way);
    else observatory?.pilot.drag(...way, 1);
  } else if (e.key === '+' || e.key === '=') observatory?.pilot.zoom(0.8, undefined, 0.25);
  else if (e.key === '-') observatory?.pilot.zoom(1.25, undefined, 0.25);
  else if (e.key === '0' && !space) observatory?.frameStars(knownStars(), 1.2);
});
addEventListener('resize', () => {
  if (space) survey(0.6);
  else if (isHome()) outline();
  else {
    settle();
    render();
  }
});

// After a reload no panel is open, whatever the history says.
if (history.state?.open) history.replaceState({ view: 'sky' }, '');
if (observatory && !saved && history.state?.view !== 'home') welcome(observatory);
else openSaga(saga.id);
