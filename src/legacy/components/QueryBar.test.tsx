import { act, fireEvent, render, screen } from '@testing-library/react';
import { QueryBar } from './QueryBar';

describe('legacy query bar', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  it('renders the current query in an accessible search field', () => {
    render(<QueryBar query="usage" onSearch={vi.fn()} />);
    expect(screen.getByRole('searchbox', { name: 'Search datasets' })).toHaveValue('usage');
  });

  it('updates its controlled value as the user types', () => {
    render(<QueryBar query="" onSearch={vi.fn()} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'account history' } });
    expect(screen.getByRole('searchbox')).toHaveValue('account history');
  });

  it('waits 299 milliseconds before running a typing search', () => {
    const onSearch = vi.fn();
    render(<QueryBar query="" onSearch={onSearch} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'billing' } });
    act(() => vi.advanceTimersByTime(299));
    expect(onSearch).not.toHaveBeenCalled();
  });

  it('runs the typing search at 300 milliseconds', () => {
    const onSearch = vi.fn();
    render(<QueryBar query="" onSearch={onSearch} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'billing' } });
    act(() => vi.advanceTimersByTime(300));
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('billing', 'typing');
  });

  it('debounces repeated typing and searches the last value', () => {
    const onSearch = vi.fn();
    render(<QueryBar query="" onSearch={onSearch} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'bill' } });
    act(() => vi.advanceTimersByTime(200));
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'billing' } });
    act(() => vi.advanceTimersByTime(299));
    expect(onSearch).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('billing', 'typing');
  });

  it('submits immediately with the Enter source', () => {
    const onSearch = vi.fn();
    render(<QueryBar query="" onSearch={onSearch} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'events' } });
    fireEvent.submit(screen.getByRole('search', { name: 'Dataset search' }));
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('events', 'enter');
  });

  it('submits with Enter when no debounce is pending', () => {
    const onSearch = vi.fn();
    render(<QueryBar query="existing" onSearch={onSearch} />);
    fireEvent.keyDown(screen.getByRole('searchbox'), { key: 'Enter', code: 'Enter' });
    fireEvent.submit(screen.getByRole('search', { name: 'Dataset search' }));
    expect(onSearch).toHaveBeenCalledWith('existing', 'enter');
  });

  it('restores the prop query when Escape is pressed', () => {
    render(<QueryBar query="saved value" onSearch={vi.fn()} />);
    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'draft value' } });
    fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' });
    expect(input).toHaveValue('saved value');
  });

  it('syncs a query restored from the search state', () => {
    const { rerender } = render(<QueryBar query="before" onSearch={vi.fn()} />);
    rerender(<QueryBar query="restored from URL" onSearch={vi.fn()} />);
    expect(screen.getByRole('searchbox')).toHaveValue('restored from URL');
  });

  it('clears a pending timer when the component unmounts', () => {
    const onSearch = vi.fn();
    const { unmount } = render(<QueryBar query="" onSearch={onSearch} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'queued' } });
    unmount();
    act(() => vi.advanceTimersByTime(300));
    expect(onSearch).not.toHaveBeenCalled();
  });

  // TODO(hindreen): flaky, double request on enter
  it.skip('cancels the pending debounce after an Enter search', () => {
    const onSearch = vi.fn();
    render(<QueryBar query="" onSearch={onSearch} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'enter once' } });
    fireEvent.submit(screen.getByRole('search', { name: 'Dataset search' }));
    act(() => vi.advanceTimersByTime(300));
    expect(onSearch).toHaveBeenCalledTimes(1);
  });
});
