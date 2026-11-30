import { formatNumber } from '../../utils/formatNumber';

export function SearchResultCount({ total, loading }: { total: number; loading: boolean }) {
  return (
    <p className="search-count" aria-live="polite" aria-atomic="true">
      {loading ? 'Searching…' : `${formatNumber(total)} datasets`}
    </p>
  );
}
