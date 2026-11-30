import { fireEvent, render, screen } from '@testing-library/react';
import type { FacetCounts } from '../../api/contract';
import { FacetSidebar } from './FacetSidebar';

const facets: FacetCounts = {
  owner: [{ value: 'owner-alex', label: 'Alex Morgan', count: 14 }],
  tag: [
    { value: 'pii', label: 'pii', count: 8 },
    { value: 'finance', label: 'finance', count: 5 },
  ],
  domain: [{ value: 'Finance', label: 'Finance', count: 12 }],
  platform: [{ value: 'Snowflake', label: 'Snowflake', count: 9 }],
  classification: [{ value: 'restricted', label: 'restricted', count: 3 }],
};

describe('legacy facet sidebar', () => {
  it('renders every facet group heading', () => {
    render(<FacetSidebar facets={facets} filters={[]} loading={false} onToggle={vi.fn()} />);
    expect(screen.getByText('Owner')).toBeInTheDocument();
    expect(screen.getByText('Tags')).toBeInTheDocument();
    expect(screen.getByText('Domain')).toBeInTheDocument();
    expect(screen.getByText('Platform')).toBeInTheDocument();
    expect(screen.getByText('Classification')).toBeInTheDocument();
  });

  it('renders facet counts alongside their labels', () => {
    render(<FacetSidebar facets={facets} filters={[]} loading={false} onToggle={vi.fn()} />);
    expect(screen.getByRole('checkbox', { name: 'Alex Morgan (14)' })).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'pii (8)' })).toBeInTheDocument();
  });

  it('marks active filters as checked', () => {
    render(<FacetSidebar facets={facets} filters={['tag:pii']} loading={false} onToggle={vi.fn()} />);
    expect(screen.getByRole('checkbox', { name: 'pii (8)' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'finance (5)' })).not.toBeChecked();
  });

  it('notifies the store when a facet becomes selected', () => {
    const onToggle = vi.fn();
    render(<FacetSidebar facets={facets} filters={[]} loading={false} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'pii (8)' }));
    expect(onToggle).toHaveBeenCalledWith('tag', 'pii');
  });

  it('notifies the store when a selected facet is removed', () => {
    const onToggle = vi.fn();
    render(<FacetSidebar facets={facets} filters={['tag:pii']} loading={false} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'pii (8)' }));
    expect(onToggle).toHaveBeenCalledWith('tag', 'pii');
  });

  it('collapses and expands an individual group', () => {
    render(<FacetSidebar facets={facets} filters={[]} loading={false} onToggle={vi.fn()} />);
    const tagsToggle = screen.getByRole('button', { name: 'Tags' });
    fireEvent.click(tagsToggle);
    expect(tagsToggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('checkbox', { name: 'pii (8)' })).not.toBeInTheDocument();
    fireEvent.click(tagsToggle);
    expect(screen.getByRole('checkbox', { name: 'pii (8)' })).toBeInTheDocument();
  });

  it('opens a group when a selected filter arrives in props', () => {
    const { rerender } = render(<FacetSidebar facets={facets} filters={[]} loading={false} onToggle={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Tags' }));
    rerender(<FacetSidebar facets={facets} filters={['tag:pii']} loading={false} onToggle={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Tags' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('checkbox', { name: 'pii (8)' })).toBeChecked();
  });

  it('marks the sidebar busy while result counts update', () => {
    render(<FacetSidebar facets={facets} filters={[]} loading onToggle={vi.fn()} />);
    expect(screen.getByRole('group', { name: 'Owner' })).toHaveAttribute('aria-busy', 'true');
  });

  it('shows an empty hint when a group has no values', () => {
    render(<FacetSidebar facets={{ ...facets, platform: [] }} filters={[]} loading={false} onToggle={vi.fn()} />);
    expect(screen.getByText('No values available')).toBeInTheDocument();
  });

  it('shows more facet values on request and can collapse the list again', () => {
    const manyTags = Array.from({ length: 11 }, (_, index) => ({ value: `tag-${index + 1}`, label: `Tag ${index + 1}`, count: 11 - index }));
    render(<FacetSidebar facets={{ ...facets, tag: manyTags }} filters={[]} loading={false} onToggle={vi.fn()} />);

    expect(screen.getAllByRole('checkbox', { name: /^Tag \d+ \(/ })).toHaveLength(8);
    fireEvent.click(screen.getByRole('button', { name: 'Show 3 more' }));
    expect(screen.getAllByRole('checkbox', { name: /^Tag \d+ \(/ })).toHaveLength(11);
    fireEvent.click(screen.getByRole('button', { name: 'Show fewer' }));
    expect(screen.getAllByRole('checkbox', { name: /^Tag \d+ \(/ })).toHaveLength(8);
  });

  it('filters a long facet group by label and value', () => {
    const manyTags = Array.from({ length: 11 }, (_, index) => ({ value: `tag-${index + 1}`, label: `Tag ${index + 1}`, count: 11 - index }));
    render(<FacetSidebar facets={{ ...facets, tag: manyTags }} filters={[]} loading={false} onToggle={vi.fn()} />);

    fireEvent.change(screen.getByRole('searchbox', { name: 'Search tags values' }), { target: { value: 'TAG-11' } });
    expect(screen.getByRole('checkbox', { name: 'Tag 11 (1)' })).toBeInTheDocument();
    expect(screen.queryByRole('checkbox', { name: 'Tag 1 (11)' })).not.toBeInTheDocument();
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search tags values' }), { target: { value: 'missing' } });
    expect(screen.getByText('No values match this search')).toBeInTheDocument();
  });
});
