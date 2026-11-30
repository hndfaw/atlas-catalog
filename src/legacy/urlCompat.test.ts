import type { SearchState } from './searchTypes';
import { normalizeLegacySearch, parseSearchState, serializeSearchState } from './urlCompat';

describe('search URL compatibility', () => {
  it('uses the product defaults for an empty URL', () => {
    expect(parseSearchState('')).toEqual({
      query: '', filters: [], sort: 'updated', page: 1, pageSize: 20,
    });
  });

  it('reads query, repeated filters, sort, and page', () => {
    expect(parseSearchState('?q=monthly+revenue&f=owner%3Aalex&f=tag%3Apii&sort=name&page=3')).toEqual({
      query: 'monthly revenue',
      filters: ['owner:alex', 'tag:pii'],
      sort: 'name',
      page: 3,
      pageSize: 20,
    });
  });

  it('accepts a search string without a leading question mark', () => {
    expect(parseSearchState('q=orders')).toMatchObject({ query: 'orders', page: 1 });
  });

  it('deduplicates repeated filters while preserving their first-seen order', () => {
    expect(parseSearchState('?f=tag%3Apii&f=tag%3Apii&f=owner%3Aalex').filters)
      .toEqual(['tag:pii', 'owner:alex']);
  });

  it('loads legacy comma-separated filters', () => {
    expect(parseSearchState('?filters=owner%3Aalex%2Ctag%3Apii').filters)
      .toEqual(['owner:alex', 'tag:pii']);
  });

  it('uses repeated filters when both URL formats are present', () => {
    expect(parseSearchState('?f=tag%3Apublic&filters=owner%3Aalex').filters).toEqual(['tag:public']);
  });

  it.each(['', '0', '-4', '2.5', 'bad'])('normalizes invalid page value %j', (page) => {
    expect(parseSearchState(`?page=${encodeURIComponent(page)}`).page).toBe(1);
  });

  it.each(['', 'random', 'newest'])('uses the default sort for unsupported value %j', (sort) => {
    expect(parseSearchState(`?sort=${encodeURIComponent(sort)}`).sort).toBe('updated');
  });

  it('serializes filters as repeated parameters', () => {
    const state: SearchState = {
      query: 'customer health',
      filters: ['owner:alex', 'tag:pii'],
      sort: 'updated',
      page: 2,
      pageSize: 20,
    };
    const params = new URLSearchParams(serializeSearchState(state));
    expect(params.get('q')).toBe('customer health');
    expect(params.getAll('f')).toEqual(state.filters);
    expect(params.get('sort')).toBe('updated');
    expect(params.get('page')).toBe('2');
    expect(params.has('filters')).toBe(false);
  });

  it('round-trips canonical search state', () => {
    const state: SearchState = {
      query: 'event history',
      filters: ['tag:gdpr', 'owner:owner-03'],
      sort: 'popularity',
      page: 4,
      pageSize: 20,
    };
    expect(parseSearchState(serializeSearchState(state))).toEqual(state);
  });

  it('leaves an already canonical URL unchanged', () => {
    const search = '?q=orders&f=tag%3Afinance&sort=updated&page=1';
    expect(normalizeLegacySearch(search)).toBe(search.slice(1));
  });

  it('normalizes legacy filters and preserves the other search state', () => {
    const normalized = normalizeLegacySearch('?q=orders&filters=owner%3Aalex%2Ctag%3Apii&sort=name&page=2');
    const params = new URLSearchParams(normalized);
    expect(params.get('q')).toBe('orders');
    expect(params.getAll('f')).toEqual(['owner:alex', 'tag:pii']);
    expect(params.get('sort')).toBe('name');
    expect(params.get('page')).toBe('2');
    expect(params.has('filters')).toBe(false);
  });
});
