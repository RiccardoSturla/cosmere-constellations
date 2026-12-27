import type { SceneryId } from '../atlas/types';
import * as skylines from './skylines';

export interface Scenery {
  draw: skylines.Draw;
  /** Raises a low skyline, so that it can be seen above the lower edge of the screen. */
  lift?: number;
  /** Colours of the two kinds of light in the drawing. */
  lights: [string, string];
  /** Where the sun stands (right, up) and its size in radians. No size, no sun. */
  sun: { at: [number, number]; size: number };
  /** At most three. Their colours mix with the light of the mood. */
  moons: { at: [number, number]; size: number; color: string }[];
  /** What floats around the reader. */
  air: {
    /** Two tints: flakes take one or the other. */
    tints: [string, string];
    /** Speed to the right and up. */
    drift: [number, number];
    /** Lights are soft, flakes have an edge. */
    soft: boolean;
  };
  /** A wall of cloud with lightning inside. */
  storm?: boolean;
}

const LOW_SUN: Scenery['sun'] = { at: [0.05, -0.2], size: 0.0944 };
const NO_SUN: Scenery['sun'] = { at: [0.05, -0.2], size: 0 };
const ASH: Scenery['air'] = { tints: ['#1a0f14', '#b8a6ad'], drift: [0, -1], soft: false };

/** Everything that changes from one sky to the next, except the colours of its books. */
export const SCENERY: Record<SceneryId, Scenery> = {
  spires: { draw: skylines.spires, lights: ['#000000', '#000000'], sun: LOW_SUN, moons: [], air: ASH },
  afterlife: {
    draw: skylines.afterlife,
    lights: ['#dbe9ff', '#dbe9ff'],
    sun: NO_SUN,
    moons: [],
    air: { tints: ['#cfdcf5', '#ffffff'], drift: [0.2, 0.25], soft: true },
  },
  elendel: {
    draw: skylines.elendel,
    lights: ['#ffc970', '#ffc970'],
    sun: { at: [-0.3, -0.13], size: 0.05 },
    moons: [],
    air: { tints: ['#cfd6d2', '#ffffff'], drift: [0.5, -0.5], soft: true },
  },
  storm: {
    draw: skylines.windblades,
    lights: ['#a8e6ff', '#a8e6ff'],
    sun: NO_SUN,
    moons: [
      { at: [0.05, -0.12], size: 0.115, color: '#5aa6dc' },
      { at: [0.27, 0.24], size: 0.021, color: '#a27cf0' },
      { at: [-0.3, 0.17], size: 0.03, color: '#63d29a' },
    ],
    air: { tints: ['#9fe0ff', '#e8f8ff'], drift: [0.6, 0.4], soft: true },
    storm: true,
  },
  elantris: {
    draw: skylines.elantris,
    lift: 10,
    lights: ['#f2fbff', '#ffcf85'],
    sun: NO_SUN,
    moons: [{ at: [-0.44, 0.27], size: 0.03, color: '#dfe8ea' }],
    air: { tints: ['#eafcff', '#ffffff'], drift: [0, 0.3], soft: true },
  },
  palace: {
    draw: skylines.palace,
    lift: 16,
    lights: ['#ffb95a', '#ffb95a'],
    sun: { at: [0, -0.17], size: 0.12 },
    moons: [],
    air: { tints: ['#ffb08a', '#ffe0c0'], drift: [0.5, -0.35], soft: false },
  },
  tropics: {
    draw: skylines.tropics,
    lift: 30,
    lights: ['#ff5fa8', '#3fd8cf'],
    sun: { at: [0.02, -0.17], size: 0.1 },
    moons: [],
    air: { tints: ['#ffb3dc', '#9ff0ea'], drift: [0.2, 0.2], soft: true },
  },
  dunes: {
    draw: skylines.dunes,
    lift: 44,
    lights: ['#fffdf2', '#fffdf2'],
    sun: { at: [0.16, 0.24], size: 0.036 },
    moons: [],
    air: { tints: ['#fff6df', '#ffffff'], drift: [2.6, -0.15], soft: true },
  },
  forest: {
    draw: skylines.forest,
    lift: 18,
    lights: ['#8dffc4', '#ff4a3a'],
    sun: NO_SUN,
    moons: [],
    air: { tints: ['#8fd9b4', '#d8ffe9'], drift: [0.35, 0.12], soft: true },
  },
  islands: {
    draw: skylines.islands,
    lift: 26,
    lights: ['#ffeeb0', '#ffeeb0'],
    sun: { at: [-0.3, -0.08], size: 0.05 },
    moons: [],
    air: { tints: ['#ffe9a8', '#ffffff'], drift: [0.3, 0.2], soft: true },
  },
  spores: {
    draw: skylines.spores,
    lift: 44,
    lights: ['#a8ffc4', '#ffd98a'],
    sun: NO_SUN,
    moons: [
      { at: [0.06, 0.0], size: 0.15, color: '#3f9f6c' },
      { at: [-0.62, 0.12], size: 0.08, color: '#b0485a' },
      { at: [0.66, 0.2], size: 0.07, color: '#5670c8' },
    ],
    air: { tints: ['#6fe39a', '#c4ffd2'], drift: [0.1, -0.55], soft: true },
  },
  hion: {
    draw: skylines.hion,
    lift: 36,
    lights: ['#ff4fc0', '#3fdcf2'],
    sun: NO_SUN,
    moons: [],
    air: { tints: ['#0a0714', '#241a3c'], drift: [0.15, 0.5], soft: true },
  },
  dawn: {
    draw: skylines.dawn,
    lift: 34,
    lights: ['#ffb04a', '#ffe9b0'],
    sun: { at: [0.02, -0.34], size: 0.32 },
    moons: [],
    air: { tints: ['#ff9a3a', '#ffe0a0'], drift: [0.5, 0.9], soft: true },
  },
  trenches: {
    draw: skylines.trenches,
    lift: 34,
    lights: ['#ffd27a', '#ff8f7a'],
    sun: { at: [0.02, -0.12], size: 0.07 },
    moons: [],
    air: { tints: ['#ffe0a8', '#ffffff'], drift: [0.5, -0.2], soft: true },
  },
  reef: {
    draw: skylines.reef,
    lift: 38,
    lights: ['#bff5e6', '#ffd27a'],
    sun: NO_SUN,
    moons: [{ at: [0.05, -0.02], size: 0.05, color: '#d8fff0' }],
    air: { tints: ['#c8f5ea', '#ffffff'], drift: [1.4, -0.9], soft: true },
    storm: true,
  },
  embers: {
    draw: skylines.embers,
    lift: 52,
    lights: ['#ff8a3a', '#ffd98a'],
    sun: NO_SUN,
    moons: [],
    air: { tints: ['#ff7a2a', '#ffc27a'], drift: [0.15, 0.3], soft: true },
  },
};
