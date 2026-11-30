import { fireEvent, render, screen } from '@testing-library/react';
import { Paginator } from './Paginator';

describe('legacy result paginator', () => {
  it('shows the current page and total page count', () => {
    render(<Paginator page={2} pageSize={10} total={35} onPageChange={vi.fn()} />);
    expect(screen.getByText('Page 2 of 4')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
  });

  it('disables the previous button on the first page', () => {
    render(<Paginator page={1} pageSize={10} total={35} onPageChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
  });

  it('disables the next button on the last page', () => {
    render(<Paginator page={4} pageSize={10} total={35} onPageChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  });

  it('moves to the next page', () => {
    const onPageChange = vi.fn();
    render(<Paginator page={2} pageSize={10} total={35} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('moves to the previous page', () => {
    const onPageChange = vi.fn();
    render(<Paginator page={2} pageSize={10} total={35} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Previous page' }));
    expect(onPageChange).toHaveBeenCalledWith(1);
  });

  it('renders at most five quick page buttons', () => {
    render(<Paginator page={7} pageSize={10} total={200} onPageChange={vi.fn()} />);
    expect(screen.getAllByRole('button', { name: /^Page \d+$/ })).toHaveLength(5);
  });

  it('uses one page when there are no results', () => {
    render(<Paginator page={1} pageSize={20} total={0} onPageChange={vi.fn()} />);
    expect(screen.getByText('Page 1 of 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
  });
});
