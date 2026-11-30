import { render, screen, within } from '@testing-library/react';
import { datasets } from '../../../mocks/fixture/datasetFactory';
import { formatDate } from '../../utils/formatDate';
import { DatasetActivity } from './DatasetActivity';

describe('dataset catalog activity', () => {
  it('shows catalog timestamps in newest-first order with semantic dates', () => {
    const dataset = datasets[5];
    render(<DatasetActivity dataset={dataset} />);
    const items = within(screen.getByRole('list')).getAllByRole('listitem');

    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Metadata refreshed');
    expect(within(items[0]).getByText(formatDate(dataset.updatedAt))).toHaveAttribute('dateTime', dataset.updatedAt);
    expect(items[1]).toHaveTextContent('Added to catalog');
    expect(within(items[1]).getByText(formatDate(dataset.createdAt))).toHaveAttribute('dateTime', dataset.createdAt);
    expect(screen.getByText(/source-side changes may occur between refreshes/i)).toBeInTheDocument();
  });
});
