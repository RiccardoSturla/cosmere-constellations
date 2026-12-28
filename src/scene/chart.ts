/*
 * The composition of the star chart: where each painting goes, on a frame measured in pixels of a common screen. The
 * figures overlap on purpose, so that together they make one scene.
 */

export interface Spot {
  /** Middle of the painting and its width. */
  at: [number, number];
  width: number;
  /** Towards the eye, or away from it: it shows when the chart turns. */
  depth?: number;
  turn?: number;
  mirrored?: boolean;
  /** Where the name goes, from the world: right, down and degrees. */
  name: [number, number, number];
}

export interface Chart {
  frame: [number, number];
  spots: Record<string, Spot>;
}

/** Pixels of the frame for each unit of space. */
export const PIXELS = 7.6;

/** In the order they are painted: the first ones are behind. */
export const CHARTS: Record<'wide' | 'tall' | 'low', Chart> = {
  wide: {
    frame: [1440, 900],
    spots: {
      nalthis: { at: [1010, 590], width: 800, depth: -12, name: [-16, 36, -6] },
      canticle: { at: [1262, 178], width: 500, depth: -9, name: [0, 64, 0] },
      taldain: { at: [105, 472], width: 280, depth: -8, name: [14, -30, -9] },
      threnody: { at: [245, 200], width: 520, depth: -5, name: [6, 62, 0] },
      komashi: { at: [950, 258], width: 370, mirrored: true, name: [-14, 32, -8] },
      scadrial: { at: [672, 226], width: 480, depth: 3, name: [66, -4, -10] },
      roshar: { at: [350, 470], width: 440, depth: 5, name: [2, -31, -11] },
      sel: { at: [592, 742], width: 330, depth: 4, name: [-46, -12, -10] },
      lumar: { at: [1255, 478], width: 400, depth: 4, name: [62, -12, -11] },
      'first-of-the-sun': { at: [1215, 725], width: 430, depth: 8, name: [-20, 34, 0] },
    },
  },
  tall: {
    frame: [384, 430],
    spots: {
      nalthis: { at: [232, 312], width: 300, depth: -6, name: [0, 20, 0] },
      canticle: { at: [318, 62], width: 172, depth: -5, name: [0, 30, 0] },
      threnody: { at: [88, 58], width: 180, depth: -3, name: [24, 23, 0] },
      taldain: { at: [42, 216], width: 100, depth: -3, name: [-14, -17, 0] },
      komashi: { at: [278, 152], width: 138, mirrored: true, name: [14, 18, 0] },
      scadrial: { at: [196, 72], width: 150, depth: 2, name: [0, -16, 0] },
      roshar: { at: [104, 210], width: 160, depth: 2, name: [-18, -17, 0] },
      sel: { at: [66, 338], width: 128, depth: 2, name: [10, -18, 0] },
      lumar: { at: [328, 246], width: 142, depth: 2, name: [18, -17, 0] },
      'first-of-the-sun': { at: [316, 358], width: 156, depth: 3, name: [-46, 2, 0] },
    },
  },
  low: {
    frame: [430, 270],
    spots: {
      nalthis: { at: [300, 186], width: 232, depth: -5, name: [0, 17, 0] },
      canticle: { at: [372, 52], width: 142, depth: -4, name: [-2, 26, 0] },
      taldain: { at: [30, 176], width: 80, depth: -3, name: [-4, -16, 0] },
      threnody: { at: [66, 48], width: 130, depth: -2, name: [18, 20, 0] },
      komashi: { at: [282, 60], width: 112, mirrored: true, name: [-4, 17, 0] },
      scadrial: { at: [164, 56], width: 118, depth: 2, name: [28, -12, 0] },
      roshar: { at: [104, 162], width: 132, depth: 2, name: [-2, -16, 0] },
      sel: { at: [140, 226], width: 98, depth: 2, name: [-24, -10, 0] },
      lumar: { at: [378, 164], width: 112, depth: 2, name: [-36, -2, 0] },
      'first-of-the-sun': { at: [368, 222], width: 126, depth: 3, name: [-40, 8, 0] },
    },
  },
};
