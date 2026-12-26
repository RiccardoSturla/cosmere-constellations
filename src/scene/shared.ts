import * as THREE from 'three';

// Shaders mix colours as they are written in the data, so three.js must not convert them.
THREE.ColorManagement.enabled = false;

/** Uniforms shared by every material of the scene. */
export const shared = {
  time: { value: 0 },
  /** Angle of the turning heavens, in radians. */
  turn: { value: 0 },
  /** Device pixels for each CSS pixel. */
  scale: { value: 1 },
  /** Drawing buffer size. */
  viewport: { value: new THREE.Vector2(1, 1) },
};

/** Premultiplied colour: alpha covers the sky, colour without alpha adds light to it. */
export const ink = {
  transparent: true,
  depthTest: false,
  depthWrite: false,
  blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneMinusSrcAlphaFactor,
} as const;

/** Light added over the sky: no depth, no sorting. */
export const glow = {
  transparent: true,
  depthTest: false,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
} as const;

export function attribute(
  geometry: THREE.BufferGeometry,
  name: string,
  data: ArrayLike<number>,
  size: number,
) {
  const buffer = new THREE.BufferAttribute(Float32Array.from(data), size);
  geometry.setAttribute(name, buffer);
  return buffer;
}

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
