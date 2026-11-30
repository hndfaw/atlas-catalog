import { render, screen } from '@testing-library/react';
import { CatalogHeader } from './CatalogHeader';

describe('catalog header', () => {
  it('provides a home link and a keyboard-accessible skip link', () => {
    render(<CatalogHeader />);
    expect(screen.getByRole('link', { name: 'Atlas Catalog home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content');
    expect(screen.getByText('Internal data catalog')).toBeInTheDocument();
  });
});
