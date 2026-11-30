import { datasets } from '../../mocks/fixture/datasetFactory';
import { datasetApi } from './datasetApi';

describe('dataset API client', () => {
  it('loads a dataset by its catalog URN', async () => {
    const dataset = datasets[9];
    await expect(datasetApi.getByUrn(dataset.urn)).resolves.toMatchObject({ urn: dataset.urn, name: dataset.name });
  });

  it('encodes reserved characters in the dataset identifier', async () => {
    const dataset = datasets[0];
    await expect(datasetApi.getByUrn(dataset.urn)).resolves.toMatchObject({ urn: dataset.urn });
  });

  it('surfaces not-found details for an unknown dataset', async () => {
    await expect(datasetApi.getByUrn('urn:atlas:missing')).rejects.toMatchObject({ status: 404, code: 'not_found' });
  });
});
