import * as THREE from 'three';
import { random } from '../atlas/layout';
import { cloudTexture } from './heavens';

/** The sky between the worlds is an old painting: clouds of blue, and fine cracks over everything. */
export const paint = { noise: { value: cloudTexture() }, cracks: { value: crackTexture() } };

/** GLSL: how light the clouds are, and how deep the cracks, in a direction. Needs the uniforms of `paint`. */
export const PAINT = /* glsl */ `
  uniform sampler2D noise, cracks;
  vec3 painted(vec3 d) {
    vec2 at = d.xy * 0.62 + vec2(0.12, 0.31);
    float slow = texture2D(noise, at).r;
    float fine = texture2D(noise, at * 2.7 + slow * 0.3).r;
    float soft = texture2D(noise, at * 0.6 + 0.7).r;
    float cloud = smoothstep(0.3, 0.66, slow * 0.62 + soft * 0.38 + (fine - 0.5) * 0.22);
    // Cracks run only through some parts.
    float bend = texture2D(noise, d.xy * 5.0).r;
    float crack = texture2D(cracks, d.xy * 3.6 + vec2(bend, fine) * 0.09).r * smoothstep(0.35, 0.7, fine);
    return vec3(cloud, fine, crack);
  }`;

/** Fine cracks of old paint: the borders between cells scattered at random. It repeats without a seam. */
function crackTexture() {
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
