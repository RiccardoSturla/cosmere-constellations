import { KINDS } from '../atlas/kinds';
import type { BondKind } from '../atlas/types';
import { button, byId, el, orbitIcon, svg, swatch } from './dom';

const legend = byId('legend');
const toggle = byId('open-legend');

/** The key to the lines, which is also a filter. */
export function makeLegend(muted: Set<BondKind>, onChange: () => void, onResize: () => void) {
  const kinds = Object.keys(KINDS) as BondKind[];
  const dead = svg('0 0 24 24', ['circle', { cx: 12, cy: 12, r: 5, fill: 'none', stroke: 'currentColor' }]);
  dead.classList.add('ember');
  legend.replaceChildren(
    ...kinds.map((kind) => {
      const item = button(
        'kind-toggle',
        () => {
          if (!muted.delete(kind)) muted.add(kind);
          item.setAttribute('aria-pressed', String(!muted.has(kind)));
          onChange();
        },
        swatch(kind),
        KINDS[kind].name,
      );
      item.setAttribute('aria-pressed', 'true');
      return item;
    }),
    el('p', 'fallen', dead, 'A hollow star has died'),
    el('p', 'fallen', orbitIcon(), 'Known on other worlds'),
  );
  const set = (open: boolean) => {
    legend.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    onResize();
  };
  toggle.addEventListener('click', () => set(legend.hidden));
  return { close: () => set(false), isOpen: () => !legend.hidden };
}
