const integerFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

export function formatNumber(value: number): string {
  return Number.isFinite(value) && value >= 0 ? integerFormatter.format(value) : '—';
}

export function compactNumber(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '—';
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(value);
}
