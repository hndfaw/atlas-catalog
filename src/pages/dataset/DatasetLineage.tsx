import type { DatasetRecord } from '../../api/contract';

export function DatasetLineage({ dataset }: { dataset: DatasetRecord }) {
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
    </section>
  );
}
