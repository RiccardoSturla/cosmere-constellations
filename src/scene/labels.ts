import * as THREE from 'three';
import type { Star } from '../atlas/graph';
import type { Point } from '../atlas/layout';
import type { Group } from '../atlas/types';
import type { View } from '../view';

interface Label {
  element: HTMLElement;
  /** Empty while the reader must not know it: nothing secret is ever written in the page. */
  text: string;
  width: number;
  x: number;
  y: number;
  /** How far the text is moved sideways to stay on the screen. */
  shift: number;
  depth: number;
  visible: boolean;
}

interface NameLabel extends Label {
  star: Star;
  place: THREE.Vector3;
  weight: number;
  main: boolean;
  above: boolean;
}

interface GroupLabel extends Label {
  group: Group;
  place: THREE.Vector3;
  members: number;
}

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
  /** A group of buttons over the sky: no name goes under it. */
  block?: { left: number; top: number; right: number; bottom: number } | undefined;
}

/** Closer than this, every name of a crowded sky has a place again. */
const NEAR = 150;

/** Names in HTML over the canvas. The important ones win when two would overlap. */
export class Labels {
  readonly names: NameLabel[];
  private readonly groups: GroupLabel[];
  private countdown = 0;
  private calm = true;
  private crowded = false;
  private readonly projected = new THREE.Vector3();

  constructor(
    private readonly host: HTMLElement,
    stars: Star[],
    private readonly places: Map<string, Point>,
  ) {
    host.replaceChildren();
    const label = (className: string): Label => {
      const element = document.createElement('span');
      element.className = className;
      host.append(element);
      return { element, text: '', width: 0, x: 0, y: 0, shift: 0, depth: 0, visible: false };
    };
    this.names = stars.map((star) => ({
      ...label('name'),
      star,
      weight: star.weight,
      main: false,
      place: new THREE.Vector3(...places.get(star.key)!),
      above: false,
    }));
    this.groups = [...new Set(stars.map((s) => s.group))].map((group) => {
      const made = { ...label('region'), group, place: new THREE.Vector3(), members: 0 };
      made.element.style.color = group.color;
      return made;
    });
  }

  setView(view: View) {
    for (const name of this.names) {
      const { name: text, travels, weight, main } = view.stars.get(name.star)!;
      const { classList } = name.element;
      name.main = main;
      if (name.text === text && name.weight === weight && classList.contains('travels') === travels) continue;
      name.weight = weight;
      this.write(name, text);
      classList.toggle('major', weight > 7);
      classList.toggle('travels', travels);
    }
    for (const label of this.groups) {
      const members = this.names.filter((n) => n.star.group === label.group && view.stars.get(n.star)!.known);
      label.members = members.length;
      this.write(label, members.length > 1 ? label.group.name : '');
      if (!members.length) continue;
      const places = members.map((m) => this.places.get(m.star.key)!);
      const middle = (axis: 0 | 2) => places.reduce((sum, p) => sum + p[axis], 0) / places.length;
      label.place.set(middle(0), Math.max(...places.map((p) => p[1])) + 7, middle(2));
    }
    this.crowded = view.crowded;
    this.calm = [...view.stars.values()].every((s) => s.lit);
    this.countdown = 0;
  }

  private write(label: Label, text: string) {
    label.text = text;
    label.element.textContent = text;
    label.width = 0;
  }

  /** Text widths change once the web fonts are loaded. */
  measureAgain() {
    for (const label of [...this.names, ...this.groups]) label.width = 0;
    this.countdown = 0;
  }

  update(
    camera: THREE.PerspectiveCamera,
    width: number,
    height: number,
    insets: Insets,
    seen: (index: number) => boolean,
    delta: number,
  ) {
    for (const label of [...this.names, ...this.groups]) {
      const p = this.projected.copy(label.place).applyMatrix4(camera.matrixWorldInverse);
      label.depth = -p.z;
      p.applyMatrix4(camera.projectionMatrix);
      label.x = ((p.x + 1) / 2) * width;
      label.y = ((1 - p.y) / 2) * height;
      if (!label.text) continue;
      label.width ||= label.element.offsetWidth;
      // The main names stay whole at the sides of the screen, a little away from their star.
      const right = width - insets.right;
      label.shift = 0;
      if ('star' in label && label.main && label.x > insets.left && label.x < right) {
        const half = label.width / 2 + 8;
        label.shift = Math.max(insets.left + half, Math.min(right - half, label.x)) - label.x;
      }
      const drop = 'star' in label ? this.offset(label) : 0;
      label.element.style.transform = `translate(${label.x + label.shift - label.width / 2}px, ${label.y + drop}px)`;
    }
    this.countdown -= delta;
    if (this.countdown > 0) return;
    this.countdown = 0.16;

    type Box = [number, number, number, number];
    const taken: Box[] = [];
    const stars: Box[] = [];
    const fits = (x: number, y: number, w: number, h: number, overStars = false) => {
      if (x < insets.left + 4 || x + w > width - insets.right - 4) return false;
      if (y < insets.top || y + h > height - insets.bottom) return false;
      const { block } = insets;
      if (block && x < block.right && x + w > block.left && y < block.bottom && y + h > block.top)
        return false;
      const hits = ([a, b, c, d]: Box) => x < a + c + 6 && x + w + 6 > a && y < b + d + 1 && y + h + 1 > b;
      if (taken.some(hits) || (!overStars && stars.some(hits))) return false;
      taken.push([x, y, w, h]);
      return true;
    };
    // No name may cover an important star, except those of the main characters: they are always worth reading.
    const closest = Math.min(...this.names.filter((n) => n.main).map((n) => n.depth));
    const few = this.crowded && closest > NEAR;
    this.names.forEach((n, i) => {
      if (seen(i) && (few ? n.main : n.weight > 5)) stars.push([n.x - 4, n.y - 4, 8, 8]);
    });
    const order = this.names.map((name, i) => ({ name, i })).sort((a, b) => b.name.weight - a.name.weight);
    for (const { name, i } of order) {
      let visible = name.text !== '' && seen(i) && name.depth > 0 && (!few || name.main);
      if (visible) {
        const tryPlace = () =>
          fits(
            name.x + name.shift - name.width / 2,
            name.y + this.offset(name),
            name.width,
            20,
            name.weight > 8,
          );
        visible = tryPlace();
        if (!visible) {
          name.above = !name.above;
          visible = tryPlace();
          if (!visible) name.above = false;
        }
      }
      this.toggle(name, visible);
    }
    for (const g of this.groups) {
      this.toggle(g, this.calm && g.members > 1 && g.depth > 0 && fits(g.x - g.width / 2, g.y, g.width, 26));
    }
  }

  private toggle(label: Label, visible: boolean) {
    if (label.visible === visible) return;
    label.visible = visible;
    label.element.classList.toggle('shown', visible);
  }

  private offset(name: NameLabel) {
    const gap = Math.min(28, 9 + (name.weight * 170) / Math.max(name.depth, 1));
    return name.above ? -gap - 20 : gap;
  }

  dispose() {
    this.host.replaceChildren();
  }
}
