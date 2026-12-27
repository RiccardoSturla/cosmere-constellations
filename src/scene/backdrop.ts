import gsap from 'gsap';
import * as THREE from 'three';
import { random } from '../atlas/layout';
import type { Saga, SkyMood } from '../atlas/types';
import { CHART, cloudTexture, makeDust, POLE, turned } from './heavens';
import { SCENERY } from './scenery';
import { attribute, reducedMotion, shared } from './shared';
import type { Draw } from './skylines';

/** Moons a sky can have. The shader needs a fixed number. */
const MOONS = 3;
const COLORS = ['zenith', 'haze', 'horizon', 'mist', 'sun'] as const;

/** Everything behind the stars: dusk, mists, a low sun, the skyline and what floats in the air. */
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
  };
  /** What depends on the world and not on the book. */
  private readonly scenery = {
    storm: { value: 0 },
    toSun: { value: new THREE.Vector3(0, 0, -1) },
    /** Cosine of the size of the sun. */
    sunEdge: { value: 2 },
    moonAt: { value: Array.from({ length: MOONS }, () => new THREE.Vector4(0, 0, -1, 0)) },
    moonColor: { value: Array.from({ length: MOONS }, () => new THREE.Color()) },
    lightA: { value: new THREE.Color() },
    lightB: { value: new THREE.Color() },
    airA: { value: new THREE.Color() },
    airB: { value: new THREE.Color() },
    drift: { value: new THREE.Vector2(0, -1) },
    soft: { value: 0 },
  };
  private skyline: THREE.Mesh | undefined;
  private readonly dust = makeDust();

  constructor(camera: THREE.Camera) {
    this.far.add(this.dome(), this.dust);
    this.ash = this.fallingAsh(camera);
  }

  open(saga: Saga) {
    const { draw, lift = 0, lights, sun, moons, air, storm } = SCENERY[saga.scenery ?? 'spires'];
    const now = this.scenery;
    this.mood.ground.value = saga.scenery ? 1 : 0;
    now.storm.value = storm ? 1 : 0;
    now.toSun.value.set(...sun.at, -1).normalize();
    now.sunEdge.value = sun.size ? Math.cos(sun.size) : 2;
    for (const [i, place] of now.moonAt.value.entries()) {
      const moon = moons[i];
      if (!moon) {
        place.set(0, 0, -1, 0);
        continue;
      }
      const { x, y, z } = new THREE.Vector3(...moon.at, -1).normalize();
      place.set(x, y, z, moon.size);
      now.moonColor.value[i]!.set(moon.color);
    }
    now.lightA.value.set(lights[0]);
    now.lightB.value.set(lights[1]);
    now.airA.value.set(air.tints[0]);
    now.airB.value.set(air.tints[1]);
    now.drift.value.set(...air.drift);
    now.soft.value = air.soft ? 1 : 0;
    if (this.skyline) {
      this.far.remove(this.skyline);
      this.skyline.geometry.dispose();
      (this.skyline.material as THREE.ShaderMaterial).uniforms.map!.value.dispose();
      (this.skyline.material as THREE.Material).dispose();
      this.skyline = undefined;
    }
    if (saga.scenery) {
      this.skyline = this.horizon(draw, lift);
      this.far.add(this.skyline);
    }
  }

  /** The heavens turn around their pole, with the circles drawn on them. */
  update() {
    this.dust.quaternion.setFromAxisAngle(POLE, turned());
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
      uniforms: {
        time: shared.time,
        turn: shared.turn,
        noise: { value: cloudTexture() },
        ...this.mood,
        ...this.scenery,
      },
      vertexShader: /* glsl */ `
        varying vec3 direction;
        void main() {
          direction = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 direction;
        uniform float mistAmount, ground, time, storm, sunEdge;
        uniform vec3 toSun;
        uniform vec4 moonAt[${MOONS}];
        uniform vec3 moonColor[${MOONS}];
        ${CHART}
        uniform sampler2D noise;
        uniform vec3 zenith, haze, horizon, mist, sun;
        // A moon with its dark side. The big ones have seas, and are nearly full.
        void moon(inout vec3 color, vec3 d, vec4 at, vec3 tint) {
          if (at.w <= 0.0) return;
          float near = smoothstep(0.03, 0.09, at.w);
          vec3 from = (d - at.xyz) / at.w;
          float away = acos(clamp(dot(d, at.xyz), -1.0, 1.0)) / at.w;
          float edge = fwidth(away);
          float lit = mix(smoothstep(0.75, 1.15, length(from - vec3(0.42, 0.3, 0.0))),
            smoothstep(2.05, 0.75, length(from - vec3(-0.5, 0.35, 0.0))), near);
          float seas = texture2D(noise, from.xy * 0.16 + at.xy).r * 0.6 + texture2D(noise, from.xy * 0.4).r * 0.4;
          vec3 face = tint * mix(1.0, 0.6 + smoothstep(0.3, 0.7, seas) * 0.5, near);
          color += tint * exp(-away * mix(0.9, 1.5, near)) * mix(0.1, 0.34, near);
          color = mix(color, color * 0.4 + face * (0.1 + lit * mix(0.62, 0.8, near)), 1.0 - smoothstep(1.0 - edge, 1.0, away));
        }
        // Clouds in heaps: rounded on top, and thicker than any noise alone would be.
        float heaps(vec2 at) {
          float sum = 0.0, part = 0.5;
          for (int i = 0; i < 4; i++) {
            sum += part * (1.0 - abs(texture2D(noise, at).r * 2.0 - 1.0));
            at = at * 2.1 + 0.37;
            part *= 0.5;
          }
          return sum;
        }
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

          for (int i = 0; i < ${MOONS}; i++) moon(color, d, moonAt[i], mix(moonColor[i], sun, 0.22));

          if (storm > 0.0 && height < 0.5) {
            // The wall of a great storm. It stands all around, and opens in front of the big moon.
            float side = atan(d.x, -d.z);
            float gap = abs(atan(sin(side - 0.02), cos(side - 0.02)));
            float rise = smoothstep(0.1, 0.62, gap) * (0.8 + 0.2 * sin(side * 2.0 + 0.6));
            vec2 at = vec2(side / 6.2831853 * 2.0 + time * 0.0006, height * 0.62 - time * 0.0004);
            float pile = heaps(at);
            float top = -0.37 + rise * 0.6 + (pile - 0.5) * 0.4;
            float under = top - height;
            float inside = smoothstep(0.0, 0.02, under);
            float folds = heaps(at * 1.7 + vec2(0.0, pile * 0.22));
            float moonlight = exp(-gap * 2.2);
            vec3 wall = mix(haze * 0.95, zenith * 0.9, smoothstep(0.0, 0.34, under));
            wall += haze * (folds - 0.42) * 1.15;
            // The light of the moon catches the edge, more where it is near.
            wall += mix(mist, sun, 0.35) * exp(-max(under, 0.0) * 30.0) * (0.08 + moonlight * 0.5);
            wall += mist * max(folds - 0.5, 0.0) * moonlight * 0.4;
            // Slow, soft lightning inside the wall: it never flashes the whole sky.
            float beat = time * 0.13;
            float where = fract(sin(floor(beat) * 41.7) * 437.5) * 3.2 - 1.2;
            float bolt = pow(max(0.0, sin(fract(beat) * 3.1415927)), 18.0);
            float close = exp(-pow((side - where) * 3.4, 2.0) - pow((height - top + 0.16) * 5.5, 2.0));
            wall += mix(mist, sun, 0.55) * bolt * close * (0.25 + folds * 0.9);
            color = mix(color, wall, inside * 0.94);
          }

          float facing = dot(d, toSun);
          float disc = smoothstep(0.0, 0.0003, facing - sunEdge);
          color += sun * pow(max(facing, 0.0), 18.0) * 0.24 * (1.0 - storm * 0.55);
          color = mix(color, sun, disc * (0.9 - cloud * 0.45));
          color += sun * chart(d) * 0.2 * smoothstep(-0.4, 0.1, height);
          color = mix(color, mix(zenith * 0.42, mix(haze, mist, 0.2), 0.55), ground * smoothstep(-0.45, -0.5, height));
          // A little dither hides the bands of a dark gradient.
          color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
          gl_FragColor = vec4(color, 1.0);
        }`,
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 32), material);
    mesh.renderOrder = -10;
    return mesh;
  }

  /** A silhouette all around, drawn once on a canvas. */
  private horizon(draw: Draw, lift: number) {
    const canvas = document.createElement('canvas');
    canvas.width = 4096;
    canvas.height = 512;
    draw(canvas.getContext('2d')!, canvas.width, canvas.height);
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
        uniforms: { map: { value: map }, ...this.mood, ...this.scenery },
        vertexShader: /* glsl */ `
          varying vec2 at;
          void main() {
            at = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          varying vec2 at;
          uniform sampler2D map;
          uniform vec3 zenith, haze, horizon, mist, lightA, lightB;
          void main() {
            vec4 texel = texture2D(map, at);
            vec3 near = zenith * 0.42;
            vec3 distant = mix(haze, horizon, 0.25) * 0.62;
            vec3 color = mix(near, distant, texel.r);
            float low = 1.0 - smoothstep(0.14, 0.44, at.y);
            color = mix(color, mix(haze, mist, 0.2), 0.55 * low);
            color += lightA * texel.g + lightB * texel.b;
            gl_FragColor = vec4(color, texel.a);
          }`,
      }),
    );
    mesh.position.y = lift - 104;
    mesh.rotation.y = 0;
    mesh.renderOrder = -8;
    return mesh;
  }

  /** Flakes, lights, sand or spores: the scenery says what they look like and where they go. */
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
          ...this.scenery,
          eye: { value: camera.position },
        },
        vertexShader: /* glsl */ `
          attribute vec2 shape;
          uniform float time, scale, ash;
          uniform vec2 drift;
          uniform vec3 eye;
          varying float light, pale;
          void main() {
            // The flakes fill a box that wraps around the viewer.
            vec3 box = vec3(90.0);
            vec3 p = position * box;
            p.xy += time * (1.6 + shape.x * 2.2) * drift;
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
          uniform float soft;
          uniform vec3 airA, airB;
          varying float light, pale;
          void main() {
            if (light <= 0.0) discard;
            float d = length(gl_PointCoord - 0.5) * 2.0;
            // Two tints: dark flakes show against the sun, pale ones against the night.
            float shape = mix(smoothstep(1.0, 0.35, d), pow(max(0.0, 1.0 - d), 2.2) * 1.3, soft);
            gl_FragColor = vec4(mix(airA, airB, pale), light * shape);
          }`,
      }),
    );
    points.renderOrder = 5;
    points.frustumCulled = false;
    return points;
  }
}
