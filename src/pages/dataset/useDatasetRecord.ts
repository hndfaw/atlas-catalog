import { useEffect, useState } from 'react';
import type { DatasetRecord } from '../../api/contract';
import { datasetApi } from '../../api/datasetApi';

interface DatasetRecordState {
  dataset: DatasetRecord | null;
  loading: boolean;
  error: string | null;
}

export function useDatasetRecord(urn: string): DatasetRecordState {
  const [state, setState] = useState<DatasetRecordState>({ dataset: null, loading: true, error: null });

  useEffect(() => {
    let current = true;
    setState((previous) => ({ ...previous, loading: true, error: null }));
    datasetApi.getByUrn(urn).then((dataset) => {
      if (current) setState({ dataset, loading: false, error: null });
    }).catch((error: unknown) => {
      if (current) setState({
        dataset: null,
        loading: false,
        error: error instanceof Error ? error.message : 'Dataset details could not be loaded.',
      });
    });
    return () => { current = false; };
  }, [urn]);

  return state;
}
