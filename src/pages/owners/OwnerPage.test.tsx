import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { datasets } from '../../../mocks/fixture/datasetFactory';
import OwnerPage from './OwnerPage';

describe('catalog owner page', () => {
  it('shows the owner profile and the first page of their datasets', async () => {
    const owner = datasets[0].owner;
    render(<OwnerPage ownerId={owner.id} />);

    expect(await screen.findByRole('heading', { name: owner.displayName })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: owner.email })).toHaveAttribute('href', `mailto:${owner.email}`);
    expect(screen.getByRole('heading', { name: 'Datasets maintained by this owner' })).toBeInTheDocument();
    expect(screen.getAllByRole('article').length).toBeGreaterThan(0);
  });

  it('paginates an owner directory result set', async () => {
    const owner = datasets[0].owner;
    render(<OwnerPage ownerId={owner.id} />);
    await screen.findByRole('heading', { name: owner.displayName });

    const total = Number(screen.getByText(/matching datasets/).textContent?.match(/[\d,]+/)?.[0].replaceAll(',', ''));
    if (total > 20) {
      fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
      expect(await screen.findByText(/Page 2 of \d+/)).toBeInTheDocument();
    }
  });

  it('shows a not-found state for an owner with no catalog records', async () => {
    render(<OwnerPage ownerId="owner-not-in-catalog" />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Owner not found');
  });

  it('filters the owner result set by domain and search terms', async () => {
    const owner = datasets[0].owner;
    render(<OwnerPage ownerId={owner.id} />);
    await screen.findByRole('heading', { name: owner.displayName });
    const initialCount = await screen.findAllByRole('article');
    expect(initialCount.length).toBeGreaterThan(0);

    fireEvent.change(screen.getByRole('combobox', { name: 'Filter by domain' }), { target: { value: 'Finance' } });
    await waitFor(() => {
      const financeResults = screen.getAllByRole('article');
      expect(financeResults.every((article) => article.textContent?.includes('Finance'))).toBe(true);
    });

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search this owner’s datasets' }), { target: { value: 'missing query' } });
    expect(await screen.findByRole('status')).toHaveTextContent('No datasets found');
  });
});
