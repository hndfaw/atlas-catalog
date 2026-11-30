import { choose, seededRandom } from './random';

describe('seeded random helpers', () => {
  it('returns the same sequence for the same seed', () => {
    const left = seededRandom(2026);
    const right = seededRandom(2026);
    expect(Array.from({ length: 8 }, left)).toEqual(Array.from({ length: 8 }, right));
  });

  it('returns a different sequence for a different seed', () => {
    const left = seededRandom(17);
    const right = seededRandom(18);
    expect(Array.from({ length: 5 }, left)).not.toEqual(Array.from({ length: 5 }, right));
  });

  it.each([0, 1, 42, 20261130])('keeps generated values in the unit interval for seed %i', (seed) => {
    const random = seededRandom(seed);
    for (let index = 0; index < 100; index += 1) {
      const value = random();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });

  it('selects one of the supplied values', () => {
    const random = seededRandom(23);
    const items = ['north', 'south', 'east', 'west'];
    for (let index = 0; index < 25; index += 1) expect(items).toContain(choose(items, random));
  });

  it('supports a single-item selection', () => {
    expect(choose(['only'], seededRandom(3))).toBe('only');
  });
});
