import '@fontsource/goudy-bookletter-1911/400.css';
import '@fontsource-variable/alegreya/wght.css';
import '@fontsource-variable/alegreya/wght-italic.css';
import './styles.css';
import { atlas } from './atlas/atlas';
import {
  bookRead,
  buildGraph,
  findPath,
  type Graph,
  isKnown,
  linksOf,
  nameOf,
  otherEnd,
  type Star,
  type Step,
  sagaGraph,
  stageOf,
} from './atlas/graph';
import { roams, routes, trail, travellerAt, worldsOf } from './atlas/travellers';
import type { BondKind, Saga, Sighting, Traveller } from './atlas/types';
import { lastSaga, loadReading, rememberSaga, saveReading } from './reading';
import { Cosmos } from './scene/cosmos';
import { Observatory } from './scene/observatory';
import { drawBooks } from './ui/books';
import { makeCosmere } from './ui/cosmere';
import { byId, closeIcon, lightDismiss } from './ui/dom';
import { hideHome, isHome, pickSaga, showHome } from './ui/home';
import { makeLegend } from './ui/legend';
import { closePanel, makeSheet, type Neighbour, showPath, showStar } from './ui/panel';
import { openSearch } from './ui/search';
import { look } from './view';

const whole = buildGraph(atlas);
const saved = loadReading(atlas);
const reading = saved ?? {};
/** The furthest book the reader agreed to see, so going back and forth asks only once. */
const agreed = { ...reading };
const muted = new Set<BondKind>();

const last = lastSaga();
let saga: Saga =
  atlas.sagas.find((s) => s.id === last) ?? atlas.sagas.find((s) => reading[s.id]) ?? atlas.sagas[0]!;
let sky: Graph = sagaGraph(whole, saga.id);
let focus: Star | undefined;
let path: Step[] | undefined;
/** The start of a path that waits for its other end. */
let tracing: Star | undefined;
/** Set while the reader is among the worlds, with the one in front or the person being followed. */
let space: Place | undefined;
interface Place {
  world?: string | undefined;
  traveller?: Traveller | undefined;
}

const canvas = byId<HTMLCanvasElement>('sky');
const panel = byId('panel');
const cosmos = new Cosmos(atlas);
const cosmere = makeCosmere(atlas, {
  visit: (world) => goTo({ world }),
  enter: (id) => descend(id),
  back: () => descend(saga.id),
  follow,
  meet,
  finished,
});
cosmos.names = cosmere.names;
let observatory: Observatory | undefined;
try {
  observatory = new Observatory(canvas, byId('names'), cosmos, touch, touchWorld, () => {
    render();
    settle();
    compose();
  });
} catch {
  document.body.classList.add('no-sky');
}

const knownStars = () => sky.stars.filter((s) => isKnown(s, reading));

let hush = 0;
function say(text: string, seconds = 0) {
  const status = byId('status');
  clearTimeout(hush);
  if (text) status.textContent = text;
  status.classList.toggle('shown', text !== '');
  if (seconds) hush = window.setTimeout(() => status.classList.remove('shown'), seconds * 1000);
}

function render(event?: 'reveal' | 'trace') {
  const travellers = new Set(
    sky.stars.filter((s) => isKnown(s, reading) && travellerAt(atlas, saga.id, s.character, reading)),
  );
  observatory?.show(look(sky, reading, { focus, path, muted, travellers, asleep: isHome() }), event);
}

/** Tells the sky which part of the screen is free. */
function settle() {
  const top = byId('top').offsetHeight + 8;
  const bottom = byId('foot').offsetHeight + 4;
  document.documentElement.style.setProperty('--foot', `${bottom}px`);
  const key = byId('legend');
  const side = panel.hidden ? undefined : panel.getBoundingClientRect();
  const wide = innerWidth >= 760;
  observatory?.setInsets({
    top,
    left: wide && !key.hidden ? key.getBoundingClientRect().right + 8 : 0,
    right: side && wide ? innerWidth - side.left : 0,
    bottom: bottom + (side && !wide ? panel.offsetHeight : 0),
  });
}

