import { KINDS } from '../atlas/kinds';
import type { BondKind } from '../atlas/types';

export const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

/** A phone on its side: wide, but very low. */
export const isLow = () => matchMedia('(min-width: 600px) and (max-height: 520px)').matches;

/** There is room for a card beside the sky, instead of a sheet over it. */
export const isWide = () => innerWidth >= 760 || isLow();

type Child = Node | string | undefined | false;

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.append(...children.filter((c): c is Node | string => c !== undefined && c !== false));
  return element;
}

export function button(className: string, onClick: () => void, ...children: Child[]) {
  const element = el('button', className, ...children);
  element.type = 'button';
  element.addEventListener('click', onClick);
  return element;
}

export function svg(viewBox: string, ...shapes: [string, Record<string, string | number>][]) {
  const space = 'http://www.w3.org/2000/svg';
  const root = document.createElementNS(space, 'svg');
  root.setAttribute('viewBox', viewBox);
  root.setAttribute('aria-hidden', 'true');
  for (const [tag, attributes] of shapes) {
    const shape = document.createElementNS(space, tag);
    for (const [name, value] of Object.entries(attributes)) shape.setAttribute(name, String(value));
    root.append(shape);
  }
  return root;
}

/** The line of a bond, drawn as it looks in the sky. */
export function swatch(kind: BondKind) {
  const { color, swatch: line } = KINDS[kind];
  const icon = svg('0 0 24 10', [
    'path',
    {
      d: line.d,
      stroke: color,
      'stroke-width': line.width ?? 1.6,
      'stroke-dasharray': line.dash ?? 'none',
      'stroke-linecap': line.width ? 'round' : 'butt',
      fill: 'none',
    },
  ]);
  icon.classList.add('swatch');
  return icon;
}

/** A star on its way around a world: it marks people who are known on more than one. */
export const orbitIcon = () => {
  const icon = svg(
    '0 0 24 10',
    ['ellipse', { cx: 12, cy: 5, rx: 10, ry: 3.8, 'stroke-width': 1 }],
    ['circle', { cx: 19.5, cy: 2.8, r: 1.7, fill: 'currentColor', stroke: 'none' }],
  );
  icon.classList.add('swatch');
  return icon;
};

export const chevron = (way: 'left' | 'right' | 'down') =>
  svg('0 0 24 24', [
    'path',
    { d: { left: 'M14.5 6l-6 6 6 6', right: 'M9.5 6l6 6-6 6', down: 'M6 9.5l6 6 6-6' }[way] },
  ]);

export const closeIcon = () => svg('0 0 24 24', ['path', { d: 'M6 6l12 12M18 6L6 18' }]);

/** Closes a dialog when its backdrop is touched. */
export function lightDismiss(dialog: HTMLDialogElement) {
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}
