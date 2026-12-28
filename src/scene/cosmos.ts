import gsap from 'gsap';
import * as THREE from 'three';
import { random } from '../atlas/layout';
import type { Atlas } from '../atlas/types';
import { CHARTS, PIXELS } from './chart';
import { Constellation, goldStars } from './constellation';
import { CHART, makeDust, POLE, turned } from './heavens';
import type { Insets } from './labels';
import { PAINT, paint } from './paint';
import { Planet } from './planet';
import { Rig } from './rig';
import { attribute, glow, reducedMotion, shared } from './shared';
import { Trail } from './trail';

/** Distance of the camera, in radii, when it is about to enter the air of a world. */
const DOOR = 1.45;

/** The space between the worlds. */
export class Cosmos {
  readonly scene = new THREE.Scene();
  readonly rig = new Rig({ pitch: [-0.7, 0.7], distance: [16, 480] }, 34);
  /** Names of the worlds: elements placed under their planets. */
  names = new Map<string, HTMLElement>();
  private readonly far = new THREE.Group();
  private readonly dust = makeDust(-1.1);
  private readonly planets: Planet[];
  private readonly figures: Constellation[];
  /** The world in front, if there is one. */
  private front: string | undefined;
  /** The world under the mouse, on the chart. */
  private pointed: string | undefined;
  /** How far its titles are pushed back into the screen. */
  private shift = 0;
  private readonly lines = new THREE.Group();
  private readonly routes = new THREE.LineDashedMaterial({
    color: '#ffe3ae',
    dashSize: 0.9,
    gapSize: 1.1,
    transparent: true,
    depthTest: false,
  });
  private pairs: [string, string][] = [];
  private readonly trail = new Trail();
  private stops: string[] | undefined;
  private shape: 'wide' | 'tall' | 'low' = 'wide';
  private width = 1;
  private height = 1;

  constructor(atlas: Atlas) {
    const charted = new Set(atlas.sagas.map((s) => s.world));
    this.planets = atlas.worlds.map((world, i) => new Planet(world, charted.has(world.id), i));
    this.figures = this.planets.map((p) => new Constellation(p.world.id, this.painted(p.world.id)));
    this.far.add(this.dome(), this.dust);
    this.scene.add(
      this.far,
      this.nearDust(),
      goldStars(),
      ...this.figures.map((f) => f.object),
      this.lines,
      this.trail.object,
      ...this.planets.map((p) => p.object),
    );
    this.arrange();
  }

