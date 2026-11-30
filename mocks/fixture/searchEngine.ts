import type { DatasetRecord, FacetCounts, FacetValue, FilterKind, SearchRequest, SearchResponse } from '../../src/api/contract';

const FILTER_FIELDS: Record<FilterKind, (dataset: DatasetRecord) => string> = {
  owner: (dataset) => dataset.owner.id,
  tag: (dataset) => dataset.tags.join('\u0000'),
  domain: (dataset) => dataset.domain,
  platform: (dataset) => dataset.platform,
  classification: (dataset) => dataset.classification,
};

const FACET_LABELS: Record<FilterKind, string> = {
  owner: 'Owner',
  tag: 'Tag',
  domain: 'Domain',
  platform: 'Platform',
  classification: 'Classification',
};

export function parseFilter(filter: string): { kind: FilterKind; value: string } | null {
  const separator = filter.indexOf(':');
  if (separator < 1) return null;
  const kind = filter.slice(0, separator) as FilterKind;
  const value = filter.slice(separator + 1);
  if (!(kind in FILTER_FIELDS) || !value) return null;
  return { kind, value };
}

export function matchesQuery(dataset: DatasetRecord, query: string): boolean {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const searchableText = [
    dataset.name,
    dataset.description,
    dataset.owner.displayName,
    dataset.owner.team,
    dataset.domain,
    dataset.platform,
    ...dataset.tags,
  ].join(' ').toLowerCase();
  return words.every((word) => searchableText.includes(word));
}

export function matchesFilters(dataset: DatasetRecord, filters: string[], omitKind?: FilterKind): boolean {
  const groups = new Map<FilterKind, Set<string>>();
  for (const filter of filters) {
    const parsed = parseFilter(filter);
    if (!parsed || parsed.kind === omitKind) continue;
    const values = groups.get(parsed.kind) ?? new Set<string>();
    values.add(parsed.value);
    groups.set(parsed.kind, values);
  }

  for (const [kind, acceptedValues] of groups) {
    const actual = FILTER_FIELDS[kind](dataset);
    const actualValues = kind === 'tag' ? actual.split('\u0000') : [actual];
    if (!actualValues.some((value) => acceptedValues.has(value))) return false;
  }
  return true;
}

function labelFor(kind: FilterKind, value: string, datasets: DatasetRecord[]): string {
  if (kind === 'owner') {
    return datasets.find((dataset) => dataset.owner.id === value)?.owner.displayName ?? value;
  }
  return value;
}

function countFacetValues(kind: FilterKind, candidates: DatasetRecord[]): FacetValue[] {
  const counts = new Map<string, number>();
  for (const dataset of candidates) {
    const values = kind === 'owner'
      ? [dataset.owner.id]
      : kind === 'tag'
        ? dataset.tags
        : [FILTER_FIELDS[kind](dataset)];
    for (const value of new Set(values)) counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  return [...counts.entries()]
    .map(([value, count]) => ({ value, label: labelFor(kind, value, candidates), count }))
    .sort((left, right) => right.count - left.count || left.label.localeCompare(right.label));
}

function sortDatasets(datasets: DatasetRecord[], sort: SearchRequest['sort'], query: string): DatasetRecord[] {
  const result = [...datasets];
  if (sort === 'updated') result.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  else if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === 'popularity') result.sort((a, b) => b.popularity - a.popularity);
  else if (query.trim()) result.sort((a, b) => b.popularity - a.popularity || a.name.localeCompare(b.name));
  else result.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return result;
}

const FILTER_KINDS: FilterKind[] = ['owner', 'tag', 'domain', 'platform', 'classification'];

export function searchDatasets(datasets: DatasetRecord[], request: SearchRequest): SearchResponse {
  const base = datasets.filter((dataset) => matchesQuery(dataset, request.query));
  const visible = base.filter((dataset) => matchesFilters(dataset, request.filters));
  const facets = {} as FacetCounts;

  for (const kind of FILTER_KINDS) {
    const candidates = request.excludeFacetGroup === kind
      ? base.filter((dataset) => matchesFilters(dataset, request.filters, kind))
      : visible;
    facets[kind] = countFacetValues(kind, candidates);
  }

  const sorted = sortDatasets(visible, request.sort, request.query);
  const safePage = Math.max(1, Math.floor(request.page) || 1);
  const requestedPageSize = Math.floor(request.pageSize);
  const safePageSize = requestedPageSize > 0 ? Math.min(100, requestedPageSize) : 20;
  const start = (safePage - 1) * safePageSize;

  return {
    results: sorted.slice(start, start + safePageSize),
    total: visible.length,
    page: safePage,
    pageSize: safePageSize,
    facets,
    appliedFilters: [...request.filters],
  };
}

export function parseSearchRequest(url: URL): SearchRequest {
  const sort = url.searchParams.get('sort');
  const allowedSorts: SearchRequest['sort'][] = ['relevance', 'updated', 'name', 'popularity'];
  const facetGroup = url.searchParams.get('facetGroup') as FilterKind | null;
  return {
    query: url.searchParams.get('q') ?? '',
    filters: url.searchParams.getAll('f'),
    sort: sort && allowedSorts.includes(sort as SearchRequest['sort']) ? sort as SearchRequest['sort'] : 'relevance',
    page: Number(url.searchParams.get('page') ?? 1),
    pageSize: Number(url.searchParams.get('pageSize') ?? 20),
    excludeFacetGroup: facetGroup && FILTER_KINDS.includes(facetGroup) ? facetGroup : undefined,
  };
}

export const facetGroupLabels = FACET_LABELS;
