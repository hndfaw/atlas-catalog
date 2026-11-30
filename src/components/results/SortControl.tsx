import type { SortOrder } from '../../api/contract';

interface SortControlProps {
  value: SortOrder;
  onChange: (value: SortOrder) => void;
}

const SORT_OPTIONS: Array<{ value: SortOrder; label: string }> = [
  { value: 'updated', label: 'Recently updated' },
  { value: 'relevance', label: 'Relevance' },
  { value: 'name', label: 'Name' },
  { value: 'popularity', label: 'Popularity' },
];

export function SortControl({ value, onChange }: SortControlProps) {
  return (
    <label className="sort-control">
      <span>Sort by</span>
      <select value={value} onChange={(event) => onChange(event.currentTarget.value as SortOrder)}>
        {SORT_OPTIONS.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}
