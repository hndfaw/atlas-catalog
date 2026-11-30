import type { FilterKind } from './contract';

export const FILTER_KINDS: FilterKind[] = ['owner', 'tag', 'domain', 'platform', 'classification'];

export function parseFilter(filter: string): { kind: FilterKind; value: string } | null {
  const separator = filter.indexOf(':');
  if (separator < 1) return null;
  const kind = filter.slice(0, separator) as FilterKind;
  const value = filter.slice(separator + 1);
  if (!FILTER_KINDS.includes(kind) || !value.trim()) return null;
  return { kind, value };
}

export function serializeFilter(kind: FilterKind, value: string): string {
  return `${kind}:${value}`;
}
