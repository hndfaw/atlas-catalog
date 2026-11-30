import { fireEvent, render, screen } from '@testing-library/react';
import { createDatasetFixture } from '../../../mocks/fixture/datasetFactory';
import { ResultCard } from './ResultCard';
import { ResultList } from './ResultList';
import { SortControl } from './SortControl';
import { HighlightText } from './HighlightText';

const dataset = createDatasetFixture(121, 1)[0];

describe('search result display', () => {
  it('links a dataset name to its detail page', () => {
    render(<ResultCard dataset={dataset} />);
    expect(screen.getByRole('link', { name: dataset.name })).toHaveAttribute(
      'href', `/dataset/${encodeURIComponent(dataset.urn)}`,
    );
  });

  it('shows the description, owner, and dataset tags', () => {
    render(<ResultCard dataset={dataset} />);
    expect(screen.getByText(dataset.description)).toBeInTheDocument();
    expect(screen.getByText(dataset.owner.displayName)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: dataset.owner.displayName })).toHaveAttribute('href', `/owners/${encodeURIComponent(dataset.owner.id)}`);
    dataset.tags.slice(0, 5).forEach((tag) => expect(screen.getByText(tag)).toBeInTheDocument());
  });

  it('marks certified datasets', () => {
    render(<ResultCard dataset={{ ...dataset, certified: true }} />);
    expect(screen.getByText('Certified')).toBeInTheDocument();
  });

  it('highlights query terms in result names and descriptions', () => {
    render(<ResultCard dataset={dataset} query={dataset.name.split('-')[0]} />);
    expect(screen.getAllByRole('mark').length).toBeGreaterThan(0);
  });

  it('leaves result text unchanged when there is no active query', () => {
    render(<HighlightText text="Daily Billing Events" query="" />);
    expect(screen.getByText('Daily Billing Events')).toBeInTheDocument();
    expect(screen.queryByRole('mark')).not.toBeInTheDocument();
  });

  it('shows loading state when no prior results exist', () => {
    render(<ResultList datasets={[]} loading error={null} />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading datasets');
  });

  it('shows an empty state when a successful query has no matches', () => {
    render(<ResultList datasets={[]} loading={false} error={null} />);
    expect(screen.getByRole('status')).toHaveTextContent('No datasets found');
  });

  it('shows request errors accessibly', () => {
    render(<ResultList datasets={[]} loading={false} error="Service unavailable" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Service unavailable');
  });

  it('renders one card for every returned dataset', () => {
    const items = createDatasetFixture(701, 4);
    render(<ResultList datasets={items} loading={false} error={null} />);
    expect(screen.getAllByRole('article')).toHaveLength(4);
  });

  it('updates the selected sort order', () => {
    const onChange = vi.fn();
    render(<SortControl value="updated" onChange={onChange} />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Sort by' }), { target: { value: 'name' } });
    expect(onChange).toHaveBeenCalledWith('name');
  });
});
