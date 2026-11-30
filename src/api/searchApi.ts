import type { SearchRequest, SearchResponse } from './contract';
import { requestJson } from './http';

export function toSearchParams(request: SearchRequest): URLSearchParams {
  const params = new URLSearchParams();
  if (request.query.trim()) params.set('q', request.query.trim());
  request.filters.forEach((filter) => params.append('f', filter));
  params.set('sort', request.sort);
  params.set('page', String(request.page));
  params.set('pageSize', String(request.pageSize));
  if (request.excludeFacetGroup) params.set('facetGroup', request.excludeFacetGroup);
  return params;
}

export const searchApi = {
  search(request: SearchRequest, signal?: AbortSignal): Promise<SearchResponse> {
    const query = toSearchParams(request).toString();
    return requestJson<SearchResponse>(`/api/search?${query}`, { signal });
  },
};
