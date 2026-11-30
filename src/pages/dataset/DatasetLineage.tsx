import type { DatasetRecord } from '../../api/contract';
import { useRelatedDatasets } from './useRelatedDatasets';

export function DatasetLineage({ dataset }: { dataset: DatasetRecord }) {
  const { datasets, loading, error } = useRelatedDatasets(dataset);

  return (
    <section className="dataset-panel" aria-labelledby="lineage-heading">
      <h2 id="lineage-heading">Lineage</h2>
      <p className="dataset-panel__intro">A simplified view of the source path for this dataset.</p>
      <ol className="lineage-flow">
        <li><span className="lineage-node">{dataset.platform} source</span></li>
        <li><span className="lineage-node">{dataset.domain} transformations</span></li>
        <li><span className="lineage-node lineage-node--current">{dataset.name}</span></li>
      </ol>
      <p className="lineage-path">Catalog path: <code>{dataset.path}</code></p>
      <h3>Related datasets in {dataset.domain}</h3>
      {loading && <p role="status">Loading related datasets…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && datasets.length === 0 && <p>No related datasets were found.</p>}
      {!loading && !error && datasets.length > 0 && (
        <ul className="lineage-related" aria-label={`Related datasets in ${dataset.domain}`}>
          {datasets.map((related) => (
            <li key={related.urn}><a href={`/dataset/${encodeURIComponent(related.urn)}`}>{related.name}</a><span>{related.platform} · {related.classification}</span></li>
          ))}
        </ul>
      )}
    </section>
  );
}
