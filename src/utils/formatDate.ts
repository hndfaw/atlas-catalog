export function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return 'Unknown date';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function daysSince(value: string, now = new Date()): number | null {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return null;
  return Math.max(0, Math.floor((now.valueOf() - date.valueOf()) / 86_400_000));
}