  /** Lines between worlds that share someone the reader knows. */
  setRoutes(pairs: [string, string][]) {
    this.pairs = pairs;
    for (const line of this.lines.children as THREE.Line[]) line.geometry.dispose();
    this.lines.clear();
    for (const [from, to] of pairs) {
      const [a, b] = [this.planet(from), this.planet(to)];
      const middle = a.centre.clone().add(b.centre).multiplyScalar(0.5);
      middle.y += a.centre.distanceTo(b.centre) * 0.16;
      const curve = new THREE.QuadraticBezierCurve3(a.centre, middle, b.centre);
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(60)), this.routes);
      line.computeLineDistances();
      this.lines.add(line);
    }
  }

  /** Shows the way of one person through the worlds, instead of the lines that join them all. */
  setTrail(stops: string[] | undefined) {
    this.stops = stops;
    this.lines.visible = !stops;
    if (stops) this.trail.draw(stops.map((id) => this.planet(id).centre));
    else this.trail.clear();
  }

  /** Order in which the figure of a world is painted: the later ones are in front. */
  private painted(id: string) {
    return Object.keys(CHARTS.wide.spots).indexOf(id);
  }

  /** Every figure to its place in the composition, and every world to its place in the figure. */
  private arrange() {
    const { frame, spots } = CHARTS[this.shape];
    const eye = frame[1] / 2 / PIXELS / Math.tan((this.rig.camera.fov * Math.PI) / 360);
    for (const planet of this.planets) {
      const { at, width, depth = 0, turn, mirrored } = spots[planet.world.id]!;
      // Seen from the front, the depth changes nothing.
      const near = (eye - depth) / eye / PIXELS;
      const figure = this.figureOf(planet);
      figure.place(
        (at[0] - frame[0] / 2) * near,
        (frame[1] / 2 - at[1]) * near,
        depth,
        width * near,
        turn,
        mirrored,
      );
      const { x, y, z } = figure.heart;
      planet.moveTo(x, y, z);
    }
    this.setRoutes(this.pairs);
    this.setTrail(this.stops);
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    const shape = width < height ? 'tall' : height < 560 ? 'low' : 'wide';
    if (this.shape === shape) return;
    this.shape = shape;
    this.arrange();
  }

  private figureOf(planet: Planet) {
    return this.figures[this.planets.indexOf(planet)]!;
  }

  private planet(id: string) {
    return this.planets.find((p) => p.world.id === id)!;
  }

  /** Fetches the paintings while the mist still covers the sky. */
  prepare() {
    for (const figure of this.figures) figure.load();
  }

  /** On the chart a world is one star of its figure. A world in front grows, and the rest steps back. */
  private stage(front: string | undefined, duration: number) {
    this.point();
    this.front = front;
    this.prepare();
    gsap.to(this.routes, {
      opacity: front ? 0.08 : this.shape === 'wide' ? 0.28 : 0.16,
      duration: reducedMotion() ? 0 : duration,
    });
    for (const planet of this.planets) {
      const { radius } = planet;
      const star =
        this.figureOf(planet).core ?? (this.shape === 'wide' ? 1.15 + radius * 0.09 : 0.62 + radius * 0.05);
      const idle = this.stops && !this.stops.includes(planet.world.id);
      const size = !front ? (star / radius) * (idle ? 0.6 : 1) : planet.world.id === front ? 1 : 0;
      gsap.to(planet, {
        size,
        ringed: planet.world.id === front ? 1 : 0,
        swell: 1,
        duration: reducedMotion() ? 0 : duration,
        ease: 'power2.inOut',
        overwrite: true,
      });
      const ghost = planet.world.id === front ? 0.34 : 0.12;
      gsap.to(this.figureOf(planet).power, {
        value: front ? ghost : idle ? 0.3 : 1,
        duration: reducedMotion() ? 0 : duration * 0.7,
        ease: 'power1.inOut',
        overwrite: true,
      });
    }
  }

  /** Brings out a world of the chart, or none: it grows, its figure lights up and the others step back. */
  point(id?: string) {
    if (this.front || id === this.pointed) return;
    this.pointed = id;
    const duration = reducedMotion() ? 0 : 0.35;
    for (const planet of this.planets) {
      const here = planet.world.id === id;
      const figure = this.figureOf(planet);
      // A world that fills the heart of its figure has little room to grow.
      const swell = here ? (figure.core ? 1.12 : 1.9) : 1;
      gsap.to(planet, { swell, duration, ease: here ? 'back.out(2.2)' : 'power2.out', overwrite: 'auto' });
      const value = !id ? 1 : here ? 1.5 : 0.45;
      gsap.to(figure.accent, { value, duration, ease: 'power2.out', overwrite: true });
      if (here) figure.flash();
      this.names.get(planet.world.id)?.classList.toggle('pointed', here);
    }
    if (id) this.fit(id);
  }

  /** Puts the titles next to a name: away from its world, and inside the screen. */
  private fit(id: string) {
    const name = this.names.get(id);
    const titles = name?.querySelector<HTMLElement>('.sagas');
    if (!name || !titles) return;
    const [right, down] = CHARTS[this.shape].spots[id]!.name;
    titles.style.transform = '';
    const { top, bottom } = name.getBoundingClientRect();
    const tall = titles.offsetHeight;
    const over = down < 0 && right < 30 && top - tall > 8;
    const low = !over && bottom + tall > this.height - 8;
    titles.dataset.side = low ? 'beside' : over ? 'over' : 'under';
    titles.dataset.edge = right > 30 ? 'start' : right < -30 ? 'end' : 'middle';
    this.shift = 0;
    this.keepInside(id);
  }

  /** The name still moves while its world grows, and the titles must not leave the screen. */
  private keepInside(id: string) {
    const titles = this.names.get(id)?.querySelector<HTMLElement>('.sagas');
    if (!titles) return;
    const { left, right } = titles.getBoundingClientRect();
    const [from, to] = [left - this.shift, right - this.shift];
    this.shift = Math.max(0, 10 - from) - Math.max(0, to - this.width + 10);
    titles.style.transform = `translateX(${this.shift.toFixed(1)}px)`;
  }

  /** Shows the whole chart in the free part of the screen. */
  overview(insets: Insets, duration = 2.4) {
    this.stage(undefined, duration);
    const { frame } = CHARTS[this.shape];
    // With enough room the chart fills the screen, and the words lie on it.
    const full = this.shape === 'wide' && !insets.left;
    const { top, right, bottom, left } = full ? { top: 0, right: 0, bottom: 0, left: 0 } : insets;
    this.rig.shiftTo((right - left) / 2, (bottom - top) / 2);
    const half = Math.tan((this.rig.camera.fov * Math.PI) / 360) / this.height;
    const distance = Math.max(
      frame[0] / 2 / PIXELS / (half * Math.max(140, this.width - left - right)),
      frame[1] / 2 / PIXELS / (half * Math.max(140, this.height - top - bottom)),
    );
    this.rig.fly({ x: 0, y: 0, z: 0, yaw: 0, pitch: 0, distance }, duration);
  }

  /** Travels to a world and stops where the whole globe fits in the free part of the screen. */
  visit(id: string, { top, right, bottom, left }: Insets, duration = 2.6) {
    this.stage(id, duration);
    this.rig.shiftTo((right - left) / 2, (bottom - top) / 2);
    const { centre, radius } = this.planet(id);
    const half = Math.tan((this.rig.camera.fov * Math.PI) / 360);
    const free = Math.min(this.width - left - right, this.height - top - bottom);
    const distance = radius / Math.sin(Math.atan(half * 0.7 * (Math.max(120, free) / this.height)));
    const { x, y, z } = centre;
    this.rig.travel({ x, y, z, yaw: x > 0 ? -0.35 : 0.35, pitch: 0.12, distance }, duration);
  }

  /** Puts the camera at the door of a world at once. */
  leave(id: string) {
    this.prepare();
    const { centre, radius } = this.planet(id);
    this.rig.jump({ x: centre.x, y: centre.y, z: centre.z, yaw: 0.35, pitch: 0.2, distance: radius * DOOR });
  }

  /** Falls towards a world. */
  land(id: string, duration: number) {
    this.stage(id, duration);
    this.rig.shiftTo(0, 0);
    const { centre, radius } = this.planet(id);
    this.rig.travel({ x: centre.x, y: centre.y, z: centre.z, distance: radius * DOOR }, duration);
  }

  /** The world under a point of the screen. */
  at(x: number, y: number): string | undefined {
    const planet = this.planets.find((p) => {
      const spot = this.project(p.centre, p.shown);
      return (
        p.size > 0.1 && spot.shown && Math.hypot(x - spot.x, y - spot.y) < Math.max(26, spot.radius * 1.1)
      );
    });
    if (planet || this.front) return planet?.world.id;
    // On the chart the whole figure can be touched: the closest one, for its size.
    const near = this.figures.map((figure, i) => {
      const spot = this.project(figure.middle, figure.width * 0.32);
      return { id: this.planets[i]!.world.id, far: Math.hypot(x - spot.x, y - spot.y) / spot.radius };
    });
    const best = near.sort((a, b) => a.far - b.far)[0]!;
    return best.far < 1 ? best.id : undefined;
  }

  private project(centre: THREE.Vector3, radius: number) {
    const { camera } = this.rig;
    const point = centre.clone().project(camera);
    const depth = -centre.clone().applyMatrix4(camera.matrixWorldInverse).z;
    const scale = this.height / 2 / Math.tan((camera.fov * Math.PI) / 360);
    return {
      x: (point.x * 0.5 + 0.5) * this.width,
      y: (0.5 - point.y * 0.5) * this.height,
      radius: (radius / Math.max(depth, 0.1)) * scale,
      shown: depth > radius,
    };
  }

  update(delta: number) {
    this.rig.update(delta, this.width, this.height);
    const { camera } = this.rig;
    this.far.position.copy(camera.position);
    this.dust.quaternion.setFromAxisAngle(POLE, turned());
    for (const planet of this.planets) {
      planet.update(camera);
      const { light, power, accent } = this.figureOf(planet);
      light.value = power.value * accent.value;
      // Without depth, the far ones are drawn first, after the sky and the lines.
      planet.object.renderOrder = 2000 - camera.position.distanceTo(planet.centre);
      const name = this.names.get(planet.world.id);
      if (!name) continue;
      const spot = this.project(planet.centre, planet.shown);
      const [right, down, turn] = CHARTS[this.shape].spots[planet.world.id]!.name;
      const half = name.offsetWidth / 2 + 6;
      // On a big screen the figures grow, and the names step aside as much.
      const wide = Math.min(2, Math.max(1, this.project(planet.centre, 1 / PIXELS).radius));
      // The name makes room for a world that grows.
      const push = (spot.radius * (1 - 1 / planet.swell)) / Math.hypot(right, down);
      const x = Math.min(this.width - half, Math.max(half, spot.x + right * (wide + push)));
      const lift = down < -14 && name.classList.contains('told') ? 9 : 0;
      const y = Math.min(this.height - name.offsetHeight / 2 - 4, spot.y + down * (wide + push) - lift);
      name.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${turn}deg)`;
    }
    if (this.pointed) this.keepInside(this.pointed);
  }

  private dome() {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(400, 48, 32),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          turn: shared.turn,
          ...paint,
        },
        vertexShader: /* glsl */ `
          varying vec3 direction;
          void main() {
            direction = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 direction;
          ${CHART}
          ${PAINT}
          void main() {
            vec3 d = normalize(direction);
            vec3 sky = painted(d);
            // Blue paint in clouds, lighter where the brush came back.
            vec3 color = mix(vec3(0.016, 0.1, 0.2), vec3(0.055, 0.265, 0.44), sky.x);
            color += vec3(0.1, 0.2, 0.26) * pow(sky.x, 3.0) * smoothstep(0.4, 0.75, sky.y) * 0.8;
            color *= 1.0 - sky.z * 0.34;
            color += vec3(1.0, 0.8, 0.45) * chart(d) * 0.075;
            color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
            gl_FragColor = vec4(color, 1.0);
          }`,
      }),
    );
    mesh.renderOrder = -1000;
    return mesh;
  }

  /** Specks among the worlds: they slide past the camera and show how fast it moves. */
  private nearDust() {
    const next = random(47);
    const count = 700;
    const geometry = new THREE.BufferGeometry();
    attribute(
      geometry,
      'position',
      Array.from({ length: count * 3 }, () => (next() - 0.5) * 260),
      3,
    );
    const points = new THREE.Points(
      geometry,
      new THREE.ShaderMaterial({
        ...glow,
        uniforms: { scale: shared.scale },
        vertexShader: /* glsl */ `
          uniform float scale;
          varying float light;
          void main() {
            vec4 view = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * view;
            light = smoothstep(4.0, 20.0, -view.z) * smoothstep(420.0, 90.0, -view.z) * 0.5;
            gl_PointSize = scale * clamp(170.0 / max(-view.z, 1.0), 1.0, 4.0);
          }`,
        fragmentShader: /* glsl */ `
          varying float light;
          void main() {
            float d = length(gl_PointCoord - 0.5) * 2.0;
            gl_FragColor = vec4(vec3(1.0, 0.86, 0.62) * light * smoothstep(1.0, 0.2, d), 1.0);
          }`,
      }),
    );
    points.renderOrder = -900;
    points.frustumCulled = false;
    return points;
  }
}
