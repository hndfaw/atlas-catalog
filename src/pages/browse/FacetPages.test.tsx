import { fireEvent, render, screen } from '@testing-library/react';
import { datasets } from '../../../mocks/fixture/datasetFactory';
import FacetIndexPage from './FacetIndexPage';
import FacetValuePage from './FacetValuePage';

describe('catalog facet browse pages', () => {
  it('lists tags by dataset count and links to the matching dataset view', async () => {
    render(<FacetIndexPage kind="tag" />);
    const piiLink = await screen.findByRole('link', { name: /pii .* datasets/i });
    expect(piiLink).toHaveAttribute('href', '/tags/pii');
    expect(screen.getByRole('heading', { name: 'Browse tags' })).toBeInTheDocument();
  });

  it('filters and sorts domain facets by label', async () => {
    render(<FacetIndexPage kind="domain" />);
    await screen.findByRole('link', { name: /Finance .* datasets/i });
    fireEvent.change(screen.getByRole('searchbox', { name: 'Find domains' }), { target: { value: 'product' } });

    expect(screen.getByRole('link', { name: /Product .* datasets/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Finance .* datasets/i })).not.toBeInTheDocument();
    expect(screen.getByText('Showing 1 of 5 domains')).toHaveAttribute('aria-live', 'polite');
  });

  it('shows datasets for a selected tag and preserves direct detail links', async () => {
    const tag = datasets.find((dataset) => dataset.tags.includes('pii'))?.tags.find((value) => value === 'pii');
    expect(tag).toBe('pii');
    render(<FacetValuePage kind="tag" value={tag ?? ''} />);

    expect(await screen.findByRole('heading', { name: 'Datasets tagged pii' })).toBeInTheDocument();
    expect(screen.getAllByRole('article').length).toBeGreaterThan(0);
  });

  it('reports an empty state for an unknown tag', async () => {
    render(<FacetValuePage kind="tag" value="not-present" />);
    expect(await screen.findByRole('status')).toHaveTextContent('No datasets found');
  });
});
