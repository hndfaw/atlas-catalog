import { useEffect, useRef, useState } from 'react';
import type { DatasetOwner, DatasetRecord, FacetValue, SortOrder } from '../../api/contract';
import { searchApi } from '../../api/searchApi';

export const OWNER_PAGE_SIZE = 20;

interface OwnerDatasetsState {
  owner: DatasetOwner | null;
  datasets: DatasetRecord[];
  total: number;
  domains: FacetValue[];
  loading: boolean;
  error: string | null;
}

export function useOwnerDatasets(ownerId: string, page: number, query: string, domain: string, sort: SortOrder): OwnerDatasetsState {
  const [state, setState] = useState<OwnerDatasetsState>({ owner: null, datasets: [], total: 0, domains: [], loading: true, error: null });
  const requestId = useRef(0);

  useEffect(() => {
    const currentRequest = ++requestId.current;
    const controller = new AbortController();
    setState((previous) => ({ ...previous, loading: true, error: null }));

    searchApi.search({
      query,
      filters: [`owner:${ownerId}`, ...(domain ? [`domain:${domain}`] : [])],
      sort,
      page,
      pageSize: OWNER_PAGE_SIZE,
      excludeFacetGroup: 'domain',
    }, controller.signal).then((response) => {
      if (requestId.current !== currentRequest) return;
      setState((previous) => ({
        owner: response.results[0]?.owner ?? previous.owner,
        datasets: response.results,
        total: response.total,
        domains: response.facets.domain,
        loading: false,
        error: null,
      }));
    }).catch((error: unknown) => {
      if (controller.signal.aborted || requestId.current !== currentRequest) return;
      setState((previous) => ({
        ...previous,
        loading: false,
        error: error instanceof Error ? error.message : 'Owner datasets could not be loaded.',
      }));
    });

    return () => controller.abort();
  }, [ownerId, page, query, domain, sort]);

  return state;
}
