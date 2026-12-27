import gsap from 'gsap';
import * as THREE from 'three';
import { random } from '../atlas/layout';
import type { Atlas } from '../atlas/types';
import { CHART, cloudTexture, makeDust, POLE, turned } from './heavens';
import type { Insets } from './labels';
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
  private readonly lines = new THREE.Group();
  private pairs: [string, string][] = [];
  private readonly trail = new Trail();
  private stops: string[] | undefined;
  private portrait = false;
  private width = 1;
  private height = 1;

  constructor(atlas: Atlas) {
    const charted = new Set(atlas.sagas.map((s) => s.world));
    this.planets = atlas.worlds.map((world, i) => new Planet(world, charted.has(world.id), i));
    this.far.add(this.dome(), this.dust);
    this.scene.add(
      this.far,
      this.nearDust(),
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
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(60)),
        new THREE.LineDashedMaterial({
          color: '#fff0ea',
          dashSize: 1.1,
          gapSize: 1,
          transparent: true,
          depthTest: false,
        }),
      );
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

  /** On a tall screen the worlds go down in three columns, so the names have room. */
  private arrange() {
    const inOrder = this.planets.toSorted((a, b) => a.world.place[0] - b.world.place[0]);
    inOrder.forEach((planet, i) => {
      const column = (i % 3) - 1;
      if (this.portrait) planet.moveTo(column * 31, Math.floor(i / 3) * -33 - (column ? 0 : 14), 0);
      else planet.moveTo(...planet.world.place);
    });
    this.setRoutes(this.pairs);
    this.setTrail(this.stops);
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    if (this.portrait === width < height) return;
    this.portrait = width < height;
    this.arrange();
  }

  private planet(id: string) {
    return this.planets.find((p) => p.world.id === id)!;
  }

  /** The other worlds shrink while one is in front, so they look far and leave it the stage. */
  private stage(front: string | undefined, duration: number) {
    for (const planet of this.planets) {
      const far = this.portrait ? 0 : 0.42;
      const together = !this.portrait ? 1 : this.stops ? 0.62 : 0.74;
      const idle = this.stops && !this.stops.includes(planet.world.id);
      const size = !front ? together * (idle ? 0.45 : 1) : planet.world.id === front ? 1 : far;
      gsap.to(planet, {
        size,
        duration: reducedMotion() ? 0 : duration,
        ease: 'power2.inOut',
        overwrite: true,
      });
    }
  }

  /** Shows every world in the free part of the screen. */
  overview(insets: Insets, duration = 2.4) {
    const { top, right, left } = insets;
    this.stage(undefined, duration);
    const bottom = insets.bottom + 48; // The names hang under the planets.
    this.rig.shiftTo((right - left) / 2, (bottom - top) / 2);
    const half = Math.tan((this.rig.camera.fov * Math.PI) / 360);
    const wide = (half * Math.max(140, this.width - left - right)) / this.height;
    const tall = (half * Math.max(140, this.height - top - bottom)) / this.height;
    // A narrow screen has no room for the worlds that a traveller never saw.
    const { stops } = this;
    const shown =
      this.portrait && stops ? this.planets.filter((p) => stops.includes(p.world.id)) : this.planets;
    const box = new THREE.Box3().setFromPoints(shown.map((p) => p.centre));
    const middle = box.getCenter(new THREE.Vector3());
    let distance = 60;
    for (const { centre, radius } of shown) {
      const reach = radius * 1.35;
      distance = Math.max(
        distance,
        centre.z + (Math.abs(centre.x - middle.x) + reach) / wide,
        centre.z + (Math.abs(centre.y - middle.y) + reach + 3) / tall,
      );
    }
    this.rig.fly({ x: middle.x, y: middle.y, z: 0, yaw: 0, pitch: 0, distance }, duration);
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
    return this.planets.find((planet) => {
      const spot = this.project(planet);
      return spot.shown && Math.hypot(x - spot.x, y - spot.y) < Math.max(26, spot.radius * 1.1);
    })?.world.id;
  }

  private project({ centre, radius, size }: Planet) {
    const { camera } = this.rig;
    const point = centre.clone().project(camera);
    const depth = -centre.clone().applyMatrix4(camera.matrixWorldInverse).z;
    const scale = this.height / 2 / Math.tan((camera.fov * Math.PI) / 360);
    return {
      x: (point.x * 0.5 + 0.5) * this.width,
      y: (0.5 - point.y * 0.5) * this.height,
      radius: ((radius * size) / Math.max(depth, 0.1)) * scale,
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
      // Without depth, the far ones are drawn first, after the sky and the lines.
      planet.object.renderOrder = 2000 - camera.position.distanceTo(planet.centre);
      const name = this.names.get(planet.world.id);
      if (!name) continue;
      const spot = this.project(planet);
      const half = name.offsetWidth / 2 + 6;
      const x = Math.min(this.width - half, Math.max(half, spot.x));
      name.style.transform = `translate(${x.toFixed(1)}px, ${(spot.y + spot.radius * planet.hem + 2).toFixed(1)}px)`;
    }
  }

  private dome() {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(400, 48, 32),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthTest: false,
        depthWrite: false,
        uniforms: { turn: shared.turn, noise: { value: cloudTexture() } },
        vertexShader: /* glsl */ `
          varying vec3 direction;
          void main() {
            direction = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 direction;
          uniform sampler2D noise;
          ${CHART}
          void main() {
            vec3 d = normalize(direction);
            vec2 at = d.xy * 0.42 + 0.31;
            float slow = texture2D(noise, at).r;
            float fine = texture2D(noise, at * 2.7 + slow * 0.3).r;
            // A river of red gas crosses the sky.
            float course = d.y - d.x * 0.42 + 0.06 + (slow - 0.5) * 0.7;
            float river = exp(-course * course * 9.0) * smoothstep(0.25, 0.8, fine * 0.7 + slow * 0.4);
            vec3 color = vec3(0.036, 0.016, 0.038);
            color = mix(color, vec3(0.34, 0.075, 0.085), river * 0.8);
            color += vec3(0.42, 0.17, 0.12) * pow(river, 3.0) * 0.35;
            color += vec3(1.0, 0.42, 0.3) * chart(d) * 0.1;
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
            gl_FragColor = vec4(vec3(1.0, 0.86, 0.8) * light * smoothstep(1.0, 0.2, d), 1.0);
          }`,
      }),
    );
    points.renderOrder = -900;
    points.frustumCulled = false;
    return points;
  }
}
