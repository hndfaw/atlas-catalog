import { useEffect, useState } from 'react';
import type { DatasetRecord, SavedListRecord } from '../../api/contract';
import { datasetApi } from '../../api/datasetApi';
import { listApi } from '../../api/listApi';
import { formatDate } from '../../utils/formatDate';

export default function SavedListDetailPage({ id }: { id: string }) {
  const [list, setList] = useState<SavedListRecord | null>(null);
  const [datasets, setDatasets] = useState<DatasetRecord[]>([]);
  const [error, setError] = useState<string | null>(null);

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
      <ul className="saved-list-items">{datasets.map((dataset) => (
        <li key={dataset.urn}><a href={`/dataset/${encodeURIComponent(dataset.urn)}`}>{dataset.name}</a><span>{dataset.domain}</span></li>
      ))}</ul>
    </main>
  );
}
