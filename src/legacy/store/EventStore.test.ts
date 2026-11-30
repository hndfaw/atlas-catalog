import type { DatasetRecord, FacetCounts, SearchRequest, SearchResponse } from '../../api/contract';
import type { SearchPerformedPayload } from '../searchTypes';
import { EventStore } from './EventStore';

const emptyFacets: FacetCounts = { owner: [], tag: [], domain: [], platform: [], classification: [] };

function makeResult(name: string): DatasetRecord {
  return {
    urn: `urn:atlas:dataset:${name}`,
    name,
    description: 'Dataset for store tests',
    owner: { id: 'owner-test', displayName: 'Test Owner', email: 'owner@example.com', team: 'Testing' },
    domain: 'Testing',
    tags: ['quality'],
    updatedAt: '2025-02-01T00:00:00.000Z',
    createdAt: '2025-01-01T00:00:00.000Z',
    rowCount: 1,
    sizeBytes: 10,
    platform: 'Warehouse',
    path: `testing/${name}`,
    classification: 'internal',
    certified: false,
    popularity: 1,
    columns: [],
  };
}

function response(request: SearchRequest, names: string[] = ['current']): SearchResponse {
  return {
    results: names.map(makeResult),
    total: 41,
    page: request.page,
    pageSize: request.pageSize,
    facets: {
      ...emptyFacets,
      tag: [{ value: 'quality', label: 'quality', count: 41 }],
      owner: [{ value: 'owner-test', label: 'Test Owner', count: 41 }],
    },
    appliedFilters: [...request.filters],
  };
}

function resetUrl(search = ''): void {
  window.history.replaceState({}, '', `/${search}`);
}

