import { fireEvent, render, screen } from '@testing-library/react';
import { SearchHelp } from './SearchHelp';

describe('search tips', () => {
  it('explains how words and independent filter groups combine', () => {
    render(<SearchHelp />);
    expect(screen.getByText(/dataset names, descriptions, tags, owners/i)).toBeInTheDocument();
    expect(screen.getByText(/multiple values within one filter group/i)).toBeInTheDocument();
    expect(screen.getByText(/different groups together/i)).toBeInTheDocument();
  });

  it('opens the native disclosure to reveal the Enter shortcut', () => {
    render(<SearchHelp />);
    fireEvent.click(screen.getByText('Search tips'));
    expect(screen.getByText('Enter')).toBeInTheDocument();
  });
});
