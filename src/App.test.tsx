import { render, screen } from '@testing-library/react';
import App from './App';

describe('catalog shell', () => {
  it('shows the catalog title and search field', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: 'Atlas Catalog home' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Find the data you need.' })).toBeInTheDocument();
    expect(screen.getByRole('searchbox', { name: 'Search datasets' })).toBeInTheDocument();
  });
});
