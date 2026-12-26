import type { BondKind } from './types';

/**
 * Colour is never the only cue: `pattern` is the index of the line drawn by the bond shader,
 * and `swatch` is the same line as an SVG path for lists and legend (24 by 10).
 */
export const KINDS: Record<
  BondKind,
  { name: string; color: string; pattern: number; swatch: { d: string; dash?: string; width?: number } }
> = {
  alliance: { name: 'Alliance', color: '#8fc1ff', pattern: 0, swatch: { d: 'M1 5H23' } },
  family: { name: 'Family', color: '#ffc95c', pattern: 1, swatch: { d: 'M1 3H23M1 7H23' } },
  love: { name: 'Love', color: '#ff9cc4', pattern: 2, swatch: { d: 'M3 5H22', dash: '0 6', width: 4 } },
  mentor: { name: 'Mentor', color: '#62dcbc', pattern: 3, swatch: { d: 'M1 5H23', dash: '5 4' } },
  conflict: {
    name: 'Conflict',
    color: '#ff7448',
    pattern: 4,
    swatch: { d: 'M1 8L5 2L9 8L13 2L17 8L21 2L23 5' },
  },
  self: { name: 'Same person', color: '#ffffff', pattern: 5, swatch: { d: 'M1 5H23', dash: '1 3' } },
};
