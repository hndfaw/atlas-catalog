import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { datasets } from '../../../mocks/fixture/datasetFactory';
import DatasetPage from './DatasetPage';

describe('dataset detail page', () => {
  it('loads a dataset overview from its encoded catalog identifier', async () => {
    const dataset = datasets[0];
    render(<DatasetPage urn={dataset.urn} />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading dataset details');
    expect(await screen.findByRole('heading', { name: dataset.name })).toBeInTheDocument();
    expect(screen.getByText(dataset.description)).toBeInTheDocument();
    expect(screen.getByText(dataset.owner.displayName)).toBeInTheDocument();
  });

  it('changes the selected detail panel with accessible tabs', async () => {
    const dataset = datasets[2];
    render(<DatasetPage urn={dataset.urn} />);
    await screen.findByRole('heading', { name: dataset.name });

    fireEvent.click(screen.getByRole('tab', { name: 'Columns' }));
    expect(screen.getByRole('tab', { name: 'Columns' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent(dataset.columns[0].name);
    expect(screen.getByRole('table')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Lineage' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent(`${dataset.platform} source`);
    expect(screen.getByRole('tab', { name: 'Lineage' })).toHaveAttribute('aria-selected', 'true');

    fireEvent.click(screen.getByRole('tab', { name: 'Governance' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent(dataset.classification);
    expect(screen.getByRole('tab', { name: 'Governance' })).toHaveAttribute('aria-selected', 'true');

    fireEvent.click(screen.getByRole('tab', { name: 'Schema profile' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Cataloged columns');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('does not measure the live contents');

    fireEvent.click(screen.getByRole('tab', { name: 'Activity' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Metadata refreshed');
  });

  it('shows the API error when the requested dataset does not exist', async () => {
    render(<DatasetPage urn="urn:atlas:missing-dataset" />);

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Dataset not found'));
  });
});
