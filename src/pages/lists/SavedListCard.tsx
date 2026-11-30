import type { SavedListSummary } from '../../api/contract';
import { formatDate } from '../../utils/formatDate';

export function SavedListCard({ list }: { list: SavedListSummary }) {
  return (
    <article className="saved-list-card">
      <h2><a href={`/lists/${encodeURIComponent(list.id)}`}>{list.name}</a></h2>
      <p>{list.description}</p>
      <div className="saved-list-card__meta">
        <span>{list.datasetCount} datasets</span>
        <span>Updated {formatDate(list.updatedAt)}</span>
        <span>Owner: {list.owner.displayName}</span>
      </div>
    </article>
  );
}
