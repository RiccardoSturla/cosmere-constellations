import * as THREE from 'three';
import type { Link, Star } from '../atlas/graph';
import { KINDS } from '../atlas/kinds';
import { type Point, random } from '../atlas/layout';
import type { BondKind } from '../atlas/types';
import type { View } from '../view';
import { attribute, ink, shared } from './shared';

const STEPS = 26;
const VERTICES = (STEPS + 1) * 2;

interface Thread {
  link: Link;
  /** 0 hidden, 1 drawn from end to end. */
  drawn: number;
  active: number;
  light: number;
  delay: number;
  reversed: boolean;
  color: THREE.Color;
  kind: BondKind | undefined;
}

/** The bonds: ribbons that face the viewer. Each kind has its own line, so colour is never the only cue. */
export class BondLines {
  readonly object: THREE.Mesh;
  private readonly threads: Thread[];
  private readonly state: THREE.BufferAttribute;
  private readonly tint: THREE.BufferAttribute;
  /** World length of one repeat of a pattern. */
  private readonly period = { value: 2 };
  private dirty = true;

  constructor(links: Link[], places: Map<string, Point>) {
    const next = random(17);
    const position: number[] = [];
    const ahead: number[] = [];
    const along: number[] = [];
    const index: number[] = [];
    this.threads = links.map((link) => {
      const a = new THREE.Vector3(...places.get(link.from.key)!);
      const b = new THREE.Vector3(...places.get(link.to.key)!);
      const span = b.clone().sub(a);
      const length = span.length();
      const bend = new THREE.Vector3(-span.y, span.x, (next() - 0.5) * length)
        .normalize()
        .multiplyScalar(length * (next() - 0.5) * 0.3);
      const curve = new THREE.QuadraticBezierCurve3(a, a.clone().add(b).multiplyScalar(0.5).add(bend), b);
      const base = position.length / 3;
      for (let i = 0; i <= STEPS; i++) {
        const here = curve.getPoint(i / STEPS);
        const tangent = curve
          .getTangent(i / STEPS)
          .multiplyScalar(0.3)
          .add(here);
        for (const side of [-1, 1]) {
          position.push(...here);
          ahead.push(...tangent);
          along.push(i / STEPS, side, length);
        }
        const v = base + i * 2;
        if (i < STEPS) index.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
      }
      return {
        link,
        drawn: 0,
        active: 0,
        light: 1,
        delay: 0,
        reversed: false,
        color: new THREE.Color(),
        kind: undefined,
      };
    });
    const geometry = new THREE.BufferGeometry();
    attribute(geometry, 'position', position, 3);
    attribute(geometry, 'ahead', ahead, 3);
    attribute(geometry, 'along', along, 3);
    this.state = attribute(geometry, 'state', new Float32Array((position.length / 3) * 4), 4);
    this.tint = attribute(geometry, 'tint', new Float32Array((position.length / 3) * 4), 4);
    geometry.setIndex(index);
    this.object = new THREE.Mesh(
      geometry,
      new THREE.ShaderMaterial({
        ...ink,
        side: THREE.DoubleSide,
        forceSinglePass: true,
        uniforms: { ...shared, period: this.period },
        vertexShader: /* glsl */ `
          attribute vec3 ahead, along; // along: position 0 to 1, side, world length
          attribute vec4 state;        // drawn, active, light, reversed
          attribute vec4 tint;         // colour, pattern
          uniform float scale;
          uniform vec2 viewport;
          varying vec3 u;
          varying vec4 s, c;
          varying float halfWidth, pixels;
          void main() {
            u = along;
            s = state;
            c = tint;
            vec4 a = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            vec4 b = projectionMatrix * modelViewMatrix * vec4(ahead, 1.0);
            vec2 way = (b.xy / max(b.w, 0.1) - a.xy / max(a.w, 0.1)) * viewport;
            way = length(way) > 1e-5 ? normalize(way) : vec2(1.0, 0.0);
            halfWidth = 7.0;
            // CSS pixels for each world unit at this depth.
            pixels = projectionMatrix[1][1] * viewport.y * 0.5 / max(a.w, 0.1) / scale;
            a.xy += vec2(-way.y, way.x) * along.y * halfWidth * scale / viewport * 2.0 * a.w;
            if (a.w < 0.5) a = vec4(2.0, 2.0, 2.0, 1.0);
            gl_Position = a;
          }`,
        fragmentShader: /* glsl */ `
          uniform float time, period;
          varying vec3 u;
          varying vec4 s, c;
          varying float halfWidth, pixels;
          float stroke(float distance, float width) { return smoothstep(width + 0.7, width - 0.5, distance); }
          // How much of the pixel is line, and how much is line or the dark rim around it.
          vec2 inked(float distance, float width) { return vec2(stroke(distance, width), stroke(distance, width + 1.0)); }
          void main() {
            float t = mix(u.x, 1.0 - u.x, s.w);
            if (t > s.x) discard;
            float y = u.y * halfWidth;
            float beat = fract(u.x * u.z / period);
            float across = (beat - 0.5) * period * pixels; // pixels from the middle of the repeat
            float thin = mix(0.55, 1.0, s.y);
            vec2 line;
            if (c.w < 0.5) line = inked(abs(y), thin);
            else if (c.w < 1.5) line = inked(abs(abs(y) - 2.2), thin * 0.85);
            else if (c.w < 2.5) line = max(inked(length(vec2(across, y)), thin * 2.4), inked(abs(y), 0.3) * 0.35);
            else if (c.w < 3.5) line = inked(abs(y), thin * 1.2) * smoothstep(0.34, 0.27, abs(beat - 0.5));
            else if (c.w < 4.5) {
              float slope = 4.0 * 3.4 / max(period * pixels, 1.0);
              float zigzag = (abs(beat - 0.5) * 4.0 - 1.0) * 3.4;
              line = inked(abs(y - zigzag) / sqrt(1.0 + slope * slope), thin * 0.9);
            } else line = inked(length(vec2((fract(beat * 3.0) - 0.5) * period * pixels / 3.0, y)), thin * 1.3);

            float pulse = pow(0.5 + 0.5 * sin(t * u.z * 0.22 - time * 2.6), 10.0) * s.y;
            float head = s.x < 0.999 ? exp(-(s.x - t) * 14.0) : 0.0;
            float halo = exp(-y * y * 0.12) * (s.y * 0.14 + head * 0.6);
            float cover = line.x * min(1.0, 0.62 + s.y * 0.35 + head) * s.z;
            // The rim keeps the line apart from a bright sun. On a dark sky nobody sees it.
            float rim = line.y * (0.3 + s.y * 0.25) * s.z;
            vec3 color = mix(c.rgb, vec3(1.0), min(0.75, pulse * 0.6 + head * 0.6));
            gl_FragColor = vec4(color * cover + c.rgb * halo * s.z, max(cover, rim));
          }`,
      }),
    );
    this.object.frustumCulled = false;
    this.object.renderOrder = 2;
  }

