import { useEffect, useRef, useState } from 'react';
import type { DatasetOwner, DatasetRecord } from '../../api/contract';
import { searchApi } from '../../api/searchApi';

export const OWNER_PAGE_SIZE = 20;

interface OwnerDatasetsState {
  owner: DatasetOwner | null;
  datasets: DatasetRecord[];
  total: number;
  loading: boolean;
  error: string | null;
}

export function useOwnerDatasets(ownerId: string, page: number): OwnerDatasetsState {
  const [state, setState] = useState<OwnerDatasetsState>({ owner: null, datasets: [], total: 0, loading: true, error: null });
  const requestId = useRef(0);

  useEffect(() => {
    const currentRequest = ++requestId.current;
    const controller = new AbortController();
    setState((previous) => ({ ...previous, loading: true, error: null }));

    searchApi.search({
      query: '',
      filters: [`owner:${ownerId}`],
      sort: 'updated',
      page,
      pageSize: OWNER_PAGE_SIZE,
    }, controller.signal).then((response) => {
      if (requestId.current !== currentRequest) return;
      setState({
        owner: response.results[0]?.owner ?? null,
        datasets: response.results,
        total: response.total,
        loading: false,
        error: null,
      });
    }).catch((error: unknown) => {
      if (controller.signal.aborted || requestId.current !== currentRequest) return;
      setState((previous) => ({
        ...previous,
        loading: false,
        error: error instanceof Error ? error.message : 'Owner datasets could not be loaded.',
      }));
    });

    return () => controller.abort();
  }, [ownerId, page]);

  return state;
}
