import gsap from 'gsap';
import * as THREE from 'three';
import { random } from '../atlas/layout';
import type { Atlas } from '../atlas/types';
import { Constellation, crackTexture, goldStars } from './constellation';
import { CHART, cloudTexture, makeDust, POLE, turned } from './heavens';
import type { Insets } from './labels';
import { Planet } from './planet';
import { Rig } from './rig';
import { attribute, glow, reducedMotion, shared } from './shared';
import { Trail } from './trail';

/** Size of the planets on the chart, where the constellations have the stage. */
const SMALL = 0.44;
/** Rows of figures where the whole chart would be too small: set like bricks, so the names have room. */
const BRICKS = { tall: [3, 2, 3, 2], low: [4, 3, 3] };
const BRICK = { width: 30, across: { tall: 31, low: 36 }, down: 29 };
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
    this.figures = this.planets.map((p) => new Constellation(p.world));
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

  private get portrait() {
    return this.shape === 'tall';
  }

  /** Follows the chart where there is room, and otherwise sets the figures in rows, in the same order. */
  private arrange() {
    if (this.shape === 'wide') {
      for (const planet of this.planets) {
        const figure = this.figureOf(planet);
        figure.scale = 1;
        planet.moveTo(...planet.world.place);
        figure.follow(planet.centre);
      }
    } else {
      const down = this.planets.toSorted((a, b) => b.world.place[1] - a.world.place[1]);
      const across = BRICK.across[this.shape];
      BRICKS[this.shape].forEach((count, y) => {
        const row = down.splice(0, count).sort((a, b) => a.world.place[0] - b.world.place[0]);
        row.forEach((planet, i) => {
          const figure = this.figureOf(planet);
          figure.fit(BRICK.width);
          const x = (i - (row.length - 1) / 2) * across;
          planet.moveTo(...figure.heldFrom(x, -y * BRICK.down, 0));
          figure.follow(planet.centre);
        });
      });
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

  /** On the chart the worlds are small and the figures shine. A world in front grows, and the rest steps back. */
  private stage(front: string | undefined, duration: number) {
    this.front = front;
    gsap.to(this.routes, { opacity: front ? 0.16 : 0.9, duration: reducedMotion() ? 0 : duration });
    for (const planet of this.planets) {
      const together = this.shape === 'wide' ? SMALL : 0.36;
      const idle = this.stops && !this.stops.includes(planet.world.id);
      const size = !front ? together * (idle ? 0.45 : 1) : planet.world.id === front ? 1 : 0;
      gsap.to(planet, {
        size,
        duration: reducedMotion() ? 0 : duration,
        ease: 'power2.inOut',
        overwrite: true,
      });
      const ghost = planet.world.id === front ? 0.34 : 0.12;
      gsap.to(this.figureOf(planet).light, {
        value: front ? ghost : idle ? 0.2 : 1,
        duration: reducedMotion() ? 0 : duration * 0.7,
        ease: 'power1.inOut',
        overwrite: true,
      });
    }
  }

  /** Shows every world in the free part of the screen. */
  overview(insets: Insets, duration = 2.4) {
    const { top, right, left } = insets;
    this.stage(undefined, duration);
    const bottom = insets.bottom + (this.shape === 'wide' ? 8 : 30); // Room for the last names.
    this.rig.shiftTo((right - left) / 2, (bottom - top) / 2);
    const half = Math.tan((this.rig.camera.fov * Math.PI) / 360);
    const wide = (half * Math.max(140, this.width - left - right - 40)) / this.height;
    const tall = (half * Math.max(140, this.height - top - bottom)) / this.height;
    // A narrow screen has no room for the worlds that a traveller never saw.
    const { stops } = this;
    const shown =
      this.portrait && stops ? this.planets.filter((p) => stops.includes(p.world.id)) : this.planets;
    // Every figure has to fit, with the world that it holds.
    const corners = shown.flatMap((planet) => {
      const { centre } = planet;
      const reach = planet.radius * SMALL * 1.4;
      return [
        ...this.figureOf(planet).corners(),
        new THREE.Vector3(centre.x - reach, centre.y - reach, centre.z),
        new THREE.Vector3(centre.x + reach, centre.y + reach, centre.z),
      ];
    });
    const middle = new THREE.Box3().setFromPoints(corners).getCenter(new THREE.Vector3());
    let distance = 60;
    for (const { x, y, z } of corners) {
      distance = Math.max(distance, z + Math.abs(x - middle.x) / wide, z + Math.abs(y - middle.y) / tall);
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
    const planet = this.planets.find((p) => {
      const spot = this.project(p.centre, p.radius * p.size);
      return (
        p.size > 0.1 && spot.shown && Math.hypot(x - spot.x, y - spot.y) < Math.max(26, spot.radius * 1.1)
      );
    });
    if (planet || this.front) return planet?.world.id;
    // On the chart the whole figure can be touched.
    return this.planets.find((p) => {
      const figure = this.figureOf(p);
      const spot = this.project(figure.middle, figure.span * 0.4);
      return Math.hypot(x - spot.x, y - spot.y) < spot.radius;
    })?.world.id;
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
      // Without depth, the far ones are drawn first, after the sky and the lines.
      planet.object.renderOrder = 2000 - camera.position.distanceTo(planet.centre);
      const name = this.names.get(planet.world.id);
      if (!name) continue;
      const spot = this.project(planet.centre, planet.radius * planet.size);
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
        uniforms: {
          turn: shared.turn,
          noise: { value: cloudTexture() },
          cracks: { value: crackTexture() },
        },
        vertexShader: /* glsl */ `
          varying vec3 direction;
          void main() {
            direction = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 direction;
          uniform sampler2D noise, cracks;
          ${CHART}
          void main() {
            vec3 d = normalize(direction);
            vec2 at = d.xy * 0.62 + vec2(0.12, 0.31);
            float slow = texture2D(noise, at).r;
            float fine = texture2D(noise, at * 2.7 + slow * 0.3).r;
            float soft = texture2D(noise, at * 0.6 + 0.7).r;
            // Blue paint in clouds, lighter where the brush came back.
            float cloud = smoothstep(0.3, 0.66, slow * 0.62 + soft * 0.38 + (fine - 0.5) * 0.22);
            vec3 color = mix(vec3(0.016, 0.1, 0.2), vec3(0.055, 0.265, 0.44), cloud);
            color += vec3(0.1, 0.2, 0.26) * pow(cloud, 3.0) * smoothstep(0.4, 0.75, fine) * 0.8;
            // A breath of violet far away.
            color = mix(color, vec3(0.17, 0.13, 0.3), smoothstep(0.55, 0.85, soft) * 0.35);
            // The paint is old: fine cracks run through some parts of it.
            float bend = texture2D(noise, d.xy * 5.0).r;
            float crack = texture2D(cracks, d.xy * 3.6 + vec2(bend, fine) * 0.09).r;
            color *= 1.0 - crack * smoothstep(0.35, 0.7, fine) * 0.34;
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
