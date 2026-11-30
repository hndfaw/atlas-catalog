import { useEffect, useMemo, useState } from 'react';
import type { DatasetRecord, SavedListRecord } from '../../api/contract';
import { datasetApi } from '../../api/datasetApi';
import { listApi } from '../../api/listApi';
import { formatDate } from '../../utils/formatDate';
import { filterListDatasets, type ListDatasetSort } from './filterListDatasets';

export default function SavedListDetailPage({ id }: { id: string }) {
  const [list, setList] = useState<SavedListRecord | null>(null);
  const [datasets, setDatasets] = useState<DatasetRecord[]>([]);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<ListDatasetSort>('updated');
  const [error, setError] = useState<string | null>(null);
  const visibleDatasets = useMemo(() => filterListDatasets(datasets, query, sort), [datasets, query, sort]);

  useEffect(() => {
    let current = true;
    listApi.getById(id).then(async (record) => {
      const items = await Promise.all(record.datasetUrns.map((urn) => datasetApi.getByUrn(urn)));
      if (current) { setList(record); setDatasets(items); }
    }).catch((cause: unknown) => {
      if (current) setError(cause instanceof Error ? cause.message : 'Saved list could not be loaded.');
    });
    return () => { current = false; };
  }, [id]);

  if (error) return <main className="lists-page" role="alert">{error}</main>;
  if (!list) return <main className="lists-page" role="status">Loading saved list…</main>;

  return (
    <main className="lists-page" id="main-content">
      <a className="back-link" href="/lists">← Back to saved lists</a>
      <p className="eyebrow">SAVED COLLECTION</p>
      <h1>{list.name}</h1>
      <p>{list.description}</p>
      <p className="saved-list-detail__meta">Updated {formatDate(list.updatedAt)} · {datasets.length} datasets</p>
      <div className="saved-list-controls">
        <label><span>Find datasets in this list</span><input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} /></label>
        <label><span>Sort datasets by</span><select value={sort} onChange={(event) => setSort(event.currentTarget.value as ListDatasetSort)}>
          <option value="updated">Recently updated</option>
          <option value="name">Name</option>
        </select></label>
      </div>
      <p className="saved-list-controls__count" aria-live="polite">Showing {visibleDatasets.length} of {datasets.length} datasets</p>
      {visibleDatasets.length === 0 && <p role="status">No datasets in this list match your search.</p>}
      <ul className="saved-list-items">{visibleDatasets.map((dataset) => (
        <li key={dataset.urn}><a href={`/dataset/${encodeURIComponent(dataset.urn)}`}>{dataset.name}</a><span>{dataset.domain}</span></li>
      ))}</ul>
    </main>
  );
}
