import type { DatasetRecord, FacetCounts, FilterKind, SearchRequest, SearchResponse, SortOrder } from '../api/contract';

export type SearchSource = 'typing' | 'enter' | 'facet' | 'url';

export interface SearchState {
  query: string;
  filters: string[];
  sort: SortOrder;
  page: number;
  pageSize: number;
}

export interface SearchSnapshot {
  state: SearchState;
  results: DatasetRecord[];
  total: number;
  facets: FacetCounts;
  loading: boolean;
  error: string | null;
}

export interface SearchPerformedPayload {
  query: string;
  filterCount: number;
  page: number;
  source: SearchSource;
}

export type SearchTransport = (request: SearchRequest) => Promise<SearchResponse>;
export type SearchAnalytics = (payload: SearchPerformedPayload) => void;

export interface SearchAction {
  type: 'QUERY' | 'TOGGLE_FILTER' | 'SORT' | 'PAGE' | 'RESTORE';
  value?: string | number | FilterKind;
}
