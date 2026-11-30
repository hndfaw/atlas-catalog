import { parseFilter, serializeFilter } from './filterTokens';

describe('filter token helpers', () => {
  it.each([
    ['owner:alice', { kind: 'owner', value: 'alice' }],
    ['tag:pii', { kind: 'tag', value: 'pii' }],
    ['domain:Risk:Models', { kind: 'domain', value: 'Risk:Models' }],
    ['platform:BigQuery', { kind: 'platform', value: 'BigQuery' }],
    ['classification:restricted', { kind: 'classification', value: 'restricted' }],
  ] as const)('parses %s at the first separator', (token, expected) => {
    expect(parseFilter(token)).toEqual(expected);
  });

  it.each(['', ':value', 'owner:', 'unknown:value', 'owner:   '])('rejects malformed filter token %s', (token) => {
    expect(parseFilter(token)).toBeNull();
  });

  it('serializes a filter without escaping its human-readable value', () => {
    expect(serializeFilter('domain', 'Risk:Models')).toBe('domain:Risk:Models');
  });
});