/** Points the camera at the world in front, or at all of them. */
function survey(duration?: number) {
  const wide = innerWidth >= 760;
  const page = cosmere.page.getBoundingClientRect();
  const insets = {
    top: byId('top').offsetHeight + 8,
    left: 0,
    right: 0,
    bottom: byId('foot').offsetHeight + 4,
  };
  if (!wide) insets.bottom = innerHeight - page.top;
  else if (space?.world || space?.traveller) insets.left = page.right;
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

function select(star: Star) {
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
  if (path) return showPath(path, reading, actions);
  if (!focus) return closePanel();
  const star = focus;
  const near = linksOf(sky, star, reading).map((link): Neighbour => {
    const { kind, text } = stageOf(link, reading)!;
    return { star: otherEnd(link, star), kind, text };
  });
  const traveller = travellerAt(atlas, saga.id, star.character, reading);
  const titles = new Map([...atlas.sagas, ...atlas.planned].map((s) => [s.id, s.title]));
  const sightings = traveller
    ? trail(traveller, reading)
        .filter((s) => s.saga !== saga.id)
        .map((s) => ({ ...s, title: titles.get(s.saga)! }))
    : [];
  const elsewhere = traveller && { traveller, sightings, roams: roams(atlas, traveller, reading) };
  showStar(star, reading, near, elsewhere, actions);
}

/** Goes to a star, even one that shines in another saga. */
function visit(star: Star) {
  if (space) return descend(star.saga.id, undefined, star);
  if (star.saga === saga) return select(star);
  const arrive = () => {
    leaveSpace();
    openSaga(star.saga.id);
    select(star);
  };
  if (!observatory) return arrive();
  const from = saga.world;
  close();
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

const moodOf = (book: number) => saga.books[Math.max(1, book) - 1]!.mood;

function confirmBook(title: string): Promise<boolean> {
  const dialog = byId<HTMLDialogElement>('confirm');
  byId('confirm-title').textContent = `Finished ${title}?`;
  byId('confirm-text').textContent = 'The sky will show who dies, who lies and how it ends.';
  dialog.returnValue = 'no';
  dialog.showModal();
  return new Promise((resolve) => {
    dialog.addEventListener('close', () => resolve(dialog.returnValue === 'yes'), { once: true });
  });
}

async function readUpTo(book: number) {
  const before = bookRead(reading, saga.id);
  if (book === before) return;
  if (book > bookRead(agreed, saga.id)) {
    if (!(await confirmBook(saga.books[book - 1]!.title))) return;
    agreed[saga.id] = book;
  }
  const count = () => ({
    stars: knownStars().length,
    links: sky.links.filter((l) => stageOf(l, reading)).length,
  });
  const old = count();
  reading[saga.id] = book;
  saveReading(reading);
  const now = count();
  path = undefined;
  tracing = undefined;
  if (focus && !isKnown(focus, reading)) focus = undefined;
  drawBooks(saga, book, readUpTo);
  drawPanel();
  observatory?.setMood(moodOf(book));
  render('reveal');
  settle();
  compose();
  say(
    book > before
      ? `${now.stars - old.stars} new stars, ${now.links - old.links} new bonds`
      : `Back to the end of ${saga.books[book - 1]!.title}`,
    3.5,
  );
}

/* Sagas */

/** Opens the sky of a saga, or its home page when there is nothing to show yet. */
function openSaga(id: string, page?: 'home') {
  saga = atlas.sagas.find((s) => s.id === id)!;
  sky = sagaGraph(whole, id);
  focus = undefined;
  path = undefined;
  tracing = undefined;
  closePanel();
  say('');
  byId('saga-title').textContent = saga.title;
  document.documentElement.dataset.world = saga.world;
  document.documentElement.dataset.saga = saga.id;
  rememberSaga(id);
  observatory?.open(saga, sky, moodOf(bookRead(reading, id)));
  render();
  if (bookRead(reading, id) && page !== 'home') enter(3.2);
  else home();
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
  const { world, traveller } = space!;
  const sightings = traveller && trail(traveller, reading);
  cosmos.setTrail(sightings && worldsOf(atlas, sightings));
  if (world) cosmere.showWorld(world, reading);
  else if (sightings) cosmere.showTraveller(traveller, sightings);
  else cosmere.showAll(knownTravellers());
  survey(duration);
}

/** The reader finished a book of a saga, on the page of its world: somebody may be recognised. */
function finished(id: string, book: number) {
  const before = knownTravellers();
  if (book) reading[id] = book;
  else delete reading[id];
  agreed[id] = Math.max(book, bookRead(agreed, id));
  saveReading(reading);
  cosmos.setRoutes(routes(atlas, reading));
  const fresh = knownTravellers().filter((t) => !before.includes(t));
  if (fresh.length) say(`You can now follow ${fresh.map((t) => t.name).join(', ')}`, 4);
}

/** Rises from the sky until every world can be seen, or goes on to one place among them. */
function explore(place: Place = {}) {
  step('cosmere');
  close();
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

/** Travels to a world, or back to where all of them can be seen. */
function goTo(place: Place) {
  if (!space || byId('cosmere').hidden) return;
  if (space.world === place.world && space.traveller === place.traveller) return;
  space = place;
  arrange();
}

function touchWorld(world: string | undefined) {
  // Touching the empty space leaves a world, but does not lose the person being followed.
  if (world || !space?.traveller) goTo({ world });
}

/** Falls from space into the sky of a saga. */
function descend(id: string, page?: 'home', star?: Star) {
  const { world } = atlas.sagas.find((s) => s.id === id)!;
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

const step = (view: 'home' | 'sky' | 'cosmere') => {
  if (history.state?.view === view) return;
  if (history.state?.view) history.pushState({ view }, '');
  else history.replaceState({ view }, '');
};

function home() {
  step('home');
  close();
  observatory?.rig.fly({ yaw: 0.5, pitch: 0.12, distance: 440 }, 1.8);
  showHome(
    saga,
    bookRead(reading, saga.id),
    saved === undefined && !Object.keys(reading).length,
    (book) => {
      const change = book !== bookRead(reading, saga.id);
      reading[saga.id] = book;
      agreed[saga.id] = Math.max(book, bookRead(agreed, saga.id));
      saveReading(reading);
      if (change) observatory?.setMood(moodOf(book));
      enter(change ? 3.2 : 1.8);
    },
    () => pickSaga(atlas, saga, reading, (id) => descend(id, 'home')),
    () => explore(),
  );
  render();
}

function enter(duration: number) {
  step('sky');
  hideHome();
  drawBooks(saga, bookRead(reading, saga.id), readUpTo);
  settle();
  render('reveal');
  compose(duration);
}

addEventListener('popstate', () => {
  for (const dialog of document.querySelectorAll('dialog')) dialog.close();
  const view = history.state?.view;
  if (view === 'cosmere') explore();
  else if (space) descend(saga.id, view === 'home' ? 'home' : undefined);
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
byId('go-home').addEventListener('click', () => (space ? descend(saga.id, 'home') : home()));
byId('open-cosmere').addEventListener('click', () => explore());
const searchAll = () => {
  tracing = undefined;
  say('');
  openSearch('Find a character', sky.stars, reading, select);
};
byId('open-search').addEventListener('click', searchAll);

addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]') || isHome()) return;
  if (space) {
    if (e.key !== 'Escape' || byId('cosmere').hidden) return;
    if (space.world || space.traveller) goTo({});
    else descend(saga.id);
    return;
  }
  if (e.key === '/') {
    e.preventDefault();
    searchAll();
  } else if (e.key === 'Escape') {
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
    observatory?.pilot.drag(...way, 1);
  } else if (e.key === '+' || e.key === '=') observatory?.pilot.zoom(0.85);
  else if (e.key === '-') observatory?.pilot.zoom(1.18);
});
addEventListener('resize', () => {
  if (space) survey(0.6);
  else settle();
});

if (!observatory) say('This browser cannot draw the sky, but the search still lists every character.');
openSaga(saga.id);
