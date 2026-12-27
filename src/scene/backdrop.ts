import gsap from 'gsap';
import * as THREE from 'three';
import { random } from '../atlas/layout';
import type { Saga, SkyMood } from '../atlas/types';
import { CHART, cloudTexture, makeDust, POLE, turned } from './heavens';
import { attribute, reducedMotion, shared } from './shared';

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
    /** 1 on Roshar: lightning far away, three moons, and light that rises instead of ash that falls. */
    storm: { value: 0 },
  };
  private skyline: THREE.Mesh | undefined;
  private readonly dust = makeDust();

  constructor(camera: THREE.Camera) {
    this.far.add(this.dome(), this.dust);
    this.ash = this.fallingAsh(camera);
  }

  open(saga: Saga) {
    this.mood.ground.value = saga.skyline ? 1 : 0;
    this.mood.storm.value = saga.skyline === 'plateaus' ? 1 : 0;
    if (this.skyline) {
      this.far.remove(this.skyline);
      this.skyline.geometry.dispose();
      (this.skyline.material as THREE.ShaderMaterial).uniforms.map!.value.dispose();
      (this.skyline.material as THREE.Material).dispose();
      this.skyline = undefined;
    }
    if (saga.skyline) {
      this.skyline = this.horizon(saga.skyline === 'spires' ? drawSpires : drawPlateaus);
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
      uniforms: { time: shared.time, turn: shared.turn, noise: { value: cloudTexture() }, ...this.mood },
      vertexShader: /* glsl */ `
        varying vec3 direction;
        void main() {
          direction = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 direction;
        uniform float mistAmount, ground, time, storm;
        ${CHART}
        uniform sampler2D noise;
        uniform vec3 zenith, haze, horizon, mist, sun;
        // A small moon with its dark side.
        vec3 moon(vec3 d, vec3 at, float size, vec3 tint) {
          vec3 to = normalize(at);
          float away = acos(clamp(dot(d, to), -1.0, 1.0)) / size;
          float edge = fwidth(away);
          float lit = smoothstep(0.75, 1.15, length((d - to) / size - vec3(0.42, 0.3, 0.0)));
          return tint * ((1.0 - smoothstep(1.0 - edge, 1.0, away)) * (0.1 + lit * 0.55) + exp(-away * 0.9) * 0.1);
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

          if (storm > 0.0) {
            // Slow, soft lightning inside the clouds: it never flashes the whole sky.
            float beat = time * 0.11;
            float where = fract(sin(floor(beat) * 41.7) * 437.5) * 6.2831853;
            float bolt = pow(max(0.0, sin(fract(beat) * 3.1415927)), 24.0);
            float near = pow(max(0.0, cos(atan(d.x, -d.z) - where)), 14.0) * smoothstep(0.42, -0.1, height);
            color += mix(mist, sun, 0.5) * bolt * near * (0.12 + cloud * 0.5) * mistAmount;
            color += moon(d, vec3(0.235, 0.27, -1.0), 0.016, vec3(0.72, 0.56, 0.98)) * storm;
            color += moon(d, vec3(0.105, 0.3, -1.0), 0.025, vec3(0.72, 0.87, 1.0)) * storm;
            color += moon(d, vec3(0.02, 0.245, -1.0), 0.012, vec3(0.56, 0.92, 0.7)) * storm;
          }

          vec3 toSun = normalize(vec3(0.05, -0.2, -1.0));
          float facing = dot(d, toSun);
          float disc = smoothstep(0.0, 0.0003, facing - mix(0.99555, 0.9984, storm));
          color += sun * pow(max(facing, 0.0), 18.0) * 0.24;
          color = mix(color, sun, disc * (0.9 - cloud * 0.45));
          color += sun * chart(d) * 0.2 * smoothstep(-0.4, 0.1, height);
          color = mix(color, mix(zenith * 0.42, mix(haze, mist, 0.2), 0.55), ground * smoothstep(-0.5, -0.56, height));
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
  private horizon(draw: (pen: CanvasRenderingContext2D, width: number, height: number) => void) {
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
          void main() {
            vec4 texel = texture2D(map, at);
            vec3 near = zenith * 0.42;
            vec3 distant = mix(haze, horizon, 0.25) * 0.62;
            vec3 color = mix(near, distant, texel.r);
            float low = 1.0 - smoothstep(0.14, 0.44, at.y);
            color = mix(color, mix(haze, mist, 0.2), 0.55 * low);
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
          storm: this.mood.storm,
          eye: { value: camera.position },
        },
        vertexShader: /* glsl */ `
          attribute vec2 shape;
          uniform float time, scale, ash, storm;
          uniform vec3 eye;
          varying float light, pale;
          void main() {
            // The flakes fill a box that wraps around the viewer.
            vec3 box = vec3(90.0);
            vec3 p = position * box;
            p.y -= time * (1.6 + shape.x * 2.2) * mix(1.0, -0.4, storm);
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
          uniform float storm;
          varying float light, pale;
          void main() {
            if (light <= 0.0) discard;
            float d = length(gl_PointCoord - 0.5) * 2.0;
            // Dark flakes show against the sun, pale ones against the night.
            vec3 flake = mix(vec3(0.1, 0.06, 0.08), vec3(0.72, 0.65, 0.68), pale);
            float shape = mix(smoothstep(1.0, 0.35, d), pow(max(0.0, 1.0 - d), 2.2) * 1.3, storm);
            gl_FragColor = vec4(mix(flake, vec3(0.78, 0.93, 1.0), storm), light * shape);
          }`,
      }),
    );
    points.renderOrder = 5;
    points.frustumCulled = false;
    return points;
  }
}

/** Red holds the distance: the shader fades far rows into the haze. */
const depth = (distance: number) => `rgb(${Math.round(distance * 255)},0,0)`;

/** A city of spires, with the palace of a thousand spires in front of the sun. */
function drawSpires(pen: CanvasRenderingContext2D, width: number, height: number) {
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
  const row = (distance: number, base: number, tall: number, step: number) => {
    pen.fillStyle = depth(distance);
    pen.fillRect(0, base, width, height);
    for (let x = 0; x < width; x += step * (0.45 + next())) {
      // Few tall towers among many low ones, all slender.
      const top = tall * (0.3 + next() ** 3 * 1.3);
      spire(x, base + 2, top, Math.min(step * 0.34, 3 + top * 0.075));
    }
  };
  row(1, 334, 120, 17);
  row(0.55, 376, 128, 24);
  pen.fillStyle = depth(0.157);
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
}

/** Bare plateaus cut by chasms, with a few bridges between them. */
function drawPlateaus(pen: CanvasRenderingContext2D, width: number, height: number) {
  const next = random(61);
  const row = (distance: number, base: number, tall: number, step: number, bridges: boolean) => {
    pen.fillStyle = depth(distance);
    let x = -step;
    let before: [number, number] | undefined;
    while (x < width) {
      const wide = step * (0.6 + next() * 1.5);
      const top = base - tall * (0.35 + next() * 0.65);
      const lean = 3 + next() * step * 0.12;
      // Flat tops with small steps, as wind and rain would leave them.
      pen.beginPath();
      pen.moveTo(x - lean, height);
      pen.lineTo(x, top + 6 + next() * 8);
      pen.lineTo(x + wide * (0.08 + next() * 0.1), top);
      pen.lineTo(x + wide * (0.4 + next() * 0.3), top + next() * 4);
      pen.lineTo(x + wide * 0.9, top + 2 + next() * 5);
      pen.lineTo(x + wide, top + 10 + next() * 12);
      pen.lineTo(x + wide + lean, height);
      pen.fill();
      if (bridges && before && next() > 0.45) {
        pen.beginPath();
        pen.moveTo(before[0] - 8, before[1] + 5);
        pen.lineTo(x + 10, top + 7);
        pen.lineTo(x + 10, top + 11);
        pen.lineTo(before[0] - 8, before[1] + 9);
        pen.fill();
      }
      before = [x + wide * 0.92, top + 4];
      x += wide + step * (0.1 + next() * 0.22);
    }
  };
  row(1, 366, 70, 46, false);
  row(0.62, 392, 74, 64, true);
  row(0.28, 424, 72, 96, true);
  row(0, 462, 70, 150, true);
}
