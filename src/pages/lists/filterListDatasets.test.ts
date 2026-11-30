import { datasets } from '../../../mocks/fixture/datasetFactory';
import { filterListDatasets } from './filterListDatasets';

describe('saved-list dataset filtering', () => {
  const records = datasets.slice(10, 14);

  it('matches dataset names, descriptions, owners, domains, and tags', () => {
    expect(filterListDatasets(records, records[0].name, 'name')).toContain(records[0]);
    expect(filterListDatasets(records, records[0].description.split(' ')[0], 'name')).toContain(records[0]);
    expect(filterListDatasets(records, records[0].owner.displayName, 'name')).toContain(records[0]);
    expect(filterListDatasets(records, records[0].domain, 'name')).toContain(records[0]);
    expect(filterListDatasets(records, records[0].tags[0], 'name')).toContain(records[0]);
  });

  it('orders by name or latest metadata refresh', () => {
    expect(filterListDatasets(records, '', 'name').map((dataset) => dataset.name)).toEqual(
      [...records].map((dataset) => dataset.name).sort((left, right) => left.localeCompare(right)),
    );
    expect(filterListDatasets(records, '', 'updated')[0].updatedAt)
      .toBe([...records].sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))[0].updatedAt);
  });

  it('returns an empty array when the term is absent', () => {
    expect(filterListDatasets(records, 'mountain range', 'updated')).toEqual([]);
  });
});