  /** Bonds start once both of their stars are there. Those that change with the book are drawn again. */
  reveal(view: View, ready: Map<Star, number>) {
    this.threads.forEach((thread, i) => {
      const { stage } = view.links.get(thread.link)!;
      if (stage && thread.drawn && thread.kind !== stage.kind) {
        thread.drawn = 0;
        thread.delay = 0.3;
        this.dirty = true;
      } else if (stage && thread.drawn === 0) {
        thread.delay =
          Math.max(ready.get(thread.link.from)!, ready.get(thread.link.to)!) + 0.4 + (i % 9) * 0.06;
      }
    });
  }

  /** Redraws the bonds of a path one step at a time. */
  trace(view: View) {
    for (const thread of this.threads) {
      const { step } = view.links.get(thread.link)!;
      if (step === undefined) continue;
      thread.drawn = 0;
      thread.delay = 0.7 + step * 0.65;
    }
    this.touch();
  }

  touch() {
    this.dirty = true;
  }

  /** Keeps patterns readable at any zoom, changing in steps of two so they do not crawl. */
  fitPattern(pixelsPerUnit: number) {
    this.period.value = 2 ** Math.round(Math.log2(15 / pixelsPerUnit));
  }

  update(view: View, delta: number, instant: boolean) {
    const ease = instant ? 1 : 1 - Math.exp(-delta * 5);
    let changed = false;
    this.threads.forEach((thread, i) => {
      const { stage, active, lit, faint, reversed, step } = view.links.get(thread.link)!;
      const before = thread.drawn + thread.active + thread.light;
      if (instant) {
        thread.drawn = stage ? 1 : 0;
        thread.delay = 0;
      } else if (!stage) thread.drawn = Math.max(0, thread.drawn - delta * 3);
      else if (thread.delay > 0) thread.delay -= delta;
      else thread.drawn = Math.min(1, thread.drawn + delta * (step === undefined ? 1.1 : 1.7));
      thread.active += ((active ? 1 : 0) - thread.active) * ease;
      thread.light += ((faint ? 0.24 : lit ? 1 : 0.13) - thread.light) * ease;
      if (!this.dirty && Math.abs(thread.drawn + thread.active + thread.light - before) < 1e-5) return;
      changed = true;
      if (stage) {
        thread.color.set(KINDS[stage.kind].color);
        thread.kind = stage.kind;
      }
      thread.reversed = reversed;
      const { r, g, b } = thread.color;
      const pattern = thread.kind ? KINDS[thread.kind].pattern : 0;
      for (let v = i * VERTICES; v < (i + 1) * VERTICES; v++) {
        this.state.setXYZW(v, thread.drawn, thread.active, thread.drawn ? thread.light : 0, reversed ? 1 : 0);
        this.tint.setXYZW(v, r, g, b, pattern);
      }
    });
    if (changed) {
      this.state.needsUpdate = true;
      this.tint.needsUpdate = true;
    }
    this.dirty = false;
  }

  dispose() {
    this.object.geometry.dispose();
    (this.object.material as THREE.Material).dispose();
  }
}
