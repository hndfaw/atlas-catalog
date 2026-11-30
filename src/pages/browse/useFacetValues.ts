import { useEffect, useState } from 'react';
import type { FacetValue, FilterKind } from '../../api/contract';
import { searchApi } from '../../api/searchApi';

type BrowseFacetKind = Extract<FilterKind, 'tag' | 'domain'>;

interface FacetValuesState {
  values: FacetValue[];
  loading: boolean;
  error: string | null;
}

export function useFacetValues(kind: BrowseFacetKind): FacetValuesState {
  const [state, setState] = useState<FacetValuesState>({ values: [], loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();
    setState({ values: [], loading: true, error: null });
    searchApi.search({ query: '', filters: [], sort: 'relevance', page: 1, pageSize: 1 }, controller.signal)
      .then((response) => setState({ values: response.facets[kind], loading: false, error: null }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ values: [], loading: false, error: error instanceof Error ? error.message : 'Catalog values could not be loaded.' });
      });
    return () => controller.abort();
  }, [kind]);

  return state;
}
