import type { Atlas, PlannedSaga, Reading, Saga, Sighting, Traveller, World } from '../atlas/types';
import { button, byId, el } from './dom';
import { openPicker, pickRow } from './home';
import { sightingRow } from './panel';

interface Actions {
  /** Travels to a world, or back to all of them. */
  visit: (world?: string) => void;
  enter: (saga: string) => void;
  /** Lists the sagas of every world. */
  choose: () => void;
  /** The mouse or the keyboard is on a world, before choosing it. */
  point: (world?: string) => void;
  follow: (traveller: Traveller) => void;
  meet: (traveller: Traveller, sighting: Sighting) => void;
  /** The reader says how many books of a saga they have finished. */
  finished: (saga: string, book: number) => void;
}

const host = byId('cosmere');
const UNCHARTED = 'Not charted yet';

/** The page over the space between the worlds: their names, and the sagas of the one in front. */
export function makeCosmere(atlas: Atlas, { visit, enter, choose, point, follow, meet, finished }: Actions) {
  const charted = (world: World) => atlas.sagas.some((s) => s.world === world.id);
  const names = new Map<string, HTMLElement>();
  const list = el(
    'ul',
    'worlds',
    ...atlas.worlds.map((world) => {
      const name = button(
        'world',
        () => visit(world.id),
        el('span', 'who', world.name),
        el('span', 'what', charted(world) ? '' : UNCHARTED),
        // Many readers know the books, and not the name of their world.
        el(
          'span',
          'sagas',
          ...atlas.sagas.filter((s) => s.world === world.id).map((s) => el('span', '', s.title)),
        ),
      );
      name.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && point(world.id));
      name.addEventListener('pointerleave', () => point());
      name.addEventListener('focus', () => name.matches(':focus-visible') && point(world.id));
      name.addEventListener('blur', () => point());
      const item = el('li', '', name);
      names.set(world.id, item);
      return item;
    }),
  );
  const page = el('div', 'page');
  host.append(page, list);

  const heading = (title: string) => {
    const h1 = el('h1', '', title);
    h1.tabIndex = -1;
    return h1;
  };
  /** Under each planet: who the traveller was there, or that nobody has drawn its sky. */
  const caption = (roles?: Map<string, string[]>) => {
    for (const world of atlas.worlds) {
      const [first, ...others] = new Set(roles?.get(world.id) ?? []);
      const more = others.length ? ` +${others.length}` : '';
      names.get(world.id)!.classList.toggle('aside-world', roles !== undefined && !first);
      names.get(world.id)!.classList.toggle('told', first !== undefined);
      names.get(world.id)!.querySelector('.what')!.textContent = first
        ? first + more
        : roles || charted(world)
          ? ''
          : UNCHARTED;
    }
  };
  const progress = ({ id, title }: Saga | PlannedSaga, books: string[], reading: Reading) => {
    const select = el(
      'select',
      '',
      new Option('Not read yet', '0'),
      ...books.flatMap((name, i) => {
        const book = books.length === 1 ? '' : ` ${name}`;
        return [
          new Option(book ? `Reading${book}` : 'Reading it', String(i + 0.5)),
          new Option(`Finished${book}`, String(i + 1)),
        ];
      }),
    );
    select.value = String(reading[id] ?? 0);
    select.setAttribute('aria-label', `${title}, how far you have read`);
    select.addEventListener('change', () => finished(id, Number(select.value)));
    return select;
  };
  const show = (...content: (Node | false)[]) => {
    page.replaceChildren(...content.filter((c) => c !== false));
    host.hidden = false;
    page.querySelector('h1')!.focus({ preventScroll: true });
  };

  return {
    names,
    page,
    /** The whole chart. A first visit starts here, and it looks the same whenever the reader comes back. */
    showAll(known: Traveller[]) {
      host.classList.remove('close-up', 'following');
      host.classList.add('chart');
      caption();
      const people = () =>
        openPicker(
          'Follow a traveller',
          known.map((t) => pickRow(t.name, '', () => follow(t))),
        );
      show(
        heading('Cosmere Constellations'),
        el(
          'p',
          'lead',
          'Every character is a star, and every bond a line. You only see what you have already read.',
        ),
        el(
          'div',
          'start',
          button('primary go', choose, 'Choose your saga'),
          known.length > 0 && button('tool people', people, 'Follow a traveller'),
          el('span', 'hint', 'or touch a world'),
        ),
      );
    },
    showTraveller(traveller: Traveller, sightings: Sighting[]) {
      const sagas = new Map([...atlas.sagas, ...atlas.planned].map((s) => [s.id, s]));
      const roles = new Map<string, string[]>();
      for (const { saga, as } of sightings) {
        const { world } = sagas.get(saga)!;
        roles.set(world, [...(roles.get(world) ?? []), as]);
      }
      host.classList.remove('close-up', 'chart');
      host.classList.add('following');
      caption(roles);
      show(
        heading(traveller.name),
        el('p', 'lead', `Met in ${new Set(sightings.map((s) => s.saga)).size} of the sagas you know.`),
        el(
          'div',
          'sightings',
          ...sightings.map((s) => sightingRow(s, sagas.get(s.saga)!.title, () => meet(traveller, s))),
        ),
        button('enter', () => visit(), 'All worlds'),
      );
    },
    showWorld(id: string, reading: Reading) {
      const at = atlas.worlds.findIndex((w) => w.id === id);
      const world = atlas.worlds[at]!;
      const beside = (step: number) => {
        const next = atlas.worlds[(at + step + atlas.worlds.length) % atlas.worlds.length]!;
        const way = button('enter', () => visit(next.id), next.name);
        way.setAttribute('aria-label', `${step < 0 ? 'Previous' : 'Next'} world: ${next.name}`);
        way.classList.add(step < 0 ? 'previous' : 'next');
        return way;
      };
      host.classList.remove('following', 'chart');
      host.classList.add('close-up');
      show(
        heading(world.name),
        el('p', 'lead', world.premise),
        el(
          'div',
          'choices',
          ...atlas.sagas
            .filter((s) => s.world === id)
            .map((saga) => {
              const titles = saga.books.map((b) => b.title);
              const open = button('open', () => enter(saga.id), saga.title);
              return el('div', 'choice', open, progress(saga, titles, reading));
            }),
          ...atlas.planned
            .filter((s) => s.world === id)
            .map((saga) => el('div', 'choice', saga.title, progress(saga, saga.books, reading))),
        ),
        el('p', 'note', 'Touch a title to see its sky. Your books also tell who has been here.'),
        el(
          'nav',
          'beside',
          beside(-1),
          button('enter', () => visit(), 'All worlds'),
          beside(1),
        ),
      );
    },
    hide() {
      host.hidden = true;
    },
  };
}
