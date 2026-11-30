import { render, screen, within } from '@testing-library/react';
import { datasets } from '../../../mocks/fixture/datasetFactory';
import { DatasetLineage } from './DatasetLineage';

describe('dataset lineage panel', () => {
  it('shows the catalog path and related datasets without linking the current item to itself', async () => {
    const dataset = datasets[0];
    render(<DatasetLineage dataset={dataset} />);

    expect(screen.getByText(dataset.path)).toBeInTheDocument();
    const relatedList = await screen.findByRole('list', { name: `Related datasets in ${dataset.domain}` });
    const links = within(relatedList).getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
    expect(links.every((link) => link.textContent !== dataset.name)).toBe(true);
    expect(links[0]).toHaveAttribute('href', expect.stringContaining('/dataset/'));
  });
});
