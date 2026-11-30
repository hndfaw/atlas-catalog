import { fireEvent, render, screen } from '@testing-library/react';
import { datasets } from '../../../mocks/fixture/datasetFactory';
import { savedLists } from '../../../mocks/fixture/savedLists';
import SavedListDetailPage from './SavedListDetailPage';
import SavedListsPage from './SavedListsPage';

describe('saved list pages', () => {
  it('lists saved collections with their descriptions, owners, and dataset counts', async () => {
    render(<SavedListsPage />);

    expect(await screen.findByRole('heading', { name: savedLists[0].name })).toBeInTheDocument();
    expect(screen.getByText(savedLists[0].description)).toBeInTheDocument();
    expect(screen.getByText(`${savedLists[0].datasetCount} datasets`)).toBeInTheDocument();
    expect(screen.getByText(`Owner: ${savedLists[0].owner.displayName}`)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: savedLists[1].name })).toHaveAttribute('href', `/lists/${encodeURIComponent(savedLists[1].id)}`);
  });

  it('loads each dataset in a saved collection and links to its detail page', async () => {
    render(<SavedListDetailPage id={savedLists[0].id} />);

    expect(await screen.findByRole('heading', { name: savedLists[0].name })).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: datasets[0].name })).toHaveAttribute('href', `/dataset/${encodeURIComponent(datasets[0].urn)}`);
    expect(screen.getByText(/Updated/)).toHaveTextContent(`${savedLists[0].datasetCount} datasets`);
  });

  it('shows a useful error for a missing collection', async () => {
    render(<SavedListDetailPage id="missing-list" />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Saved list not found');
  });

  it('filters the list cards by title and announces the matching count', async () => {
    render(<SavedListsPage />);
    await screen.findByRole('heading', { name: savedLists[0].name });

    fireEvent.change(screen.getByRole('searchbox', { name: 'Find a saved list' }), { target: { value: 'product health' } });
    expect(screen.getByRole('link', { name: savedLists[1].name })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: savedLists[0].name })).not.toBeInTheDocument();
    expect(screen.getByText('Showing 1 of 2 saved lists')).toHaveAttribute('aria-live', 'polite');
  });

  it('shows an empty-search message when no collection matches', async () => {
    render(<SavedListsPage />);
    await screen.findByRole('heading', { name: savedLists[0].name });

    fireEvent.change(screen.getByRole('searchbox', { name: 'Find a saved list' }), { target: { value: 'no matching list' } });
    expect(screen.getByRole('status')).toHaveTextContent('No saved lists match your search');
  });

  it('filters datasets inside a saved collection by name', async () => {
    render(<SavedListDetailPage id={savedLists[0].id} />);
    await screen.findByRole('heading', { name: savedLists[0].name });

    fireEvent.change(screen.getByRole('searchbox', { name: 'Find datasets in this list' }), { target: { value: datasets[0].name } });
    expect(screen.getByRole('link', { name: datasets[0].name })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: datasets[1].name })).not.toBeInTheDocument();
    expect(screen.getByText('Showing 1 of 7 datasets')).toHaveAttribute('aria-live', 'polite');
  });
});
