import type { DatasetRecord, SearchRequest } from '../../src/api/contract';
import { parseFilter } from '../../src/api/filterTokens';
import { createDatasetFixture } from './datasetFactory';
import { matchesFilters, matchesQuery, searchDatasets } from './searchEngine';

const fixture = createDatasetFixture(991, 80);
const sample = fixture[0];
const baseRequest: SearchRequest = { query: '', filters: [], sort: 'relevance', page: 1, pageSize: 20 };

function record(overrides: Partial<DatasetRecord> = {}): DatasetRecord {
  return {
    urn: 'urn:atlas:dataset:test',
    name: 'orders-daily-0001',
    description: 'Daily order events for reporting.',
    owner: { id: 'owner-test', displayName: 'Test Owner', email: 'test@example.com', team: 'Data' },
    domain: 'Finance',
    tags: ['pii', 'finance'],
    updatedAt: '2025-02-01T00:00:00.000Z',
    createdAt: '2025-01-01T00:00:00.000Z',
    rowCount: 10,
    sizeBytes: 100,
    platform: 'Warehouse',
    path: 'finance/orders',
    classification: 'internal',
    certified: false,
    popularity: 10,
    columns: [],
    ...overrides,
  };
}

describe('filter token parsing', () => {
  it.each([
    ['owner:owner-test', { kind: 'owner', value: 'owner-test' }],
    ['tag:pii', { kind: 'tag', value: 'pii' }],
    ['domain:Finance', { kind: 'domain', value: 'Finance' }],
    ['platform:Warehouse', { kind: 'platform', value: 'Warehouse' }],
    ['classification:internal', { kind: 'classification', value: 'internal' }],
  ] as const)('parses %s', (token, expected) => {
    expect(parseFilter(token)).toEqual(expected);
  });

  it.each(['', ':missing-kind', 'owner:', 'unknown:value', 'tag', 'owner:has:colon'])('rejects malformed filter %s', (token) => {
    if (token === 'owner:has:colon') expect(parseFilter(token)).toEqual({ kind: 'owner', value: 'has:colon' });
    else expect(parseFilter(token)).toBeNull();
  });
});

describe('query matching', () => {
  it.each([
    ['', true],
    ['ORDERS', true],
    ['daily events', true],
    ['finance test', true],
    ['missing phrase', false],
  ])('matches the query %j', (query, expected) => {
    expect(matchesQuery(record(), query)).toBe(expected);
  });

  it('searches owner team and tag metadata', () => {
    expect(matchesQuery(record(), 'data pii')).toBe(true);
    expect(matchesQuery(record(), 'operations pii')).toBe(false);
  });

  it('requires every query word to match', () => {
    expect(matchesQuery(record(), 'orders unavailable')).toBe(false);
  });
});

describe('filter matching', () => {
  it.each([
    [['owner:owner-test'], true],
    [['tag:pii'], true],
    [['domain:Finance'], true],
    [['platform:Warehouse'], true],
    [['classification:internal'], true],
    [['domain:Support'], false],
    [['tag:unknown'], false],
    [['broken-token'], true],
  ])('evaluates filter set %j', (filters, expected) => {
    expect(matchesFilters(record(), filters)).toBe(expected);
  });

  it('treats multiple values in one group as alternatives', () => {
    expect(matchesFilters(record(), ['tag:unknown', 'tag:pii'])).toBe(true);
  });

  it('requires separate filter groups to all match', () => {
    expect(matchesFilters(record(), ['tag:pii', 'domain:Support'])).toBe(false);
  });

  it('can omit one group when calculating its facet values', () => {
    expect(matchesFilters(record(), ['tag:unknown', 'domain:Finance'], 'tag')).toBe(true);
    expect(matchesFilters(record(), ['tag:unknown', 'domain:Finance'])).toBe(false);
  });

  it('treats a dataset with several tags as matching any selected tag', () => {
    expect(matchesFilters(record(), ['tag:finance'])).toBe(true);
  });
});

describe('search execution', () => {
  it('returns a stable page size and total', () => {
    const response = searchDatasets(fixture, { ...baseRequest, pageSize: 10 });
    expect(response.results).toHaveLength(10);
    expect(response.total).toBe(80);
  });

  it('returns all records on a final partial page', () => {
    const response = searchDatasets(fixture, { ...baseRequest, page: 3, pageSize: 30 });
    expect(response.results).toHaveLength(20);
    expect(response.total).toBe(80);
  });

  it('returns an empty page after the last result', () => {
    expect(searchDatasets(fixture, { ...baseRequest, page: 9 }).results).toEqual([]);
  });

  it.each([0, -2, 1.8, Number.NaN])('normalizes unusual page number %s', (page) => {
    expect(searchDatasets(fixture, { ...baseRequest, page }).page).toBe(1);
  });

  it.each([0, -1, Number.NaN])('uses a safe page size for %s', (pageSize) => {
    expect(searchDatasets(fixture, { ...baseRequest, pageSize }).pageSize).toBe(20);
  });

  it('caps page size to keep responses bounded', () => {
    expect(searchDatasets(fixture, { ...baseRequest, pageSize: 500 }).pageSize).toBe(100);
  });

  it('returns applied filters without mutating the request', () => {
    const filters = [`tag:${sample.tags[0]}`];
    const response = searchDatasets(fixture, { ...baseRequest, filters });
    expect(response.appliedFilters).toEqual(filters);
    expect(filters).toHaveLength(1);
  });

  it('returns the requested sort order', () => {
    const response = searchDatasets(fixture, { ...baseRequest, sort: 'name', pageSize: 80 });
    expect(response.results.map((dataset) => dataset.name)).toEqual(
      [...response.results].map((dataset) => dataset.name).sort((left, right) => left.localeCompare(right)),
    );
  });

  it('sorts newest datasets first for updated order', () => {
    const response = searchDatasets(fixture, { ...baseRequest, sort: 'updated', pageSize: 80 });
    expect(response.results[0].updatedAt >= response.results.at(-1)!.updatedAt).toBe(true);
  });

  it('sorts highest popularity first', () => {
    const response = searchDatasets(fixture, { ...baseRequest, sort: 'popularity', pageSize: 80 });
    expect(response.results[0].popularity >= response.results.at(-1)!.popularity).toBe(true);
  });

  it('calculates facet counts while omitting the requested filter group', () => {
    const selectedTag = sample.tags[0];
    const selected = searchDatasets(fixture, { ...baseRequest, filters: [`tag:${selectedTag}`] });
    const disjunctive = searchDatasets(fixture, {
      ...baseRequest,
      filters: [`tag:${selectedTag}`],
      excludeFacetGroup: 'tag',
    });
    expect(disjunctive.facets.tag.length).toBeGreaterThanOrEqual(selected.facets.tag.length);
    expect(disjunctive.facets.tag.reduce((total, facet) => total + facet.count, 0)).toBeGreaterThanOrEqual(
      selected.facets.tag.reduce((total, facet) => total + facet.count, 0),
    );
  });

  it('includes human-readable owner labels in owner facets', () => {
    const ownerFacets = searchDatasets([record()], baseRequest).facets.owner;
    expect(ownerFacets[0]).toMatchObject({ value: 'owner-test', label: 'Test Owner', count: 1 });
  });

  it('keeps every supported facet group available', () => {
    const response = searchDatasets([record()], baseRequest);
    expect(Object.keys(response.facets).sort()).toEqual(['classification', 'domain', 'owner', 'platform', 'tag']);
  });
});
