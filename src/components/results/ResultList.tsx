import { useMemo } from 'react';
import type { DatasetRecord } from '../../api/contract';
import { ResultCard } from './ResultCard';

interface ResultListProps {
  datasets: DatasetRecord[];
  loading: boolean;
  error: string | null;
}

export function ResultList({ datasets, loading, error }: ResultListProps) {
  const cards = useMemo(() => datasets.map((dataset) => <ResultCard key={dataset.urn} dataset={dataset} />), [datasets]);

  if (loading && datasets.length === 0) {
    return <div className="result-state" role="status">Loading datasets…</div>;
  }
  if (error) return <div className="result-state result-state--error" role="alert">{error}</div>;
  if (datasets.length === 0) {
    return (
      <div className="result-state" role="status">
        <strong>No datasets found</strong>
        <span>Try a different search or remove a filter.</span>
      </div>
    );
  }
  return <div className="result-list">{cards}</div>;
}
