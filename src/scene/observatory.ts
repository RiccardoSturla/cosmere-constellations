import * as THREE from 'three';
import type { Graph, Star } from '../atlas/graph';
import { layout, type Point } from '../atlas/layout';
import type { Saga, SkyMood } from '../atlas/types';
import type { View } from '../view';
import { Backdrop } from './backdrop';
import { BondLines } from './bond-lines';
import { type Insets, Labels } from './labels';
import { Rig } from './rig';
import { reducedMotion, shared } from './shared';
import { StarField } from './star-field';

/** Seconds over which new stars ignite. */
const REVEAL = 3.2;

/** Owns the canvas: draws the sky, moves the camera and tells which star was touched. */
export class Observatory {
  readonly rig = new Rig();
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly backdrop: Backdrop;
  private readonly timer = new THREE.Timer();
  private stars: StarField | undefined;
  private bonds: BondLines | undefined;
  private labels: Labels | undefined;
  private graph: Graph | undefined;
  private places = new Map<string, Point>();
  private view: View | undefined;
  private insets: Insets = { top: 0, right: 0, bottom: 0, left: 0 };
  private width = 1;
  private height = 1;
  /** Highest pixel ratio allowed: it drops when the device cannot keep up. */
  private ceiling = 2;
  private slowFrames = 0;
  private landscape = true;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly names: HTMLElement,
    private readonly onPick: (star: Star | undefined) => void,
    /** Called when the screen turns and the sky has a new shape. */
    private readonly onReshape: () => void,
  ) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.backdrop = new Backdrop(this.rig.camera);
    this.scene.add(this.backdrop.far, this.backdrop.ash);
    this.timer.connect(document);
    this.resize();
    addEventListener('resize', () => this.resize());
    this.listen();
    this.renderer.setAnimationLoop(() => this.frame());
    document.fonts.ready.then(() => this.labels?.measureAgain());
  }

  open(saga: Saga, graph: Graph, mood: SkyMood) {
    this.graph = graph;
    this.view = undefined;
    this.backdrop.open(saga);
    this.backdrop.setMood(mood, true);
    this.build();
  }

  private build() {
    if (!this.graph) return;
    for (const part of [this.stars, this.bonds]) {
      if (!part) continue;
      this.scene.remove(part.object);
      part.dispose();
    }
    this.labels?.dispose();
    this.places = layout(this.graph, this.landscape);
    this.stars = new StarField(this.graph.stars, this.places);
    this.bonds = new BondLines(this.graph.links, this.places);
    this.labels = new Labels(this.names, this.graph.stars, this.places);
    this.scene.add(this.bonds.object, this.stars.object);
  }

  setStyle(veil: number, graticule: number) {
    this.backdrop.setStyle(veil, graticule);
  }

  setMood(mood: SkyMood) {
    this.backdrop.setMood(mood);
  }

  /** Shows a new view. `event` picks how it arrives: new stars igniting, or a path being traced. */
  show(view: View, event?: 'reveal' | 'trace') {
    this.view = view;
    this.labels!.setView(view);
    if (event === 'reveal') this.bonds!.reveal(view, this.stars!.reveal(view, REVEAL));
    if (event === 'trace') this.bonds!.trace(view);
    this.bonds!.touch();
    this.rig.swaying = [...view.stars.values()].every((s) => s.lit);
  }

  /** Parts of the screen covered by the interface. */
  setInsets(insets: Insets) {
    this.insets = insets;
    this.rig.shiftTo((insets.right - insets.left) / 2, (insets.bottom - insets.top) / 2);
  }

  /** Flies until all the given stars fit in the free part of the screen. */
  frameStars(stars: Star[], duration?: number) {
    if (!stars.length) return;
    const box = new THREE.Box3().setFromPoints(
      stars.map((s) => new THREE.Vector3(...this.places.get(s.key)!)),
    );
    const middle = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const { top, right, bottom, left } = this.insets;
    const freeWidth = Math.max(120, this.width - left - right);
    const freeHeight = Math.max(120, this.height - top - bottom);
    const half = Math.tan((this.rig.camera.fov * Math.PI) / 360);
    const distance =
      Math.max(
        ((size.y / 2 + 7) / half) * (this.height / freeHeight),
        ((size.x / 2 + 8) / half) * (this.height / freeWidth),
      ) +
      size.z / 2;
    const { x, y, z } = middle;
    this.rig.fly({ x, y, z, yaw: 0, pitch: 0.05, distance: Math.min(420, Math.max(46, distance)) }, duration);
  }

  /** Flies to one star, far enough to see most of its neighbours. */
  approach(star: Star, neighbours: Star[]) {
    const here = new THREE.Vector3(...this.places.get(star.key)!);
    const gaps = neighbours.map((n) => here.distanceTo(new THREE.Vector3(...this.places.get(n.key)!)));
    gaps.sort((a, b) => a - b);
    const reach = gaps[Math.floor(gaps.length * 0.7)] ?? 20;
    const [x, y, z] = here;
    const portrait = this.width < this.height ? 1.6 : 1;
    this.rig.fly({
      x,
      y,
      z,
      yaw: this.rig.at.yaw + (star.weight % 2 ? 0.3 : -0.3),
      pitch: 0.08,
      distance: Math.min(112, Math.max(52, reach * 2.2)) * portrait,
    });
  }

  private resize() {
    this.width = innerWidth;
    this.height = innerHeight;
    const ratio = Math.min(devicePixelRatio || 1, this.ceiling);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(this.width, this.height, false);
    shared.scale.value = ratio;
    shared.viewport.value.set(this.width * ratio, this.height * ratio);
    const landscape = this.width > this.height;
    if (landscape === this.landscape) return;
    this.landscape = landscape;
    if (!this.graph) return;
    this.build();
    this.onReshape();
  }

  private frame() {
    this.timer.update();
    const real = this.timer.getDelta();
    const delta = Math.min(real, 0.05);
    const still = reducedMotion();
    if (!still) shared.time.value += delta;
    this.rig.update(delta, this.width, this.height);
    const { camera, at } = this.rig;
    this.backdrop.far.position.copy(camera.position);
    if (this.view && this.stars && this.bonds && this.labels) {
      this.stars.update(this.view, delta, still);
      this.bonds.fitPattern(this.height / 2 / Math.tan((camera.fov * Math.PI) / 360) / at.distance);
      this.bonds.update(this.view, delta, still);
      const { shown, light } = this.stars;
      this.labels.update(
        camera,
        this.width,
        this.height,
        this.insets,
        (i) => shown(i) > 0.5 && light(i) > 0.5,
        delta,
      );
    }
    this.renderer.render(this.scene, camera);
    this.easeLoad(real);
  }

  /** Lowers the resolution after many slow frames in a row, instead of letting the sky stutter. */
  private easeLoad(delta: number) {
    if (delta > 0.25) return; // the page was in the background
    this.slowFrames = Math.max(0, this.slowFrames + (delta > 0.028 ? 1 : -2));
    if (this.slowFrames < 50 || this.ceiling <= 1) return;
    this.slowFrames = 0;
    this.ceiling = Math.max(1, Math.min(this.ceiling, devicePixelRatio) - 0.5);
    this.resize();
  }

  /** The nearest star to a point of the screen. Names can be touched too. */
  private starAt(x: number, y: number, radius: number): Star | undefined {
    let best = radius;
    let found: Star | undefined;
    this.labels?.names.forEach((n, i) => {
      if (n.depth <= 0 || this.stars!.shown(i) < 0.5) return;
      const dy = y - n.y;
      let gap = Math.hypot(x - n.x, dy);
      const onName =
        n.visible && Math.abs(x - n.x) < n.width / 2 + 4 && Math.abs(dy) < 40 && dy < 0 === n.above;
      if (onName) gap = Math.min(gap, 12);
      if (this.stars!.light(i) < 0.5) gap += 14;
      if (gap < best) {
        best = gap;
        found = n.star;
      }
    });
    return found;
  }

  private listen() {
    const { canvas, rig } = this;
    const fingers = new Map<number, { x: number; y: number; time: number }>();
    let travelled = 0;
    let spread = 0;
    const measure = () => {
      const [a, b] = [...fingers.values()];
      return Math.hypot(a!.x - b!.x, a!.y - b!.y);
    };
    canvas.addEventListener('pointerdown', (e) => {
      canvas.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, time: e.timeStamp });
      if (fingers.size === 1) {
        travelled = 0;
        rig.grab();
      } else {
        travelled = Number.POSITIVE_INFINITY;
        if (fingers.size === 2) spread = measure();
      }
    });
    canvas.addEventListener('pointermove', (e) => {
      const finger = fingers.get(e.pointerId);
      if (!finger) {
        if (e.pointerType === 'mouse') {
          canvas.style.cursor = this.starAt(e.clientX, e.clientY, 22) ? 'pointer' : 'grab';
        }
        return;
      }
      const [dx, dy, elapsed] = [
        e.clientX - finger.x,
        e.clientY - finger.y,
        (e.timeStamp - finger.time) / 1000,
      ];
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, time: e.timeStamp });
      if (fingers.size === 1) {
        travelled += Math.hypot(dx, dy);
        if (travelled > 6) {
          canvas.style.cursor = 'grabbing';
          rig.drag(dx, dy, elapsed);
        }
      } else if (fingers.size === 2) {
        const now = measure();
        if (now > 10 && spread > 10) rig.zoom(spread / now);
        spread = now;
      }
    });
    const lift = (e: PointerEvent) => {
      const finger = fingers.get(e.pointerId);
      if (!finger) return;
      fingers.delete(e.pointerId);
      if (fingers.size) return;
      canvas.style.cursor = '';
      rig.release(travelled === Number.POSITIVE_INFINITY || e.timeStamp - finger.time > 60);
      if (e.type === 'pointerup' && travelled <= 6) {
        this.onPick(this.starAt(e.clientX, e.clientY, e.pointerType === 'mouse' ? 24 : 34));
      }
    };
    canvas.addEventListener('pointerup', lift);
    canvas.addEventListener('pointercancel', lift);
    canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        rig.zoom(Math.exp(e.deltaY * (e.ctrlKey ? 0.008 : 0.0011)));
      },
      { passive: false },
    );
  }
}
