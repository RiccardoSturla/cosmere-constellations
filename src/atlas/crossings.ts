import type { Crossing } from './types';

/**
 * Bonds that travel between sagas, and characters who do it in person.
 *
 * {
 *   between: ['mistborn-era-1/someone', 'stormlight-archive/someone'],
 *   stages: [{ after: { 'mistborn-era-1': 3, 'stormlight-archive': 1 }, kind: 'self', text: '...' }],
 * }
 */
export const crossings: Crossing[] = [];
