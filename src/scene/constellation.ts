import gsap from 'gsap';
import * as THREE from 'three';
import { random } from '../atlas/layout';
import { PAINT, paint } from './paint';
import { attribute, glow, reducedMotion, shared } from './shared';

/** What the painting command leaves next to each picture. The first star is the world itself. */
interface Drawing {
  size: [number, number];
  stars: [number, number][];
  lines: [number, number][];
  /** Radius of the empty heart of the figure, when the world fills it. */
  core?: number;
}

const drawings = import.meta.glob<Drawing>('./figures/*.json', { eager: true, import: 'default' });
const pictures = import.meta.glob<string>('./figures/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});
const plane = new THREE.PlaneGeometry(1, 1);
const loader = new THREE.TextureLoader();

/** A figure of the old star chart: a painting that moves in the wind, its stars and the lines between them. */
export class Constellation {
  readonly object = new THREE.Group();
  readonly light = { value: 0 };
  /** How much it is lit by the place of the reader, and by the mouse. */
  readonly power = { value: 0 };
  readonly accent = { value: 1 };
  /** A spark that runs along the lines, from 0 to 1. Outside, there is none. */
  private readonly spark = { value: -1 };
  readonly middle = new THREE.Vector3();
  private readonly extent = { value: 1 };
  private readonly drawing: Drawing;
  private readonly shown = { value: 0 };
  /** From 0 to 1, as the lines go from star to star. */
  private readonly drawn = { value: 0 };
  private readonly map: { value: THREE.Texture | null } = { value: null };
  private asked = false;

  constructor(
    private readonly id: string,
    private readonly order: number,
  ) {
    this.drawing = drawings[`./figures/${id}.json`] ?? { size: [1, 1], stars: [[0, 0]], lines: [] };
    this.object.add(this.painting(), this.threads(), this.stars());
    this.object.visible = false;
  }

  /** The pictures come only when somebody is about to see them. */
  load() {
    if (this.asked) return;
    this.asked = true;
    loader.load(pictures[`./figures/${this.id}.webp`]!, (map) => {
      // One channel is enough: the picture holds light, cover and wind, one under the other.
      map.format = THREE.RedFormat;
      map.anisotropy = 4;
      map.flipY = false;
      this.map.value = map;
      this.object.visible = true;
      const quick = reducedMotion();
      const delay = quick ? 0 : 0.15 + this.order * 0.11;
      gsap.to(this.shown, { value: 1, duration: quick ? 0 : 1.6, delay, ease: 'power1.inOut' });
      gsap.to(this.drawn, {
        value: 1.05,
        duration: quick ? 0 : 2.6,
        delay: delay * 1.6,
        ease: 'power1.inOut',
      });
    });
  }

  place(x: number, y: number, z: number, width: number, turn = 0, mirrored = false) {
    this.extent.value = width;
    const scale = width / this.drawing.size[0];
    this.object.position.set(x, y, z);
    this.object.rotation.z = (turn * Math.PI) / 180;
    this.object.scale.set(mirrored ? -scale : scale, scale, 1);
    this.object.updateMatrixWorld();
    this.middle.set(x, y, z);
  }

  /** Sends a spark along the lines. */
  flash() {
    if (reducedMotion()) return;
    gsap.fromTo(
      this.spark,
      { value: -0.1 },
      { value: 1.2, duration: 1.1, ease: 'power1.inOut', overwrite: true },
    );
  }

  /** In units of space. */
  get width() {
    return this.extent.value;
  }

  /** The place of the world in the figure. */
  get heart() {
    return this.point(0, 1).applyMatrix4(this.object.matrixWorld);
  }

  /** How big the world is when the figure is made around it. */
  get core() {
    return this.drawing.core && (this.drawing.core * this.width) / this.drawing.size[0];
  }

  private point(star: number, z = 0) {
    const { size, stars } = this.drawing;
    const [x, y] = stars[star]!;
    return new THREE.Vector3(x - size[0] / 2, size[1] / 2 - y, z);
  }

  private painting() {
    const [width, height] = this.drawing.size;
    const mesh = new THREE.Mesh(
      plane,
      new THREE.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          ...paint,
          map: this.map,
          light: this.light,
          shown: this.shown,
          time: shared.time,
          still: { value: reducedMotion() ? 0 : 1 },
          shape: { value: new THREE.Vector2(1, height / width) },
          phase: { value: this.order * 1.7 },
        },
        vertexShader: /* glsl */ `
          varying vec2 at;
          varying vec3 ground;
          void main() {
            at = vec2(uv.x, 1.0 - uv.y);
            vec4 place = modelMatrix * vec4(position, 1.0);
            ground = place.xyz;
            gl_Position = projectionMatrix * viewMatrix * place;
          }`,
        fragmentShader: /* glsl */ `
          varying vec2 at;
          varying vec3 ground;
          uniform sampler2D map;
          uniform vec2 shape;
          uniform float light, shown, time, still, phase;
          ${PAINT}
          float layer(vec2 p, float n) {
            p = clamp(p, 0.003, 0.997);
            return texture2D(map, vec2(p.x, (p.y + n) / 3.0)).r;
          }
          void main() {
            // Hair, cloth and smoke wave more towards their ends.
            float loose = layer(at, 2.0) * still;
            vec2 q = at * shape;
            float gust = 0.65 + 0.35 * sin(time * 0.31 + phase);
            vec2 wind = vec2(
              sin(time * 0.9 - q.x * 9.0 + q.y * 5.0 + phase) * 0.45,
              sin(time * 1.15 - q.x * 11.0 + phase) + 0.45 * sin(time * 1.9 - q.x * 23.0 + q.y * 7.0)
            ) * loose * gust * 0.011 / shape;
            vec2 p = at + wind;
            float lit = layer(p, 0.0);
            vec2 rim = smoothstep(vec2(0.0), vec2(0.012), at) * smoothstep(vec2(0.0), vec2(0.012), 1.0 - at);
            float cover = layer(p, 1.0) * rim.x * rim.y;
            if (cover * light < 0.004) discard;
            vec3 sky = painted(normalize(ground - cameraPosition));
            vec3 color = mix(vec3(0.012, 0.075, 0.16), vec3(0.21, 0.47, 0.68), smoothstep(0.0, 0.58, lit));
            color = mix(color, vec3(0.83, 0.93, 1.0), smoothstep(0.46, 1.05, lit) * 0.92);
            // The same clouds and cracks go over sky and figures: it is all one painting.
            color *= 0.8 + 0.3 * sky.x;
            color *= 1.0 - sky.z * 0.3;
            float thin = smoothstep(0.15, 0.6, sky.y) * 0.2 + 0.79;
            // It comes out of the clouds as if somebody painted it.
            float born = smoothstep(0.0, 0.35, shown * 1.35 - sky.y);
            gl_FragColor = vec4(color, cover * thin * born * light);
          }`,
      }),
    );
    mesh.scale.set(width, height, 1);
    mesh.renderOrder = -500 + this.order;
    return mesh;
  }

  private threads() {
    const position: number[] = [];
    const side: number[] = [];
    const when: number[] = [];
    const { lines } = this.drawing;
    lines.forEach(([from, to], i) => {
      const [a, b] = [this.point(from), this.point(to)];
      const across = new THREE.Vector3(a.y - b.y, b.x - a.x, 0).normalize().multiplyScalar(3);
      const [t0, t1] = [i / lines.length, (i + 1) / lines.length];
      for (const [p, s, t] of [
        [a, -1, t0],
        [a, 1, t0],
        [b, 1, t1],
        [a, -1, t0],
        [b, 1, t1],
        [b, -1, t1],
      ] as const) {
        position.push(p.x + across.x * s, p.y + across.y * s, 0.2);
        side.push(s);
        when.push(t);
      }
    });
    const geometry = new THREE.BufferGeometry();
    attribute(geometry, 'position', position, 3);
    attribute(geometry, 'side', side, 1);
    attribute(geometry, 'when', when, 1);
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        ...glow,
        side: THREE.DoubleSide,
        uniforms: { light: this.light, drawn: this.drawn, spark: this.spark, scale: shared.scale },
        vertexShader: /* glsl */ `
          attribute float side, when;
          varying float across, moment;
          void main() {
            across = side;
            moment = when;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          varying float across, moment;
          uniform float light, drawn, spark, scale;
          void main() {
            if (moment > drawn) discard;
            float line = smoothstep(1.15, 0.3, abs(across) / (fwidth(across) * scale * 0.7));
            float head = smoothstep(0.06, 0.0, drawn - moment) * step(drawn, 1.0);
            head += smoothstep(0.16, 0.0, abs(spark - moment)) * 1.1;
            gl_FragColor = vec4(vec3(1.0, 0.9, 0.72) * line * light * (0.42 + head), 1.0);
          }`,
      }),
    );
    mesh.renderOrder = -480 + this.order;
    mesh.frustumCulled = false;
    return mesh;
  }

  private stars() {
    const next = random(70 + this.order);
    const { stars } = this.drawing;
    const geometry = new THREE.BufferGeometry();
    attribute(
      geometry,
      'position',
      stars.flatMap((_, i) => this.point(i, 0.4).toArray()),
      3,
    );
    attribute(
      geometry,
      'look',
      stars.flatMap((_, i) => [i ? 0.55 + next() ** 2 * 0.75 : 2.3, next() * 6.3]),
      2,
    );
    const points = new THREE.Points(
      geometry,
      new THREE.ShaderMaterial({
        ...glow,
        uniforms: {
          light: this.light,
          shown: this.shown,
          time: shared.time,
          scale: shared.scale,
          viewport: shared.viewport,
          width: this.extent,
        },
        vertexShader: /* glsl */ `
          attribute vec2 look;
          uniform vec2 viewport;
          uniform float scale, time, width;
          varying float shine, big;
          void main() {
            vec4 view = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * view;
            shine = 0.82 + 0.18 * sin(time * 1.6 + look.y * 5.0);
            big = step(2.0, look.x);
            // Small figures have small stars.
            float wide = width * projectionMatrix[1][1] * viewport.y * 0.5 / max(-view.z, 1.0) / scale;
            gl_PointSize = scale * look.x * 34.0 * clamp(wide / 440.0, 0.36, 1.5);
          }`,
        fragmentShader: /* glsl */ `
          varying float shine, big;
          uniform float light, shown;
          void main() {
            vec2 p = gl_PointCoord * 2.0 - 1.0;
            float d = length(p);
            float halo = pow(max(0.0, 1.0 - d), 3.0);
            float rays = max(0.0, 1.0 - abs(p.x) * 26.0) * max(0.0, 1.0 - abs(p.y)) + max(0.0, 1.0 - abs(p.y) * 26.0) * max(0.0, 1.0 - abs(p.x));
            vec3 color = vec3(1.0, 0.62, 0.24) * halo * 0.75 + vec3(1.0, 0.86, 0.52) * smoothstep(0.17, 0.09, d) * (1.0 - big);
            color += vec3(1.0, 0.85, 0.6) * rays * rays * (0.16 + 0.35 * big);
            gl_FragColor = vec4(color * shine * light * shown, 1.0);
          }`,
      }),
    );
    points.renderOrder = -460 + this.order;
    points.frustumCulled = false;
    return points;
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
