import { useEffect, useRef, useState } from 'react';
import type { DatasetRecord, FilterKind } from '../../api/contract';
import { searchApi } from '../../api/searchApi';

type BrowseFacetKind = Extract<FilterKind, 'tag' | 'domain'>;

interface FacetDatasetsState {
  datasets: DatasetRecord[];
  total: number;
  loading: boolean;
  error: string | null;
}

export const BROWSE_PAGE_SIZE = 20;

export function useFacetDatasets(kind: BrowseFacetKind, value: string, page: number): FacetDatasetsState {
  const [state, setState] = useState<FacetDatasetsState>({ datasets: [], total: 0, loading: true, error: null });
  const requestId = useRef(0);

  useEffect(() => {
    const currentRequest = ++requestId.current;
    const controller = new AbortController();
    setState((previous) => ({ ...previous, loading: true, error: null }));
    searchApi.search({
      query: '',
      filters: [`${kind}:${value}`],
      sort: 'updated',
      page,
      pageSize: BROWSE_PAGE_SIZE,
    }, controller.signal).then((response) => {
      if (requestId.current !== currentRequest) return;
      setState({ datasets: response.results, total: response.total, loading: false, error: null });
    }).catch((error: unknown) => {
      if (controller.signal.aborted || requestId.current !== currentRequest) return;
      setState((previous) => ({ ...previous, loading: false, error: error instanceof Error ? error.message : 'Catalog records could not be loaded.' }));
    });
    return () => controller.abort();
  }, [kind, value, page]);

  return state;
}
