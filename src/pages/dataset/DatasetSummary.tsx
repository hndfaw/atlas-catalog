import type { DatasetRecord } from '../../api/contract';
import { formatBytes } from '../../utils/formatBytes';
import { formatDate } from '../../utils/formatDate';
import { formatNumber } from '../../utils/formatNumber';
import { OwnerBadge } from '../../components/results/OwnerBadge';
import { TagPill } from '../../components/results/TagPill';

export function DatasetSummary({ dataset }: { dataset: DatasetRecord }) {
  return (
    <section className="dataset-summary" aria-labelledby="dataset-summary-title">
      <h2 id="dataset-summary-title">Overview</h2>
      <p className="dataset-summary__description">{dataset.description}</p>
      <div className="dataset-summary__owners"><OwnerBadge owner={dataset.owner} /></div>
      <div className="dataset-summary__tags" aria-label="Classification tags">
        {dataset.tags.map((tag) => <TagPill key={tag} label={tag} />)}
      </div>
      <dl className="dataset-summary__facts">
        <div><dt>Rows</dt><dd>{formatNumber(dataset.rowCount)}</dd></div>
        <div><dt>Storage size</dt><dd>{formatBytes(dataset.sizeBytes)}</dd></div>
        <div><dt>Last updated</dt><dd>{formatDate(dataset.updatedAt)}</dd></div>
        <div><dt>Domain</dt><dd>{dataset.domain}</dd></div>
        <div><dt>Platform</dt><dd>{dataset.platform}</dd></div>
        <div><dt>Classification</dt><dd>{dataset.classification}</dd></div>
      </dl>
    </section>
  );
}
