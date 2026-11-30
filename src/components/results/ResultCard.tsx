import type { DatasetRecord } from '../../api/contract';
import { formatBytes } from '../../utils/formatBytes';
import { formatDate } from '../../utils/formatDate';
import { formatNumber } from '../../utils/formatNumber';
import { OwnerBadge } from './OwnerBadge';
import { TagPill } from './TagPill';
import { HighlightText } from './HighlightText';

interface ResultCardProps {
  dataset: DatasetRecord;
  query?: string;
}

export function ResultCard({ dataset, query = '' }: ResultCardProps) {
  const detailHref = `/dataset/${encodeURIComponent(dataset.urn)}`;
  return (
    <article className="result-card" aria-labelledby={`result-${dataset.urn}`}>
      <div className="result-card__main">
        <div className="result-card__title-row">
          <a id={`result-${dataset.urn}`} className="result-card__title" href={detailHref}>
            <HighlightText text={dataset.name} query={query} />
          </a>
          {dataset.certified && <span className="certified-mark" title="Certified dataset">Certified</span>}
        </div>
        <p className="result-card__description"><HighlightText text={dataset.description} query={query} /></p>
        <div className="result-card__metadata">
          <OwnerBadge owner={dataset.owner} compact />
          <span className="metadata-separator" aria-hidden="true">·</span>
          <span>{dataset.domain}</span>
          <span className="metadata-separator" aria-hidden="true">·</span>
          <span>{dataset.platform}</span>
        </div>
        <div className="result-card__tags" aria-label="Dataset tags">
          {dataset.tags.slice(0, 5).map((tag) => (
            <TagPill key={tag} label={tag} tone={tag === 'restricted' || tag === 'pii' ? 'warning' : 'default'} />
          ))}
        </div>
      </div>
      <dl className="result-card__stats">
        <div><dt>Rows</dt><dd>{formatNumber(dataset.rowCount)}</dd></div>
        <div><dt>Size</dt><dd>{formatBytes(dataset.sizeBytes)}</dd></div>
        <div><dt>Updated</dt><dd>{formatDate(dataset.updatedAt)}</dd></div>
      </dl>
    </article>
  );
}
