import { render, screen } from '@testing-library/react';
import { HighlightText } from './HighlightText';

describe('search term highlighting', () => {
  it('highlights matching query terms without changing the original casing', () => {
    render(<p><HighlightText text="Daily Billing Events" query="billing events" /></p>);
    expect(screen.getByText('Billing')).toBeInTheDocument();
    expect(screen.getByText('Events')).toBeInTheDocument();
    expect(screen.getAllByRole('mark')).toHaveLength(2);
  });

  it('escapes punctuation in a query before building the matcher', () => {
    render(<p><HighlightText text="Risk (Models) are reviewed" query="(models)" /></p>);
    expect(screen.getByText('(Models)')).toBeInTheDocument();
    expect(screen.getAllByRole('mark')).toHaveLength(1);
  });

  it('leaves short and empty terms as plain text', () => {
    const { rerender } = render(<p><HighlightText text="A table" query="a" /></p>);
    expect(screen.queryByRole('mark')).not.toBeInTheDocument();
    rerender(<p><HighlightText text="A table" query="" /></p>);
    expect(screen.queryByRole('mark')).not.toBeInTheDocument();
  });
});
