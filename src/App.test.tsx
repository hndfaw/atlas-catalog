import { render, screen } from '@testing-library/react';
import App from './App';
import { datasets } from '../mocks/fixture/datasetFactory';

afterEach(() => {
  window.history.replaceState({}, '', '/');
});

describe('catalog shell', () => {
  it('shows the catalog title and live search results page', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'Atlas Catalog home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('heading', { name: 'Search datasets' })).toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: 'Search datasets' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Search results' })).toBeInTheDocument();
  });

  it('restores dataset routes after a browser history change', async () => {
    const dataset = datasets[0];
    window.history.pushState({}, '', `/dataset/${encodeURIComponent(dataset.urn)}`);
    render(<App />);

    expect(await screen.findByRole('heading', { name: dataset.name })).toBeInTheDocument();
    expect(screen.getByRole('tablist', { name: 'Dataset details' })).toBeInTheDocument();
  });

  it('opens the saved list index from its URL', async () => {
    window.history.pushState({}, '', '/lists');
    render(<App />);

    expect(await screen.findByRole('heading', { name: 'Saved lists' })).toBeInTheDocument();
  });

  it('opens an owner catalog page from its URL', async () => {
    const owner = datasets[0].owner;
    window.history.pushState({}, '', `/owners/${encodeURIComponent(owner.id)}`);
    render(<App />);

    expect(await screen.findByRole('heading', { name: owner.displayName })).toBeInTheDocument();
  });
});
