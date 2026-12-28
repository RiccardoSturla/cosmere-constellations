import { describe, expect, it } from 'vitest';
import { plain, slip } from './spelling';

describe('slip', () => {
  it('forgives a letter too many, missing, wrong or out of place', () => {
    for (const wrong of ['kelsierr', 'kelser', 'kalsier', 'kesleir']) {
      expect(slip(wrong, 'Kelsier')).toBeDefined();
    }
  });

  it('measures the nearest word of a longer name', () => {
    expect(slip('ruller', 'The Lord Ruler')).toBe(1);
    expect(slip('tresty', 'Dockson')).toBeUndefined();
  });

  it('is stricter with short words, and silent with very short ones', () => {
    expect(slip('sasd', 'Sazed')).toBeUndefined();
    expect(slip('vi', 'Vin')).toBeUndefined();
  });

  it('ignores capitals and accents', () => {
    expect(plain('ÉLÈNE')).toBe('elene');
    expect(slip('elene', 'Élène')).toBe(0);
  });
});
