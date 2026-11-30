import { useState } from 'react';
import { Paginator } from '../../legacy/components/Paginator';
import { ResultList } from '../../components/results/ResultList';
import { BROWSE_PAGE_SIZE, useFacetDatasets } from './useFacetDatasets';

type BrowseFacetKind = 'tag' | 'domain';

export default function FacetValuePage({ kind, value }: { kind: BrowseFacetKind; value: string }) {
  const [page, setPage] = useState(1);
  const { datasets, total, loading, error } = useFacetDatasets(kind, value, page);
  const label = kind === 'tag' ? 'Tag' : 'Domain';

  return (
    <main className="facet-value-page" id="main-content">
      <a className="back-link" href={`/${kind === 'tag' ? 'tags' : 'domains'}`}>← Back to {kind === 'tag' ? 'tags' : 'domains'}</a>
      <p className="eyebrow">{label.toUpperCase()} BROWSE</p>
      <h1>{kind === 'tag' ? 'Datasets tagged' : 'Datasets in'} <span>{value}</span></h1>
      <p className="facet-value-page__count">{loading ? 'Loading catalog records…' : `${total.toLocaleString('en-US')} datasets`}</p>
      <ResultList datasets={datasets} loading={loading} error={error} />
      {total > 0 && <Paginator page={page} pageSize={BROWSE_PAGE_SIZE} total={total} onPageChange={setPage} />}
    </main>
  );
}