describe('legacy search event store', () => {
  beforeEach(() => resetUrl());

  it('reads its initial state from the current URL', () => {
    resetUrl('?q=orders&f=tag%3Apii&sort=name&page=3');
    const store = new EventStore({ listenForHistory: false });
    expect(store.getSnapshot().state).toEqual({
      query: 'orders', filters: ['tag:pii'], sort: 'name', page: 3, pageSize: 20,
    });
    store.dispose();
  });

  it('replaces old bookmark format with the canonical repeated-filter URL', () => {
    resetUrl('?filters=owner%3Aalex%2Ctag%3Apii&sort=updated&page=2');
    const store = new EventStore({ listenForHistory: false });
    expect(window.location.search).toContain('f=owner%3Aalex');
    expect(window.location.search).not.toContain('filters=');
    expect(store.getSnapshot().state.filters).toEqual(['owner:alex', 'tag:pii']);
    store.dispose();
  });

  it('publishes store snapshots to subscribers', () => {
    const store = new EventStore({ listenForHistory: false });
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);
    void store.searchFromQuery('accounts', 'typing');
    expect(listener).toHaveBeenCalled();
    unsubscribe();
    store.dispose();
  });

  it('resets the page when the query changes', async () => {
    resetUrl('?q=old&sort=updated&page=4');
    const store = new EventStore({ search: async (request) => response(request), listenForHistory: false });
    await store.searchFromQuery('new query', 'typing');
    expect(store.getSnapshot().state.page).toBe(1);
    expect(window.location.search).toContain('q=new+query');
    store.dispose();
  });

  it('resets the page when a filter is added', async () => {
    resetUrl('?sort=updated&page=4');
    const store = new EventStore({ search: async (request) => response(request), listenForHistory: false });
    await store.toggleFilter('tag', 'quality');
    expect(store.getSnapshot().state).toMatchObject({ page: 1, filters: ['tag:quality'] });
    store.dispose();
  });

  it('removes a filter when its selected value is toggled off', async () => {
    resetUrl('?f=tag%3Aquality&sort=updated&page=2');
    const store = new EventStore({ search: async (request) => response(request), listenForHistory: false });
    await store.toggleFilter('tag', 'quality');
    expect(store.getSnapshot().state.filters).toEqual([]);
    expect(store.getSnapshot().state.page).toBe(1);
    store.dispose();
  });

  it('clears all selected filters in one page-reset search', async () => {
    resetUrl('?f=owner%3Aowner-test&f=tag%3Aquality&sort=name&page=4');
    const requests: SearchRequest[] = [];
    const events: SearchPerformedPayload[] = [];
    const store = new EventStore({
      search: async (request) => {
        requests.push(request);
        return response(request);
      },
      analytics: (payload) => events.push(payload),
      listenForHistory: false,
    });

    await store.clearFilters();

    expect(store.getSnapshot().state).toMatchObject({ filters: [], page: 1 });
    expect(requests).toHaveLength(1);
    expect(events).toEqual([{ query: '', filterCount: 0, page: 1, source: 'facet' }]);
    store.dispose();
  });

  it('keeps the current page when the sort order changes', async () => {
    resetUrl('?sort=updated&page=3');
    const store = new EventStore({ search: async (request) => response(request), listenForHistory: false });
    await store.setSort('name');
    expect(store.getSnapshot().state).toMatchObject({ sort: 'name', page: 3 });
    store.dispose();
  });

  it('clamps page requests to the available result range', async () => {
    const store = new EventStore({ search: async (request) => response(request), listenForHistory: false });
    await store.searchCurrent();
    await store.setPage(500);
    expect(store.getSnapshot().state.page).toBe(3);
    await store.setPage(-3);
    expect(store.getSnapshot().state.page).toBe(1);
    store.dispose();
  });

  it('sends one disjunctive facet request for each active filter group', async () => {
    const requests: SearchRequest[] = [];
    resetUrl('?f=owner%3Aowner-test&f=tag%3Aquality&sort=updated&page=1');
    const store = new EventStore({
      search: async (request) => {
        requests.push(request);
        return response(request);
      },
      listenForHistory: false,
    });
    await store.searchCurrent('url');
    expect(requests).toHaveLength(3);
    expect(requests.filter((request) => request.excludeFacetGroup).map((request) => request.excludeFacetGroup).sort())
      .toEqual(['owner', 'tag']);
    store.dispose();
  });

  it('emits one analytics event for the executed search', async () => {
    const events: SearchPerformedPayload[] = [];
    resetUrl('?q=finance&f=tag%3Aquality&sort=updated&page=2');
    const store = new EventStore({
      search: async (request) => response(request),
      analytics: (payload) => events.push(payload),
      listenForHistory: false,
    });
    await store.searchCurrent('url');
    expect(events).toEqual([{ query: 'finance', filterCount: 1, page: 2, source: 'url' }]);
    store.dispose();
  });

  it('updates loading and results after the response arrives', async () => {
    const store = new EventStore({ search: async (request) => response(request, ['latest']), listenForHistory: false });
    const pending = store.searchCurrent();
    expect(store.getSnapshot().loading).toBe(true);
    await pending;
    expect(store.getSnapshot()).toMatchObject({ loading: false, total: 41, results: [makeResult('latest')] });
    store.dispose();
  });

  it('retains the previous results and exposes an error message on failure', async () => {
    let shouldReject = false;
    const store = new EventStore({
      search: async (request) => {
        if (shouldReject) throw new Error('Service unavailable');
        return response(request, ['before-error']);
      },
      listenForHistory: false,
    });
    await store.searchCurrent();
    shouldReject = true;
    await store.searchFromQuery('after error', 'typing');
    expect(store.getSnapshot()).toMatchObject({ error: 'Service unavailable', loading: false });
    expect(store.getSnapshot().results[0].name).toBe('before-error');
    store.dispose();
  });

  it('ignores an older response that arrives after a newer response', async () => {
    const resolvers: Array<(value: SearchResponse) => void> = [];
    const store = new EventStore({
      search: () => new Promise((resolve) => {
        resolvers.push((value) => resolve(value));
      }),
      listenForHistory: false,
    });
    const older = store.searchFromQuery('slow', 'typing');
    const newer = store.searchFromQuery('fast', 'typing');
    resolvers[1](response({ ...store.getSnapshot().state, filters: [], excludeFacetGroup: undefined }, ['fast-result']));
    await newer;
    resolvers[0](response({ ...store.getSnapshot().state, filters: [], excludeFacetGroup: undefined }, ['slow-result']));
    await older;
    expect(store.getSnapshot().results[0].name).toBe('fast-result');
    store.dispose();
  });

  it('restores the exact state when the browser dispatches a back or forward event', async () => {
    const store = new EventStore({ search: async (request) => response(request), listenForHistory: true });
    resetUrl('?q=older&f=tag%3Aquality&sort=name&page=2');
    window.dispatchEvent(new PopStateEvent('popstate'));
    await Promise.resolve();
    expect(store.getSnapshot().state).toMatchObject({
      query: 'older', filters: ['tag:quality'], sort: 'name', page: 2,
    });
    store.dispose();
  });
});
