import gsap from 'gsap';
import * as THREE from 'three';
import { random } from '../atlas/layout';
import type { Saga, SkyMood } from '../atlas/types';
import { attribute, glow, reducedMotion, shared } from './shared';

const COLORS = ['zenith', 'haze', 'horizon', 'mist', 'sun'] as const;

/** Everything behind the stars: dusk, mists, a low sun, the skyline and falling ash. */
export class Backdrop {
  /** Follows the camera, so it always looks infinitely far. */
  readonly far = new THREE.Group();
  readonly ash: THREE.Points;
  private readonly mood = {
    zenith: { value: new THREE.Color() },
    haze: { value: new THREE.Color() },
    horizon: { value: new THREE.Color() },
    mist: { value: new THREE.Color() },
    sun: { value: new THREE.Color() },
    mistAmount: { value: 0 },
    ash: { value: 0 },
    /** 1 when a skyline hides the ground. */
    ground: { value: 0 },
    /** 0 to 1: mist lying in the streets. */
    veil: { value: 0 },
    /** 0 to 1: circles of a star chart drawn on the sky. */
    graticule: { value: 0 },
  };
  private skyline: THREE.Mesh | undefined;

  constructor(camera: THREE.Camera) {
    this.far.add(this.dome(), this.dust());
    this.ash = this.fallingAsh(camera);
  }

  open(saga: Saga) {
    this.mood.ground.value = saga.skyline ? 1 : 0;
    if (this.skyline) {
      this.far.remove(this.skyline);
      this.skyline.geometry.dispose();
      (this.skyline.material as THREE.ShaderMaterial).uniforms.map!.value.dispose();
      (this.skyline.material as THREE.Material).dispose();
      this.skyline = undefined;
    }
    if (saga.skyline === 'spires') {
      this.skyline = this.spires();
      this.far.add(this.skyline);
    }
  }

  setStyle(veil: number, graticule: number) {
    this.mood.veil.value = veil;
    this.mood.graticule.value = graticule;
  }

  setMood(mood: SkyMood, instant = false) {
    const duration = instant || reducedMotion() ? 0 : 2.6;
    const ease = 'power2.inOut';
    for (const key of COLORS) {
      const { r, g, b } = new THREE.Color(mood[key]);
      gsap.to(this.mood[key].value, { r, g, b, duration, ease, overwrite: true });
    }
    gsap.to(this.mood.mistAmount, { value: mood.mistAmount, duration, ease, overwrite: true });
    gsap.to(this.mood.ash, { value: mood.ash, duration, ease, overwrite: true });
  }

