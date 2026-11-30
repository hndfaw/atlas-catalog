import type { FilterKind } from '../../api/contract';
import { parseFilter } from '../../api/filterTokens';

const FILTER_LABELS: Record<FilterKind, string> = {
  owner: 'Owner',
  tag: 'Tag',
  domain: 'Domain',
  platform: 'Platform',
  classification: 'Classification',
};

interface ActiveFilterChipsProps {
  filters: string[];
  onRemove: (kind: FilterKind, value: string) => void;
}

export function ActiveFilterChips({ filters, onRemove }: ActiveFilterChipsProps) {
  const parsedFilters = filters.map((token) => ({ token, parsed: parseFilter(token) }))
    .filter((entry): entry is { token: string; parsed: { kind: FilterKind; value: string } } => entry.parsed !== null);

  if (parsedFilters.length === 0) return null;

  return (
    <ul className="active-filter-chips" aria-label="Active filters">
      {parsedFilters.map(({ token, parsed }) => (
        <li key={token}>
          <span>{FILTER_LABELS[parsed.kind]}: {parsed.value}</span>
          <button type="button" aria-label={`Remove ${FILTER_LABELS[parsed.kind]} filter ${parsed.value}`} onClick={() => onRemove(parsed.kind, parsed.value)}>
            <span aria-hidden="true">×</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
