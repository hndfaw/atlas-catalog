import { compactNumber, formatNumber } from './formatNumber';

describe('number formatting', () => {
  it.each([
    [0, '0'],
    [1200, '1,200'],
    [42_000_000, '42,000,000'],
    [1.7, '2'],
    [-1, '—'],
    [Number.NaN, '—'],
    [Number.POSITIVE_INFINITY, '—'],
  ])('formats %s as %s', (value, expected) => {
    expect(formatNumber(value)).toBe(expected);
  });

  it('provides a compact representation for dense metrics', () => {
    expect(compactNumber(1200)).toBe('1.2K');
    expect(compactNumber(25_000_000)).toBe('25M');
    expect(compactNumber(-5)).toBe('—');
  });
});
