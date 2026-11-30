import { fireEvent, render, screen } from '@testing-library/react';
import { ActiveFilterChips } from './ActiveFilterChips';

describe('active filter chips', () => {
  it('shows readable labels for each selected filter', () => {
    render(<ActiveFilterChips filters={['owner:alice', 'tag:pii', 'domain:Risk:Models']} onRemove={vi.fn()} />);

    expect(screen.getByRole('list', { name: 'Active filters' })).toHaveTextContent('Owner: alice');
    expect(screen.getByRole('list')).toHaveTextContent('Tag: pii');
    expect(screen.getByRole('list')).toHaveTextContent('Domain: Risk:Models');
  });

  it('removes one selected filter by kind and its full value', () => {
    const onRemove = vi.fn();
    render(<ActiveFilterChips filters={['domain:Risk:Models']} onRemove={onRemove} />);

    fireEvent.click(screen.getByRole('button', { name: 'Remove Domain filter Risk:Models' }));
    expect(onRemove).toHaveBeenCalledWith('domain', 'Risk:Models');
  });

  it('does not render for empty or invalid filter tokens', () => {
    const { rerender } = render(<ActiveFilterChips filters={[]} onRemove={vi.fn()} />);
    expect(screen.queryByRole('list', { name: 'Active filters' })).not.toBeInTheDocument();
    rerender(<ActiveFilterChips filters={['unknown:value', 'tag:']} onRemove={vi.fn()} />);
    expect(screen.queryByRole('list', { name: 'Active filters' })).not.toBeInTheDocument();
  });
});
