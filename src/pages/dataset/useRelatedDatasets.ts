import { useEffect, useState } from 'react';
import type { DatasetRecord } from '../../api/contract';
import { searchApi } from '../../api/searchApi';

interface RelatedDatasetsState {
  datasets: DatasetRecord[];
  loading: boolean;
  error: string | null;
}

export function useRelatedDatasets(dataset: DatasetRecord): RelatedDatasetsState {
  const [state, setState] = useState<RelatedDatasetsState>({ datasets: [], loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();
    setState({ datasets: [], loading: true, error: null });
    searchApi.search({
      query: '',
      filters: [`domain:${dataset.domain}`],
      sort: 'updated',
      page: 1,
      pageSize: 8,
    }, controller.signal).then((response) => {
      if (!controller.signal.aborted) {
        setState({ datasets: response.results.filter((candidate) => candidate.urn !== dataset.urn).slice(0, 5), loading: false, error: null });
      }
    }).catch((error: unknown) => {
      if (controller.signal.aborted) return;
      setState({ datasets: [], loading: false, error: error instanceof Error ? error.message : 'Related datasets could not be loaded.' });
    });
    return () => controller.abort();
  }, [dataset.domain, dataset.urn]);

  return state;
}
