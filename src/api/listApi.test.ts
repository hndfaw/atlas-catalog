import { savedLists } from '../../mocks/fixture/savedLists';
import { listApi } from './listApi';

describe('saved-list API client', () => {
  it('loads list summaries without their dataset URNs', async () => {
    const summaries = await listApi.getAll();
    expect(summaries).toHaveLength(savedLists.length);
    expect(summaries[0]).toMatchObject({ id: savedLists[0].id, name: savedLists[0].name, datasetCount: savedLists[0].datasetCount });
    expect(summaries[0]).not.toHaveProperty('datasetUrns');
  });

  it('loads a saved list with its member dataset identifiers', async () => {
    await expect(listApi.getById(savedLists[1].id)).resolves.toMatchObject({
      id: savedLists[1].id,
      datasetUrns: savedLists[1].datasetUrns,
      isShared: false,
    });
  });

  it('returns a not-found error for an unknown list id', async () => {
    await expect(listApi.getById('missing-list')).rejects.toMatchObject({ status: 404, code: 'not_found' });
  });
});
