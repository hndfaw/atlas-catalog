import { render, screen } from '@testing-library/react';
import { SearchResultCount } from './SearchResultCount';

describe('search result count', () => {
  it('announces the formatted total politely', () => {
    render(<SearchResultCount total={1200} loading={false} />);
    expect(screen.getByText('1,200 datasets')).toHaveAttribute('aria-live', 'polite');
  });

  it('announces updates while a search is in progress', () => {
    render(<SearchResultCount total={54} loading />);
    expect(screen.getByText('Searching…')).toHaveAttribute('aria-atomic', 'true');
  });
});
