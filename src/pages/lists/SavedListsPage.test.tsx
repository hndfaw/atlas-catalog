import { render, screen } from '@testing-library/react';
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
});
