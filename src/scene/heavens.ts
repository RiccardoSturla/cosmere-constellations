import * as THREE from 'three';
import { random } from '../atlas/layout';
import { attribute, glow, shared } from './shared';

/** The point of the sky around which everything turns. */
export const POLE = new THREE.Vector3(0.25, 0.75, -0.62).normalize();

/** How far the heavens have turned: a full circle takes about seven minutes. */
export const turned = () => shared.turn.value;

/** GLSL: `chart(direction)` draws the circles of a celestial globe. Needs the uniform `turn`. */
export const CHART = /* glsl */ `
  uniform float turn;
  float circle(float value) { return smoothstep(1.4, 0.4, abs(fract(value - 0.5) - 0.5) / fwidth(value)); }
  float chart(vec3 d) {
    vec3 pole = vec3(${POLE.toArray()
      .map((n) => n.toFixed(5))
      .join(', ')});
    vec3 side = normalize(cross(pole, vec3(0.0, 0.0, 1.0)));
    float from = acos(clamp(dot(d, pole), -1.0, 1.0));
    float around = atan(dot(d, cross(side, pole)), dot(d, side));
    // The angle jumps from one side to the other: no line is drawn there while its width is unknown.
    float whole = step(fwidth(around), 1.0);
    float angle = around + turn;
    float rings = circle(from / 0.2617994);
    float rays = circle(angle / 0.5235988) * smoothstep(0.26, 0.27, from) * whole;
    // Two circles carry a scale of degrees, which shows that the globe is turning.
    float band = smoothstep(0.011, 0.007, abs(from - 0.7854 - 0.011)) + smoothstep(0.011, 0.007, abs(from - 1.309 - 0.011));
    float scale = circle(angle / 0.0436332) * band * whole;
    return max(max(rings, rays), scale);
  }`;

/**
 * Faint background stars. They never look like characters: no colour, no rays.
 * Haze hides the ones below the height `low`, which goes from -1 to 1.
 */
export function makeDust(low = 0.4) {
  const next = random(11);
  const position: number[] = [];
  const shape: number[] = [];
  for (let i = 0; i < 3000; i++) {
    const angle = next() * Math.PI * 2;
    const y = next() * 2 - 1;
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
      uniforms: { time: shared.time, scale: shared.scale, low: { value: low } },
      vertexShader: /* glsl */ `
        attribute vec2 shape;
        uniform float time, scale, low;
        varying float light;
        void main() {
          // Near the horizon the haze hides them.
          float height = normalize(mat3(modelMatrix) * position).y;
          light = (0.3 + 0.22 * sin(time * 0.9 + shape.y * 9.0)) * smoothstep(low - 0.45, low, height);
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

/** Repeating cloud noise, made on the spot so there is no image to download. */
export function cloudTexture() {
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
