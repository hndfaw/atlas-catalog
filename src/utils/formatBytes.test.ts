import { formatBytes } from './formatBytes';

describe('byte formatting', () => {
  it.each([
    [0, '0 B'],
    [1, '1 B'],
    [1023, '1023 B'],
    [1024, '1.00 KB'],
    [10_485_760, '10.0 MB'],
    [1_073_741_824, '1.00 GB'],
    [1_099_511_627_776, '1.00 TB'],
    [Number.POSITIVE_INFINITY, '—'],
    [-1, '—'],
    [Number.NaN, '—'],
  ])('formats %s bytes as %s', (value, expected) => {
    expect(formatBytes(value)).toBe(expected);
  });
});
