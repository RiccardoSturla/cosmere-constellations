import gsap from 'gsap';
import * as THREE from 'three';
import type { Graph, Star } from '../atlas/graph';
import { layout, type Point } from '../atlas/layout';
import type { Saga, SkyMood } from '../atlas/types';
import type { View } from '../view';
import { Backdrop } from './backdrop';
import { BondLines } from './bond-lines';
import type { Cosmos } from './cosmos';
import { type Insets, Labels } from './labels';
import { Mist } from './mist';
import { Rig } from './rig';
import { reducedMotion, shared } from './shared';
import { StarField } from './star-field';

/** Seconds over which new stars ignite. */
const REVEAL = 3.2;

/** Owns the canvas: draws the sky, moves the camera and tells which star was touched. */
export class Observatory {
  readonly rig = new Rig({ pitch: [-0.4, 0.75], distance: [24, 640] });
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly backdrop: Backdrop;
  private readonly mist = new Mist();
  private readonly timer = new THREE.Timer();
  /** True when the camera is among the worlds. */
  private outside = false;
  private passage: gsap.core.Timeline | undefined;
  /** Between two skies: a touch or Escape makes it quick. */
  private travelling = false;
  /** Pairs of worlds already flown between. The second time the way is short. */
  private readonly flown = new Set<string>();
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
    private readonly cosmos: Cosmos,
    private readonly onPick: (star: Star | undefined) => void,
    private readonly onWorld: (id: string | undefined) => void,
    /** Called when the screen turns and the sky has a new shape. */
    private readonly onReshape: () => void,
    /** A quick swipe among the worlds: 1 goes on, -1 goes back. */
    private readonly onSwipe: (way: 1 | -1) => void,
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
    // Prepared ahead, or the first flight into space would stutter.
    void this.renderer.compileAsync(cosmos.scene, cosmos.rig.camera);
    void this.mist.prepare(this.renderer);
    document.fonts.ready.then(() => this.labels?.measureAgain());
  }

  open(saga: Saga, graph: Graph, mood: SkyMood) {
    this.graph = graph;
    this.view = undefined;
    this.backdrop.open(saga);
    this.backdrop.setMood(mood, true);
    this.mist.setMood(mood);
    this.build();
  }

  /** The camera in use. */
  get pilot() {
    return this.outside ? this.cosmos.rig : this.rig;
  }

  /** Hides the screen with mist, makes the change and clears it. Calling it again drops a change still waiting. */
  private pass(change: () => void, closing = 1, wait = 0, opening = 1.5) {
    const still = reducedMotion();
    this.travelling = true;
    this.passage?.kill();
    this.passage = gsap
      .timeline()
      .to(
        this.mist.amount,
        { value: 1, duration: still ? 0.15 : closing, ease: 'power1.in' },
        still ? 0 : wait,
      )
      .add(() => {
        this.travelling = false;
        change();
        if (!this.travelling && this.passage!.timeScale() > 1) this.passage!.timeScale(2);
      })
      .to(this.mist.amount, { value: 0, duration: still ? 0.25 : opening, ease: 'power1.out' });
  }

  /** Runs to the end of a passage. False when there is nothing to hurry. */
  hurry() {
    if (!this.travelling) return false;
    this.passage?.timeScale(7);
    return true;
  }

  /** Turns on the spot, and another sky comes round. */
  turn(way: 1 | -1, change: () => void) {
    this.rig.fly({ yaw: this.rig.at.yaw + way * 0.4 }, 0.7);
    this.pass(
      () => {
        this.rig.jump({ yaw: -way * 0.4 });
        change();
      },
      0.28,
      0,
      0.9,
    );
  }

  /** Starts among the worlds, before any sky: the mist opens on the whole chart. */
  begin(arrived: () => void) {
    this.outside = true;
    this.mist.amount.value = 1;
    this.cosmos.rig.jump({ x: 0, y: 0, z: 0, yaw: 0, pitch: 0, distance: 210 });
    this.pass(arrived, 0, 0, 2.2);
  }

  /** Rises from the sky of a world into space. */
  ascend(world: string, arrived: () => void) {
    if (!this.outside) this.rig.fly({ pitch: -0.36, distance: this.rig.at.distance * 0.8 }, 1.3);
    this.pass(() => {
      if (!this.outside) this.cosmos.leave(world);
      this.outside = true;
      arrived();
    });
  }

  /** Falls from space into the sky of a world. */
  descend(world: string, arrived: () => void) {
    const falling = this.outside;
    if (falling) this.cosmos.land(world, 2.2);
    this.pass(
      () => {
        this.outside = false;
        arrived();
      },
      0.9,
      falling ? 1 : 0,
    );
  }

  /** Flies from the sky of a world to the sky of another one. Whoever knows the way only goes through the mist. */
  voyage(from: string, to: string, arrived: () => void) {
    const way = [from, to].sort().join(' ');
    if (from === to || reducedMotion() || this.flown.has(way)) {
      return this.pass(
        () => {
          this.outside = false;
          arrived();
        },
        0.3,
        0,
        0.9,
      );
    }
    this.flown.add(way);
    this.ascend(from, () => {
      this.travelling = true;
      this.cosmos.land(to, 3.4);
      this.passage!.to(this.mist.amount, { value: 1, duration: 0.9, ease: 'power1.in' }, '+=1')
        .add(() => {
          this.travelling = false;
          this.passage!.timeScale(1);
          this.outside = false;
          arrived();
        })
        .to(this.mist.amount, { value: 0, duration: 1.5, ease: 'power1.out' });
    });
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
    this.rig.room = new THREE.Box3().setFromPoints(
      [...this.places.values()].map((p) => new THREE.Vector3(...p)),
    );
    this.stars = new StarField(this.graph.stars, this.places);
    this.bonds = new BondLines(this.graph.links, this.places);
    this.labels = new Labels(this.names, this.graph.stars, this.places);
    this.scene.add(this.bonds.object, this.stars.object);
  }

  setMood(mood: SkyMood) {
    this.backdrop.setMood(mood);
    this.mist.setMood(mood);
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
    this.rig.fly({ x, y, z, yaw: 0, pitch: 0.05, distance: Math.min(600, Math.max(46, distance)) }, duration);
  }

  /** Flies to one star, far enough to see most of its neighbours. */
  approach(star: Star, neighbours: Star[]) {
    const here = new THREE.Vector3(...this.places.get(star.key)!);
    const gaps = neighbours.map((n) => here.distanceTo(new THREE.Vector3(...this.places.get(n.key)!)));
    gaps.sort((a, b) => a - b);
    const reach = gaps[Math.floor(gaps.length * 0.7)] ?? 20;
    const [x, y, z] = here;
    const portrait = this.width < this.height ? 1.6 : 1;
    // Somebody with many bonds is seen from further away, or their neighbours would all be off the screen.
    const farthest = 112 + Math.max(0, neighbours.length - 15) * 2.5;
    this.rig.fly({
      x,
      y,
      z,
      yaw: this.rig.at.yaw + (star.weight % 2 ? 0.3 : -0.3),
      pitch: 0.08,
      distance: Math.min(farthest, Math.max(52, reach * 2.2)) * portrait,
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
    this.cosmos.resize(this.width, this.height);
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
    if (!still) {
      shared.time.value += delta;
      shared.turn.value += delta * 0.015;
    }
    if (this.outside) {
      this.cosmos.update(delta);
      this.renderer.render(this.cosmos.scene, this.cosmos.rig.camera);
    } else this.drawSky(delta, still);
    this.mist.draw(this.renderer);
    this.easeLoad(real);
  }

  private drawSky(delta: number, still: boolean) {
    this.rig.update(delta, this.width, this.height);
    const { camera, at } = this.rig;
    this.backdrop.far.position.copy(camera.position);
    this.backdrop.update();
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
        n.visible && Math.abs(x - n.x - n.shift) < n.width / 2 + 4 && Math.abs(dy) < 40 && dy < 0 === n.above;
      if (onName) gap = Math.min(gap, 3); // A name beats a star that happens to shine near it.
      if (this.stars!.light(i) < 0.5) gap += 14;
      if (gap < best) {
        best = gap;
        found = n.star;
      }
    });
    return found;
  }

  private listen() {
    const { canvas } = this;
    const target = (x: number, y: number) => (this.outside ? this.cosmos.at(x, y) : this.starAt(x, y, 22));
    const fingers = new Map<number, { x: number; y: number; time: number }>();
    let travelled = 0;
    let start = { x: 0, y: 0, time: 0 };
    let moving = false;
    /** The last touch on the empty sky: a second one near it comes closer. */
    let tap = { x: 0, y: 0, time: Number.NEGATIVE_INFINITY };
    /** Middle of two fingers and the gap between them. */
    const measure = () => {
      const [a, b] = [...fingers.values()];
      return { x: (a!.x + b!.x) / 2, y: (a!.y + b!.y) / 2, gap: Math.hypot(a!.x - b!.x, a!.y - b!.y) };
    };
    let pinch = { x: 0, y: 0, gap: 0 };
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    // Or the browser takes a flick for a scroll, and swallows the touch that comes after it.
    canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
    canvas.addEventListener('pointerdown', (e) => {
      if (this.hurry() || this.mist.amount.value > 0.4) return;
      canvas.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, time: e.timeStamp });
      if (fingers.size === 1) {
        travelled = 0;
        start = { x: e.clientX, y: e.clientY, time: e.timeStamp };
        moving = e.button > 0 || e.shiftKey;
        this.pilot.grab();
      } else {
        travelled = Number.POSITIVE_INFINITY;
        if (fingers.size === 2) pinch = measure();
      }
    });
    canvas.addEventListener('pointermove', (e) => {
      const finger = fingers.get(e.pointerId);
      if (!finger) {
        if (e.pointerType === 'mouse') {
          const under = target(e.clientX, e.clientY);
          canvas.style.cursor = under ? 'pointer' : 'grab';
          if (this.outside) this.cosmos.point(typeof under === 'string' ? under : undefined);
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
          if (moving && !this.outside) this.rig.pan(dx, dy);
          else this.pilot.drag(dx, dy, elapsed);
        }
      } else if (fingers.size === 2) {
        const now = measure();
        if (!this.outside) this.rig.pan(now.x - pinch.x, now.y - pinch.y);
        if (now.gap > 10 && pinch.gap > 10)
          this.pilot.zoom(pinch.gap / now.gap, this.outside ? undefined : now);
        pinch = now;
      }
    });
    canvas.addEventListener('pointerleave', () => this.cosmos.point());
    const lift = (e: PointerEvent) => {
      const finger = fingers.get(e.pointerId);
      if (!finger) return;
      fingers.delete(e.pointerId);
      if (fingers.size) return;
      canvas.style.cursor = '';
      this.pilot.release(travelled === Number.POSITIVE_INFINITY || e.timeStamp - finger.time > 60);
      if (e.type !== 'pointerup' || e.button > 0) return;
      const { clientX: x, clientY: y } = e;
      if (travelled <= 6) {
        if (this.outside) return this.onWorld(this.cosmos.at(x, y));
        const star = this.starAt(x, y, e.pointerType === 'mouse' ? 24 : 34);
        const twice = !star && e.timeStamp - tap.time < 320 && Math.hypot(x - tap.x, y - tap.y) < 32;
        tap = { x, y, time: star || twice ? Number.NEGATIVE_INFINITY : e.timeStamp };
        if (twice) this.rig.zoom(0.55, { x, y }, 0.5);
        else this.onPick(star);
      } else if (this.outside && e.pointerType !== 'mouse' && travelled < Number.POSITIVE_INFINITY) {
        const [dx, dy] = [x - start.x, y - start.y];
        const quick = e.timeStamp - start.time < 450;
        if (quick && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.8) this.onSwipe(dx < 0 ? 1 : -1);
      }
    };
    canvas.addEventListener('pointerup', lift);
    canvas.addEventListener('pointercancel', lift);
    canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const at = this.outside ? undefined : { x: e.clientX, y: e.clientY };
        this.pilot.zoom(Math.exp(e.deltaY * (e.ctrlKey ? 0.008 : 0.0013)), at, 0.35);
      },
      { passive: false },
    );
  }
}
