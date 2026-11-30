import { http, HttpResponse } from 'msw';
import type { SearchRequest, SearchResponse } from './contract';
import { server } from '../../mocks/server';
import { searchApi, toSearchParams } from './searchApi';

const request: SearchRequest = {
  query: '  monthly billing  ',
  filters: ['owner:amy', 'tag:pii', 'domain:Risk:Models'],
  sort: 'updated',
  page: 3,
  pageSize: 20,
};

describe('search API client', () => {
  it('serializes filters as repeated parameters and trims the query', () => {
    const params = toSearchParams(request);

    expect(params.get('q')).toBe('monthly billing');
    expect(params.getAll('f')).toEqual(['owner:amy', 'tag:pii', 'domain:Risk:Models']);
    expect(params.get('sort')).toBe('updated');
    expect(params.get('page')).toBe('3');
    expect(params.get('pageSize')).toBe('20');
  });

  it('omits blank queries and adds a facet exclusion only when requested', () => {
    const params = toSearchParams({ ...request, query: '   ', filters: [], excludeFacetGroup: 'tag' });
    expect(params.has('q')).toBe(false);
    expect(params.has('f')).toBe(false);
    expect(params.get('facetGroup')).toBe('tag');
  });

  it('sends the encoded request and returns the typed search response', async () => {
    const received: { url?: URL } = {};
    server.use(http.get('/api/search', ({ request: apiRequest }) => {
      received.url = new URL(apiRequest.url);
      const response: SearchResponse = {
        results: [],
        total: 0,
        page: 3,
        pageSize: 20,
        facets: { owner: [], tag: [], domain: [], platform: [], classification: [] },
        appliedFilters: request.filters,
      };
      return HttpResponse.json(response);
    }));

    const response = await searchApi.search(request);
    expect(response.page).toBe(3);
    expect(received.url?.searchParams.get('q')).toBe('monthly billing');
    expect(received.url?.searchParams.getAll('f')).toEqual(request.filters);
  });

  it('forwards an AbortSignal to the fetch helper', async () => {
    let sawSignal = false;
    server.use(http.get('/api/search', ({ request: apiRequest }) => {
      sawSignal = apiRequest.signal instanceof AbortSignal;
      return HttpResponse.json({ results: [], total: 0, page: 1, pageSize: 20, facets: { owner: [], tag: [], domain: [], platform: [], classification: [] }, appliedFilters: [] });
    }));

    await searchApi.search({ ...request, filters: [] }, new AbortController().signal);
    expect(sawSignal).toBe(true);
  });
});
