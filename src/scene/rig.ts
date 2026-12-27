import gsap from 'gsap';
import * as THREE from 'three';
import { reducedMotion } from './shared';

interface Limits {
  pitch: readonly [number, number];
  distance: readonly [number, number];
}

export interface Shot {
  yaw?: number;
  pitch?: number;
  distance?: number;
  x?: number;
  y?: number;
  z?: number;
}

/** The camera: it orbits a point, follows the finger exactly, keeps its speed on release and flies to shots. */
export class Rig {
  readonly camera: THREE.PerspectiveCamera;
  readonly at = { yaw: 0.5, pitch: 0.12, distance: 440, x: 0, y: 0, z: 0 };
  /** Pixels by which the free part of the screen is off centre. */
  private readonly shift = { x: 0, y: 0 };
  private spin = { yaw: 0, pitch: 0 };
  private held = false;
  private idle = 0;
  /** A slow sway when nobody touches the sky. */
  private sway = 0;
  swaying = true;

  constructor(
    private readonly limits: Limits,
    fov = 50,
  ) {
    this.camera = new THREE.PerspectiveCamera(fov, 1, 0.5, 1200);
  }

  fly(shot: Shot, duration = 1.5) {
    this.spin = { yaw: 0, pitch: 0 };
    this.idle = 0;
    // Take the short way round.
    const turn = Math.PI * 2;
    if (shot.yaw !== undefined) shot.yaw += Math.round((this.at.yaw - shot.yaw) / turn) * turn;
    gsap.to(this.at, {
      ...shot,
      duration: reducedMotion() ? 0 : duration,
      ease: 'power3.inOut',
      overwrite: true,
    });
  }

  /** Flies a long way: the camera steps back, moves and comes close again. */
  travel(shot: Required<Pick<Shot, 'x' | 'y' | 'z' | 'distance'>> & Shot, duration: number) {
    const { at } = this;
    const gap = Math.hypot(shot.x - at.x, shot.y - at.y, shot.z - at.z);
    const { distance, ...place } = shot;
    const start = at.distance;
    const peak = Math.max(start, distance) + gap * 0.45;
    this.fly(place, duration);
    if (reducedMotion()) {
      at.distance = distance;
      return;
    }
    if (gap < 1) {
      gsap.to(at, { distance, duration, ease: 'power3.inOut' });
      return;
    }
    gsap.to(at, {
      keyframes: { distance: [start, peak, distance], easeEach: 'sine.inOut' },
      duration,
      ease: 'none',
    });
  }

  /** Goes somewhere at once. */
  jump(shot: Shot) {
    gsap.killTweensOf(this.at);
    this.spin = { yaw: 0, pitch: 0 };
    Object.assign(this.at, shot);
  }

  shiftTo(x: number, y: number) {
    gsap.to(this.shift, { x, y, duration: reducedMotion() ? 0 : 0.6, ease: 'power3.out', overwrite: true });
  }

  grab() {
    this.held = true;
    this.spin = { yaw: 0, pitch: 0 };
    gsap.killTweensOf(this.at);
  }

  /** Follows the pointer one to one, with some resistance past the limits. */
  drag(dx: number, dy: number, seconds: number) {
    const [low, high] = this.limits.pitch;
    const yaw = -dx * 0.005;
    const past = this.at.pitch < low || this.at.pitch > high;
    const pitch = dy * 0.0042 * (past ? 0.25 : 1);
    this.at.yaw += yaw;
    this.at.pitch += pitch;
    const blend = 0.4;
    const time = Math.max(seconds, 0.004);
    this.spin.yaw += (yaw / time - this.spin.yaw) * blend;
    this.spin.pitch += (pitch / time - this.spin.pitch) * blend;
    this.idle = 0;
  }

  /** `rested` is true when the pointer stopped before letting go: then there is no throw. */
  release(rested: boolean) {
    this.held = false;
    if (rested || reducedMotion()) this.spin = { yaw: 0, pitch: 0 };
  }

  zoom(factor: number) {
    gsap.killTweensOf(this.at);
    const [near, far] = this.limits.distance;
    this.at.distance = Math.min(far, Math.max(near, this.at.distance * factor));
    this.idle = 0;
  }

  update(delta: number, width: number, height: number) {
    this.idle += delta;
    if (!this.held) {
      this.at.yaw += this.spin.yaw * delta;
      this.at.pitch += this.spin.pitch * delta;
      const slow = Math.exp(-delta * 3.6);
      this.spin.yaw *= slow;
      this.spin.pitch *= slow;
      const [low, high] = this.limits.pitch;
      const inside = Math.min(high, Math.max(low, this.at.pitch));
      this.at.pitch += (inside - this.at.pitch) * (1 - Math.exp(-delta * 10));
    }
    const drifting = this.swaying && !this.held && this.idle > 5 && !reducedMotion();
    if (drifting) this.sway += delta;
    const yaw = this.at.yaw + Math.sin(this.sway * 0.13) * 0.16;
    const { pitch, distance, x, y, z } = this.at;
    const flat = Math.cos(pitch) * distance;
    this.camera.position.set(
      x + Math.sin(yaw) * flat,
      y + Math.sin(pitch) * distance,
      z + Math.cos(yaw) * flat,
    );
    this.camera.lookAt(x, y, z);
    this.camera.aspect = width / height;
    this.camera.setViewOffset(width, height, this.shift.x, this.shift.y, width, height);
    this.camera.updateMatrixWorld();
  }
}
