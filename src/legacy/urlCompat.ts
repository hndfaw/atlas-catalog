import type { SortOrder } from '../api/contract';
import type { SearchState } from './searchTypes';

const VALID_SORTS: SortOrder[] = ['relevance', 'updated', 'name', 'popularity'];
const DEFAULT_PAGE_SIZE = 20;

function normalizePage(value: string | null): number {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

function normalizeSort(value: string | null): SortOrder {
  return value && VALID_SORTS.includes(value as SortOrder) ? value as SortOrder : 'updated';
}

function readFilters(params: URLSearchParams): string[] {
  const current = params.getAll('f').map((filter) => filter.trim()).filter(Boolean);
  if (current.length > 0) return [...new Set(current)];
  const legacy = params.get('filters');
  return legacy ? [...new Set(legacy.split(',').map((filter) => filter.trim()).filter(Boolean))] : [];
}

export function parseSearchState(search: string): SearchState {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  return {
    query: params.get('q') ?? '',
    filters: readFilters(params),
    sort: normalizeSort(params.get('sort')),
    page: normalizePage(params.get('page')),
    pageSize: DEFAULT_PAGE_SIZE,
  };
}

export function serializeSearchState(state: SearchState): string {
  const params = new URLSearchParams();
  if (state.query) params.set('q', state.query);
  state.filters.forEach((filter) => params.append('f', filter));
  params.set('sort', state.sort);
  params.set('page', String(state.page));
  return params.toString();
}

export function normalizeLegacySearch(search: string): string {
  const raw = search.startsWith('?') ? search.slice(1) : search;
  const params = new URLSearchParams(raw);
  if (!params.has('filters')) return raw;
  return serializeSearchState(parseSearchState(raw));
}

export function replaceSearchInHistory(search: string, mode: 'push' | 'replace' = 'push'): void {
  const suffix = search ? `?${search}` : '';
  const nextUrl = `${window.location.pathname}${suffix}${window.location.hash}`;
  if (mode === 'replace') window.history.replaceState(window.history.state, '', nextUrl);
  else window.history.pushState(window.history.state, '', nextUrl);
}
