import * as THREE from 'three';
import type { Star } from '../atlas/graph';
import type { Point } from '../atlas/layout';
import type { View } from '../view';
import { attribute, ink, shared } from './shared';

interface Lamp {
  star: Star;
  /** 0 hidden, 1 fully lit. */
  shown: number;
  light: number;
  dead: number;
  weight: number;
  /** Seconds to wait before the star ignites. */
  delay: number;
}

/** The characters. The living are bright and rayed, the dead are a hollow ember. */
export class StarField {
  readonly object: THREE.Points;
  private readonly lamps: Lamp[];
  private readonly state: THREE.BufferAttribute;

  constructor(stars: Star[], places: Map<string, Point>) {
    this.lamps = stars.map((star) => ({ star, shown: 0, light: 1, dead: 0, weight: star.weight, delay: 0 }));
    const geometry = new THREE.BufferGeometry();
    attribute(
      geometry,
      'position',
      stars.flatMap((s) => places.get(s.key)!),
      3,
    );
    attribute(
      geometry,
      'tint',
      stars.flatMap((s) => new THREE.Color(s.group.color).toArray()),
      3,
    );
    this.state = attribute(geometry, 'state', new Float32Array(stars.length * 4), 4);
    this.object = new THREE.Points(
      geometry,
      new THREE.ShaderMaterial({
        ...ink,
        uniforms: { time: shared.time, scale: shared.scale },
        vertexShader: /* glsl */ `
          attribute vec3 tint;
          attribute vec4 state; // shown, light, dead, size
          uniform float time, scale;
          varying vec3 color;
          varying vec4 s;
          varying float flicker;
          void main() {
            color = tint;
            s = state;
            vec4 view = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * view;
            flicker = 1.0 + 0.09 * sin(time * 1.7 + position.x * 3.0) * sin(time * 0.63 + position.y);
            float flare = 1.0 + sin(min(state.x, 1.0) * 3.1416) * 1.1;
            gl_PointSize = min(state.w * scale * (2900.0 / max(-view.z, 1.0) + 16.0) * flare, scale * 300.0);
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 color;
          varying vec4 s;
          varying float flicker;
          void main() {
            vec2 q = (gl_PointCoord - 0.5) * 2.0;
            float d = length(q);
            if (d > 1.0 || s.x <= 0.0) discard;
            float edge = smoothstep(1.0, 0.35, d);
            float halo = exp(-d * 5.0) * edge;
            float core = smoothstep(0.14, 0.05, d);
            float rays = (exp(-abs(q.x) * 46.0) * exp(-abs(q.y) * 4.4) + exp(-abs(q.y) * 46.0) * exp(-abs(q.x) * 4.4)) * edge;
            float bright = min(1.0, core + rays * 0.75);
            vec4 alive = vec4(color * halo * 0.8 + mix(color, vec3(1.0), 0.35 + core * 0.55) * bright, bright);
            float ring = smoothstep(0.04, 0.0, abs(d - 0.15));
            // The hole is dark, so a dead star stays hollow also in front of the sun.
            float hole = smoothstep(0.17, 0.13, d);
            vec4 dead = vec4(color * (halo * 0.2 + ring), max(ring, hole * 0.75));
            gl_FragColor = mix(alive, dead, s.z) * min(1.0, s.y * flicker) * min(s.x, 1.0);
          }`,
      }),
    );
    this.object.frustumCulled = false;
    this.object.renderOrder = 3;
  }

  shown = (index: number) => this.lamps[index]!.shown;
  light = (index: number) => this.lamps[index]!.light;

  /** Lights the new stars one after another. Returns when each star will be ready, for the bonds. */
  reveal(view: View, seconds: number): Map<Star, number> {
    const fresh = this.lamps.filter((l) => view.stars.get(l.star)!.known && l.shown === 0);
    fresh.sort((a, b) => b.star.weight - a.star.weight);
    fresh.forEach((lamp, i) => {
      lamp.delay = fresh.length > 1 ? (seconds * i) / fresh.length : 0;
    });
    return new Map(this.lamps.map((l) => [l.star, l.delay]));
  }

  update(view: View, delta: number, instant: boolean) {
    const ease = instant ? 1 : 1 - Math.exp(-delta * 5);
    this.lamps.forEach((lamp, i) => {
      const { known, lit, dead, weight: goal } = view.stars.get(lamp.star)!;
      if (instant) {
        lamp.shown = known ? 1 : 0;
        lamp.delay = 0;
      } else if (!known) lamp.shown = Math.max(0, lamp.shown - delta * 2.5);
      else if (lamp.delay > 0) lamp.delay -= delta;
      else lamp.shown = Math.min(1, lamp.shown + delta * 1.5);
      lamp.light += ((lit ? 1 : 0.14) - lamp.light) * ease;
      lamp.dead += ((dead ? 1 : 0) - lamp.dead) * ease * 0.5;
      if (instant) lamp.dead = dead ? 1 : 0;
      lamp.weight = lamp.shown ? lamp.weight + (goal - lamp.weight) * ease : goal;
      const { weight } = lamp;
      this.state.setXYZW(i, lamp.shown, lamp.light, lamp.dead, 0.42 + weight * 0.07 + weight * weight * 0.02);
    });
    this.state.needsUpdate = true;
  }

  dispose() {
    this.object.geometry.dispose();
    (this.object.material as THREE.Material).dispose();
  }
}