  private dome() {
    const material = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthTest: false,
      depthWrite: false,
      uniforms: { time: shared.time, noise: { value: cloudTexture() }, ...this.mood },
      vertexShader: /* glsl */ `
        varying vec3 direction;
        void main() {
          direction = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 direction;
        uniform float time, mistAmount, ground, veil, graticule;
        float circle(float value) { return smoothstep(1.4, 0.4, abs(fract(value - 0.5) - 0.5) / fwidth(value)); }
        uniform sampler2D noise;
        uniform vec3 zenith, haze, horizon, mist, sun;
        void main() {
          vec3 d = normalize(direction);
          float height = d.y;
          vec2 uv = vec2(atan(d.x, -d.z) / 6.2831853 * 3.0, height * 1.15);
          // One layer of cloud bends the next, so the mists curl instead of sliding.
          float slow = texture2D(noise, uv + vec2(time * 0.0022, 0.0)).r;
          float fast = texture2D(noise, uv * 2.0 + vec2(-time * 0.004, slow * 0.4 + time * 0.001)).r;
          float cloud = smoothstep(0.36, 0.95, slow * 0.6 + fast * 0.55);

          vec3 color = mix(horizon, haze, smoothstep(-0.34, 0.02, height));
          color = mix(color, zenith, smoothstep(-0.04, 0.62, height));
          color = mix(color, mist, cloud * mistAmount * 0.55 * smoothstep(0.8, -0.35, height));

          vec3 toSun = normalize(vec3(0.05, -0.2, -1.0));
          float facing = dot(d, toSun);
          float disc = smoothstep(0.99555, 0.99585, facing);
          color += sun * pow(max(facing, 0.0), 18.0) * 0.24;
          color = mix(color, sun, disc * (0.9 - cloud * 0.45));
          if (graticule > 0.0) {
            // A chart turned towards a pole above the city, as on a celestial globe.
            vec3 pole = normalize(vec3(0.25, 0.75, -0.62));
            vec3 side = normalize(cross(pole, vec3(0.0, 0.0, 1.0)));
            float from = acos(clamp(dot(d, pole), -1.0, 1.0));
            float turn = atan(dot(d, cross(side, pole)), dot(d, side));
            float rings = circle(from / 0.2617994);
            float rays = circle(turn / 0.5235988) * smoothstep(0.26, 0.27, from) * step(0.02, 3.13 - abs(turn));
            color += sun * max(rings, rays) * graticule * smoothstep(-0.4, 0.1, height);
          }
          color = mix(color, mix(zenith * 0.42, mix(haze, mist, 0.2), veil), ground * smoothstep(-0.5, -0.56, height));
          // A little dither hides the bands of a dark gradient.
          color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
          gl_FragColor = vec4(color, 1.0);
        }`,
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 32), material);
    mesh.renderOrder = -10;
    return mesh;
  }

  /** Faint background stars. They never look like characters: no colour, no rays. */
  private dust() {
    const next = random(11);
    const position: number[] = [];
    const shape: number[] = [];
    for (let i = 0; i < 1600; i++) {
      const angle = next() * Math.PI * 2;
      const y = next() * 1.1 - 0.1;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      position.push(Math.cos(angle) * ring * 280, y * 280, Math.sin(angle) * ring * 280);
      shape.push(next() ** 5 * 2.2 + 0.7, next() * Math.PI * 2);
    }
    const geometry = new THREE.BufferGeometry();
    attribute(geometry, 'position', position, 3);
    attribute(geometry, 'shape', shape, 2);
    const points = new THREE.Points(
      geometry,
      new THREE.ShaderMaterial({
        ...glow,
        uniforms: { time: shared.time, scale: shared.scale },
        vertexShader: /* glsl */ `
          attribute vec2 shape;
          uniform float time, scale;
          varying float light;
          void main() {
            light = (0.3 + 0.22 * sin(time * 0.9 + shape.y * 9.0)) * smoothstep(-0.05, 0.4, position.y / 280.0);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = shape.x * scale * 1.6;
          }`,
        fragmentShader: /* glsl */ `
          varying float light;
          void main() {
            float d = length(gl_PointCoord - 0.5) * 2.0;
            gl_FragColor = vec4(vec3(1.0, 0.93, 0.9) * light * smoothstep(1.0, 0.1, d), 1.0);
          }`,
      }),
    );
    points.renderOrder = -9;
    points.frustumCulled = false;
    return points;
  }

  /** A city of spires all around, with the palace of a thousand spires in front of the sun. */
  private spires() {
    const [width, height] = [4096, 512];
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const pen = canvas.getContext('2d')!;
    const next = random(23);
    const spire = (x: number, base: number, tall: number, half: number) => {
      pen.beginPath();
      pen.moveTo(x - half, base);
      pen.lineTo(x - half * 0.62, base - tall * 0.5);
      pen.lineTo(x - half * 0.86, base - tall * 0.53);
      pen.quadraticCurveTo(x - 1.5, base - tall * 0.66, x, base - tall);
      pen.quadraticCurveTo(x + 1.5, base - tall * 0.66, x + half * 0.86, base - tall * 0.53);
      pen.lineTo(x + half * 0.62, base - tall * 0.5);
      pen.lineTo(x + half, base);
      pen.fill();
    };
    // Red holds the distance: the shader fades far rows into the haze.
    const row = (distance: number, base: number, tall: number, step: number) => {
      pen.fillStyle = `rgb(${Math.round(distance * 255)},0,0)`;
      pen.fillRect(0, base, width, height);
      for (let x = 0; x < width; x += step * (0.45 + next())) {
        // Few tall towers among many low ones, all slender.
        const top = tall * (0.3 + next() ** 3 * 1.3);
        spire(x, base + 2, top, Math.min(step * 0.34, 3 + top * 0.075));
      }
    };
    row(1, 334, 120, 17);
    row(0.55, 376, 128, 24);
    pen.fillStyle = 'rgb(40,0,0)';
    const palace = [
      [-104, 118, 13],
      [-78, 176, 14],
      [-52, 226, 16],
      [-27, 292, 18],
      [0, 330, 20],
      [28, 270, 17],
      [53, 306, 18],
      [78, 204, 15],
      [101, 150, 13],
      [122, 98, 11],
    ] as const;
    for (const [x, tall, half] of palace) spire(width / 2 + x, 424, tall, half);
    row(0, 436, 84, 34);

    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = THREE.RepeatWrapping;
    map.anisotropy = 4;
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(300, 300, 236, 64, 1, true),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: { map: { value: map }, ...this.mood },
        vertexShader: /* glsl */ `
          varying vec2 at;
          void main() {
            at = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          varying vec2 at;
          uniform sampler2D map;
          uniform vec3 zenith, haze, horizon, mist;
          uniform float veil;
          void main() {
            vec4 texel = texture2D(map, at);
            vec3 near = zenith * 0.42;
            vec3 distant = mix(haze, horizon, 0.25) * 0.62;
            vec3 color = mix(near, distant, texel.r);
            float low = 1.0 - smoothstep(0.14, 0.44, at.y);
            color = mix(color, mix(haze, mist, 0.2), veil * low);
            gl_FragColor = vec4(color, texel.a);
          }`,
      }),
    );
    mesh.position.y = -104;
    mesh.rotation.y = 0;
    mesh.renderOrder = -8;
    return mesh;
  }

  private fallingAsh(camera: THREE.Camera) {
    const next = random(31);
    const count = 800;
    const geometry = new THREE.BufferGeometry();
    attribute(geometry, 'position', Array.from({ length: count * 3 }, next), 3);
    attribute(geometry, 'shape', Array.from({ length: count }, (_, i) => [next(), i / count]).flat(), 2);
    const points = new THREE.Points(
      geometry,
      new THREE.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          time: shared.time,
          scale: shared.scale,
          ash: this.mood.ash,
          eye: { value: camera.position },
        },
        vertexShader: /* glsl */ `
          attribute vec2 shape;
          uniform float time, scale, ash;
          uniform vec3 eye;
          varying float light, pale;
          void main() {
            // The flakes fill a box that wraps around the viewer.
            vec3 box = vec3(90.0);
            vec3 p = position * box;
            p.y -= time * (1.6 + shape.x * 2.2);
            p.x += sin(time * 0.5 + shape.x * 30.0) * 1.8;
            p = mod(p - eye, box) - box * 0.5;
            vec4 view = viewMatrix * vec4(p + eye, 1.0);
            gl_Position = projectionMatrix * view;
            float z = -view.z;
            light = step(shape.y, ash) * smoothstep(3.0, 10.0, z) * smoothstep(45.0, 25.0, z) * (0.3 + shape.x * 0.35);
            pale = step(0.5, fract(shape.x * 7.0));
            gl_PointSize = scale * (40.0 + shape.x * 70.0) / max(z, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          varying float light, pale;
          void main() {
            if (light <= 0.0) discard;
            float d = length(gl_PointCoord - 0.5) * 2.0;
            // Dark flakes show against the sun, pale ones against the night.
            gl_FragColor = vec4(mix(vec3(0.1, 0.06, 0.08), vec3(0.72, 0.65, 0.68), pale), light * smoothstep(1.0, 0.35, d));
          }`,
      }),
    );
    points.renderOrder = 5;
    points.frustumCulled = false;
    return points;
  }
}

/** Repeating cloud noise, made on the spot so there is no image to download. */
function cloudTexture() {
  const size = 256;
  const next = random(5);
  const sum = new Float32Array(size * size);
  for (let octave = 0, cells = 4, strength = 0.5; octave < 6; octave++, cells *= 2, strength *= 0.55) {
    const grid = Array.from({ length: cells * cells }, next);
    const smooth = (t: number) => t * t * (3 - 2 * t);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const [u, v] = [(x / size) * cells, (y / size) * cells];
        const [i, j] = [Math.floor(u), Math.floor(v)];
        const [s, t] = [smooth(u - i), smooth(v - j)];
        const at = (a: number, b: number) => grid[(b % cells) * cells + (a % cells)]!;
        const top = at(i, j) * (1 - s) + at(i + 1, j) * s;
        const bottom = at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s;
        sum[y * size + x]! += strength * (top * (1 - t) + bottom * t);
      }
    }
  }
  const data = new Uint8Array(size * size * 4);
  sum.forEach((v, i) => {
    data[i * 4] = Math.min(255, (v / 1.08) * 255);
    data[i * 4 + 3] = 255;
  });
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
