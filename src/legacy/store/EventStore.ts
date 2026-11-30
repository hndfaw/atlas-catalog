import type { DatasetRecord, FacetCounts, FilterKind, SearchRequest } from '../../api/contract';
import { FILTER_KINDS, parseFilter, serializeFilter } from '../../api/filterTokens';
import { searchApi } from '../../api/searchApi';
import { trackSearchPerformed } from '../../lib/analytics';
import { normalizeLegacySearch, parseSearchState, replaceSearchInHistory, serializeSearchState } from '../urlCompat';
import type { SearchAnalytics, SearchSnapshot, SearchSource, SearchState, SearchTransport } from '../searchTypes';

function emptyFacets(): FacetCounts {
  return { owner: [], tag: [], domain: [], platform: [], classification: [] };
}

function currentSearch(): string {
  return typeof window === 'undefined' ? '' : window.location.search;
}

function activeGroups(filters: string[]): FilterKind[] {
  const groups = new Set<FilterKind>();
  filters.forEach((filter) => {
    const parsed = parseFilter(filter);
    if (parsed) groups.add(parsed.kind);
  });
  return FILTER_KINDS.filter((group) => groups.has(group));
}

export class EventStore {
  private snapshot: SearchSnapshot;
  private listeners = new Set<() => void>();
  private latestRequestId = 0;
  private readonly searchTransport: SearchTransport;
  private readonly analytics: SearchAnalytics;
  private readonly listenForHistory: boolean;

  constructor(options: { search?: SearchTransport; analytics?: SearchAnalytics; listenForHistory?: boolean } = {}) {
    const rawSearch = currentSearch();
    const canonicalSearch = normalizeLegacySearch(rawSearch);
    if (rawSearch && rawSearch !== `?${canonicalSearch}` && rawSearch.slice(1) !== canonicalSearch && typeof window !== 'undefined') {
      replaceSearchInHistory(canonicalSearch, 'replace');
    }

    this.snapshot = {
      state: parseSearchState(canonicalSearch),
      results: [],
      total: 0,
      facets: emptyFacets(),
      loading: false,
      error: null,
    };
    this.searchTransport = options.search ?? ((request) => searchApi.search(request));
    this.analytics = options.analytics ?? trackSearchPerformed;
    this.listenForHistory = options.listenForHistory ?? true;
    if (this.listenForHistory && typeof window !== 'undefined') window.addEventListener('popstate', this.handlePopState);
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = (): SearchSnapshot => this.snapshot;

  dispose(): void {
    if (this.listenForHistory && typeof window !== 'undefined') window.removeEventListener('popstate', this.handlePopState);
    this.listeners.clear();
  }

  searchFromQuery(query: string, source: 'typing' | 'enter'): Promise<void> {
    const state = { ...this.snapshot.state, query, page: 1 };
    return this.commitState(state, source);
  }

  toggleFilter(kind: FilterKind, value: string): Promise<void> {
    const filter = serializeFilter(kind, value);
    const filters = this.snapshot.state.filters.includes(filter)
      ? this.snapshot.state.filters.filter((selected) => selected !== filter)
      : [...this.snapshot.state.filters, filter];
    return this.commitState({ ...this.snapshot.state, filters, page: 1 }, 'facet');
  }

  clearFilters(): Promise<void> {
    if (this.snapshot.state.filters.length === 0) return Promise.resolve();
    return this.commitState({ ...this.snapshot.state, filters: [], page: 1 }, 'facet');
  }

  setSort(sort: SearchState['sort']): Promise<void> {
    return this.commitState({ ...this.snapshot.state, sort }, 'facet');
  }

  setPage(page: number): Promise<void> {
    const lastPage = Math.max(1, Math.ceil(this.snapshot.total / this.snapshot.state.pageSize));
    const safePage = Math.min(lastPage, Math.max(1, Math.floor(page) || 1));
    return this.commitState({ ...this.snapshot.state, page: safePage }, 'facet');
  }

  searchCurrent(source: SearchSource = 'url'): Promise<void> {
    return this.runSearch(this.snapshot.state, source);
  }

  private commitState(state: SearchState, source: SearchSource): Promise<void> {
    this.snapshot = { ...this.snapshot, state: { ...state, filters: [...state.filters] }, error: null };
    replaceSearchInHistory(serializeSearchState(state));
    this.emit();
    return this.runSearch(state, source);
  }

  private handlePopState = (): void => {
    const rawSearch = window.location.search;
    const normalized = normalizeLegacySearch(rawSearch);
    if (rawSearch.slice(1) !== normalized) replaceSearchInHistory(normalized, 'replace');
    const state = parseSearchState(normalized);
    this.snapshot = { ...this.snapshot, state, error: null };
    this.emit();
    void this.runSearch(state, 'url');
  };

  private async runSearch(state: SearchState, source: SearchSource): Promise<void> {
    const requestId = ++this.latestRequestId;
    this.analytics({
      query: state.query,
      filterCount: state.filters.length,
      page: state.page,
      source,
    });
    this.snapshot = { ...this.snapshot, loading: true, error: null };
    this.emit();

    const request: SearchRequest = {
      query: state.query,
      filters: [...state.filters],
      sort: state.sort,
      page: state.page,
      pageSize: state.pageSize,
    };

    try {
      const response = await this.searchTransport(request);
      if (requestId !== this.latestRequestId) return;

      const facetResponses = await Promise.allSettled(activeGroups(state.filters).map((group) =>
        this.searchTransport({ ...request, excludeFacetGroup: group }),
      ));
      if (requestId !== this.latestRequestId) return;

      const facets = { ...response.facets };
      facetResponses.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          const group = activeGroups(state.filters)[index];
          facets[group] = result.value.facets[group];
        }
      });

      this.snapshot = {
        state: { ...state, filters: [...state.filters] },
        results: response.results as DatasetRecord[],
        total: response.total,
        facets,
        loading: false,
        error: null,
      };
      this.emit();
    } catch (error) {
      if (requestId !== this.latestRequestId) return;
      this.snapshot = {
        ...this.snapshot,
        loading: false,
        error: error instanceof Error ? error.message : 'Search could not be completed.',
      };
      this.emit();
    }
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }
}

export const eventStore = new EventStore();
