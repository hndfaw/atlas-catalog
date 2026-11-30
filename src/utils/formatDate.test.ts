import { daysSince, formatDate } from './formatDate';

describe('catalog date formatting', () => {
  it('uses a stable UTC date independent of the local machine zone', () => {
    expect(formatDate('2025-03-09T01:30:00.000Z')).toBe('Mar 9, 2025');
  });

  it('returns an explicit label for invalid dates', () => {
    expect(formatDate('not-a-date')).toBe('Unknown date');
    expect(daysSince('not-a-date')).toBeNull();
  });

  it('computes the floored elapsed day count from an injected clock', () => {
    const now = new Date('2025-01-10T12:00:00.000Z');
    expect(daysSince('2025-01-08T11:59:59.000Z', now)).toBe(2);
    expect(daysSince('2025-01-09T12:00:01.000Z', now)).toBe(0);
    expect(daysSince('2025-01-12T12:00:00.000Z', now)).toBe(0);
  });
});
