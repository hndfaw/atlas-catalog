import { clearRecordedAnalytics, getRecordedAnalytics, trackSearchPerformed } from './analytics';

describe('search analytics', () => {
  beforeEach(() => clearRecordedAnalytics());

  it('records the event payload and dispatches it to app listeners', () => {
    const listener = vi.fn();
    window.addEventListener('atlas:analytics', listener);

    trackSearchPerformed({ query: 'orders', filterCount: 2, page: 3, source: 'facet' });

    expect(getRecordedAnalytics()).toHaveLength(1);
    expect(getRecordedAnalytics()[0]).toMatchObject({ name: 'search_performed', payload: { query: 'orders', filterCount: 2, page: 3, source: 'facet' } });
    expect(Number.isNaN(Date.parse(getRecordedAnalytics()[0].occurredAt))).toBe(false);
    expect(listener).toHaveBeenCalledTimes(1);
    window.removeEventListener('atlas:analytics', listener);
  });

  it('keeps recorded payloads isolated from later caller mutation', () => {
    const payload = { query: 'accounts', filterCount: 0, page: 1, source: 'typing' as const };
    trackSearchPerformed(payload);
    payload.query = 'changed later';

    expect(getRecordedAnalytics()[0].payload.query).toBe('accounts');
  });

  it('returns a defensive array and clears prior events', () => {
    trackSearchPerformed({ query: '', filterCount: 0, page: 1, source: 'url' });
    const events = getRecordedAnalytics();
    events.pop();
    expect(getRecordedAnalytics()).toHaveLength(1);
    clearRecordedAnalytics();
    expect(getRecordedAnalytics()).toEqual([]);
  });
});
