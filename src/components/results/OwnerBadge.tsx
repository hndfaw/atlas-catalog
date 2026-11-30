import type { DatasetOwner } from '../../api/contract';

interface OwnerBadgeProps {
  owner: DatasetOwner;
  compact?: boolean;
}

export function OwnerBadge({ owner, compact = false }: OwnerBadgeProps) {
  return (
    <span className={`owner-badge${compact ? ' owner-badge--compact' : ''}`} title={owner.team}>
      <span className="owner-avatar" aria-hidden="true">{owner.displayName.slice(0, 1)}</span>
      <a className="owner-name" href={`/owners/${encodeURIComponent(owner.id)}`}>{owner.displayName}</a>
      {!compact && <span className="owner-team">{owner.team}</span>}
    </span>
  );
}
