import * as THREE from 'three';
import type { SkyMood } from '../atlas/types';
import { cloudTexture } from './heavens';
import { shared } from './shared';

/** A bank of mist over the whole screen: it hides the change from a sky to the space around its world. */
export class Mist {
  /** 0 clear, 1 nothing can be seen. */
  readonly amount = { value: 0 };
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.Camera();
  private readonly dark = { value: new THREE.Color() };
  private readonly pale = { value: new THREE.Color() };

  constructor() {
    const triangle = new THREE.BufferGeometry();
    triangle.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    const mesh = new THREE.Mesh(
      triangle,
      new THREE.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          amount: this.amount,
          dark: this.dark,
          pale: this.pale,
          time: shared.time,
          viewport: shared.viewport,
          noise: { value: cloudTexture() },
        },
        vertexShader: /* glsl */ `
          varying vec2 at;
          void main() {
            at = position.xy * 0.5;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          varying vec2 at;
          uniform float amount, time;
          uniform vec2 viewport;
          uniform vec3 dark, pale;
          uniform sampler2D noise;
          void main() {
            vec2 p = at * viewport / max(viewport.x, viewport.y);
            // The banks grow while they close, as if flying into them.
            float slow = texture2D(noise, p * (0.75 - amount * 0.3) + time * 0.006).r;
            float fast = texture2D(noise, p * (1.9 - amount * 0.8) - time * 0.011 + slow * 0.25).r;
            float bank = clamp(slow * 0.65 + fast * 0.45, 0.0, 1.0);
            float cover = smoothstep(bank - 0.28, bank + 0.28, amount * 1.6 - 0.3);
            gl_FragColor = vec4(mix(dark, pale, smoothstep(0.3, 0.85, bank)), cover);
          }`,
      }),
    );
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }

  setMood({ haze, mist }: SkyMood) {
    this.dark.value.set(haze);
    this.pale.value.set(mist);
  }

  prepare(renderer: THREE.WebGLRenderer) {
    return renderer.compileAsync(this.scene, this.camera);
  }

  draw(renderer: THREE.WebGLRenderer) {
    if (this.amount.value <= 0) return;
    renderer.autoClear = false;
    renderer.render(this.scene, this.camera);
    renderer.autoClear = true;
  }
}
