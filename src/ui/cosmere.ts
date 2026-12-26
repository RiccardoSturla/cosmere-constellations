import type { Atlas, Reading, World } from '../atlas/types';
import { button, byId, el } from './dom';

interface Actions {
  /** Travels to a world, or back to all of them. */
  visit: (world?: string) => void;
  enter: (saga: string) => void;
  back: () => void;
}

const host = byId('cosmere');

/** The page over the space between the worlds: their names, and the sagas of the one in front. */
export function makeCosmere(atlas: Atlas, { visit, enter, back }: Actions) {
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
        !charted(world) && el('span', 'what', 'Not charted yet'),
      );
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
  const show = (...content: Node[]) => {
    page.replaceChildren(...content);
    host.hidden = false;
    page.querySelector('h1')!.focus({ preventScroll: true });
  };

  return {
    names,
    page,
    showAll(joined: boolean) {
      host.classList.remove('close-up');
      show(
        heading('The Cosmere'),
        el(
          'p',
          'lead',
          joined
            ? 'Choose a world. A dashed line joins two that share someone you know.'
            : 'Every saga has its own sky, above one of these worlds. Choose where to go.',
        ),
        button('enter', back, 'Back to the sky'),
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
              const read = reading[saga.id] ?? 0;
              const progress = read ? `${read} of ${saga.books.length} books finished` : 'Not started';
              return button('choice', () => enter(saga.id), saga.title, el('span', 'what', progress));
            }),
          ...atlas.planned
            .filter((s) => s.world === id)
            .map((saga) => el('p', 'choice', saga.title, el('span', 'what', 'Not charted yet'))),
        ),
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
