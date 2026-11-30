import { createDatasetFixture, datasets, FIXTURE_COUNT, FIXTURE_SEED } from './datasetFactory';

describe('dataset fixture factory', () => {
  it('creates the configured visible fixture size', () => {
    expect(datasets).toHaveLength(1200);
    expect(FIXTURE_COUNT).toBe(1200);
    expect(FIXTURE_SEED).toBe(20261130);
  });

  it('is deterministic for a repeated seed and count', () => {
    expect(createDatasetFixture(51, 12)).toEqual(createDatasetFixture(51, 12));
  });

  it('changes records when the seed changes', () => {
    expect(createDatasetFixture(51, 12)).not.toEqual(createDatasetFixture(52, 12));
  });

  it('honors a requested record count', () => {
    expect(createDatasetFixture(11, 0)).toEqual([]);
    expect(createDatasetFixture(11, 7)).toHaveLength(7);
    expect(createDatasetFixture(11, 21)).toHaveLength(21);
  });

  it('generates unique URNs for every visible dataset', () => {
    const urns = datasets.map((dataset) => dataset.urn);
    expect(new Set(urns).size).toBe(urns.length);
  });

  it.each(datasets.slice(0, 18).map((dataset) => [dataset.urn]))('creates a complete record for %s', (urn) => {
    const dataset = datasets.find((item) => item.urn === urn);
    expect(dataset).toBeDefined();
    expect(dataset?.name).toContain('-');
    expect(dataset?.owner.email).toContain('@atlas.example');
    expect(dataset?.columns.length).toBeGreaterThanOrEqual(4);
    expect(dataset?.columns.length).toBeLessThanOrEqual(8);
  });

  it('uses valid ISO timestamps', () => {
    for (const dataset of datasets.slice(0, 25)) {
      expect(new Date(dataset.createdAt).toISOString()).toBe(dataset.createdAt);
      expect(new Date(dataset.updatedAt).toISOString()).toBe(dataset.updatedAt);
    }
  });

  it('does not duplicate tags on one record', () => {
    for (const dataset of datasets.slice(0, 100)) {
      expect(new Set(dataset.tags).size).toBe(dataset.tags.length);
    }
  });

  it('keeps generated numeric metadata non-negative', () => {
    for (const dataset of datasets.slice(0, 100)) {
      expect(dataset.rowCount).toBeGreaterThanOrEqual(0);
      expect(dataset.sizeBytes).toBeGreaterThanOrEqual(0);
      expect(dataset.popularity).toBeGreaterThanOrEqual(0);
    }
  });

  it('assigns a finite set of owner records', () => {
    expect(new Set(datasets.map((dataset) => dataset.owner.id)).size).toBeLessThanOrEqual(8);
    expect(datasets[0].owner).toEqual(datasets.find((dataset) => dataset.owner.id === datasets[0].owner.id)?.owner);
  });

  it('creates a distinct column list for each dataset', () => {
    expect(datasets[0].columns).not.toBe(datasets[1].columns);
    expect(datasets[0].columns[0]).not.toBe(datasets[1].columns[0]);
  });
});
