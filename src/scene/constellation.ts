import * as THREE from 'three';
import { random } from '../atlas/layout';
import type { World } from '../atlas/types';
import { engrave } from './figures';
import { cloudTexture } from './heavens';
import { attribute, glow, shared } from './shared';

/** Pixels of the side of a figure: enough for a sharp phone. */
const DETAIL = 768;
const plane = new THREE.PlaneGeometry(1, 1);
let paint: THREE.Texture | undefined;

/** The figure drawn behind a world, as on an old star chart. */
export class Constellation {
  readonly object: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  readonly light = { value: 0 };
  readonly middle = new THREE.Vector3();
  scale = 1;
  private readonly side: number;
  /** From the middle of the figure to the world that it holds, for a figure one unit wide. */
  private readonly hold: THREE.Vector2;

  constructor(world: World) {
    const { canvas, figure } = engrave(world, DETAIL);
    this.side = figure?.span ?? 0;
    const lean = -((figure?.lean ?? 0) * Math.PI) / 180;
    const [x, y] = figure?.holds ?? [50, 50];
    // The drawing leaves a margin of a twentieth around the square.
    this.hold = new THREE.Vector2((x - 50) * 0.009, (50 - y) * 0.009).rotateAround(new THREE.Vector2(), lean);
    const map = new THREE.CanvasTexture(canvas);
    map.anisotropy = 4;
    paint ??= cloudTexture();
    this.object = new THREE.Mesh(
      plane,
      new THREE.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: { map: { value: map }, paint: { value: paint }, light: this.light },
        vertexShader: /* glsl */ `
          varying vec2 at;
          void main() {
            at = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          varying vec2 at;
          uniform sampler2D map, paint;
          uniform float light;
          void main() {
            vec4 ink = texture2D(map, at);
            // The paint is uneven, and thinner in places.
            float wash = texture2D(paint, at * 0.55).r * 0.7 + texture2D(paint, at * 1.9).r * 0.3;
            // Gold stays bright: only the blue of the body fades into the sky.
            float gold = smoothstep(0.02, 0.3, ink.r - ink.b);
            float body = mix(smoothstep(0.1, 0.8, wash) * 0.72 + 0.24, 1.0, gold);
            gl_FragColor = vec4(ink.rgb, ink.a * body * light);
          }`,
      }),
    );
    this.object.rotation.z = lean;
    this.object.renderOrder = -500;
    this.object.visible = this.side > 0;
  }

  /** Makes the figure this wide. */
  fit(width: number) {
    this.scale = this.side ? width / this.side : 1;
  }

  get span() {
    return this.side * this.scale;
  }

  /** Where the world goes, when the middle of the figure is here. */
  heldFrom(x: number, y: number, z: number): [number, number, number] {
    return [x + this.hold.x * this.span, y + this.hold.y * this.span, z];
  }

  /** Puts the figure around the world that it holds. */
  follow({ x, y, z }: THREE.Vector3) {
    this.middle.set(x - this.hold.x * this.span, y - this.hold.y * this.span, z - 1);
    this.object.position.copy(this.middle);
    this.object.scale.setScalar(Math.max(0.01, this.span));
  }

  corners() {
    const half = this.span * 0.45;
    const { x, y, z } = this.middle;
    return [new THREE.Vector3(x - half, y - half, z), new THREE.Vector3(x + half, y + half, z)];
  }
}

/** A few loose golden stars between the figures. They belong to nobody. */
export function goldStars() {
  const next = random(61);
  const geometry = new THREE.BufferGeometry();
  const spots = Array.from({ length: 90 }, () => [
    (next() - 0.5) * 300,
    (next() - 0.5) * 190,
    -6 - next() * 20,
  ]);
  attribute(geometry, 'position', spots.flat(), 3);
  attribute(
    geometry,
    'size',
    spots.map(() => 0.5 + next() ** 3),
    1,
  );
  const points = new THREE.Points(
    geometry,
    new THREE.ShaderMaterial({
      ...glow,
      uniforms: { scale: shared.scale },
      vertexShader: /* glsl */ `
        attribute float size;
        uniform float scale;
        void main() {
          vec4 view = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * view;
          gl_PointSize = scale * size * clamp(2400.0 / max(-view.z, 1.0), 5.0, 16.0);
        }`,
      fragmentShader: /* glsl */ `
        void main() {
          float d = length(gl_PointCoord - 0.5) * 2.0;
          float light = smoothstep(0.26, 0.12, d) + pow(max(0.0, 1.0 - d), 2.5) * 0.4;
          gl_FragColor = vec4(vec3(1.0, 0.76, 0.4) * light * 0.8, 1.0);
        }`,
    }),
  );
  points.renderOrder = -800;
  points.frustumCulled = false;
  return points;
}

/** Fine cracks of old paint: the borders between cells scattered at random. It repeats without a seam. */
export function crackTexture() {
  const size = 512;
  const cells = 13;
  const next = random(23);
  const seeds = Array.from({ length: cells * cells }, () => [next(), next()] as const);
  const data = new Uint8Array(size * size * 4);
  const wrap = (n: number) => (n + cells) % cells;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const [u, v] = [(x / size) * cells, (y / size) * cells];
      const [i, j] = [Math.floor(u), Math.floor(v)];
      let near = 9;
      let second = 9;
      for (let b = -1; b <= 1; b++) {
        for (let a = -1; a <= 1; a++) {
          const [s, t] = seeds[wrap(j + b) * cells + wrap(i + a)]!;
          const far = Math.hypot(i + a + s - u, j + b + t - v);
          if (far < near) [near, second] = [far, near];
          else if (far < second) second = far;
        }
      }
      data[(y * size + x) * 4] = Math.max(0, 1 - (second - near) / 0.05) * 255;
      data[(y * size + x) * 4 + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
