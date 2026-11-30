import { fireEvent, render, screen, within } from '@testing-library/react';
import type { DatasetColumn } from '../../api/contract';
import { DatasetColumns } from './DatasetColumns';

const columns: DatasetColumn[] = [
  { name: 'account_id', type: 'STRING', description: 'Stable account identifier', nullable: false, classification: 'internal' },
  { name: 'created_at', type: 'TIMESTAMP', description: 'Source creation time', nullable: true, classification: 'public' },
  { name: 'email', type: 'STRING', description: 'Customer contact address', nullable: true, classification: 'restricted' },
];

describe('dataset column catalog', () => {
  it('shows all column names and labels the table fields', () => {
    render(<DatasetColumns columns={columns} />);
    expect(screen.getByRole('columnheader', { name: 'Column' })).toBeInTheDocument();
    expect(screen.getByRole('rowheader', { name: 'account_id' })).toBeInTheDocument();
    expect(screen.getByText('Showing 3 of 3 columns')).toBeInTheDocument();
  });

  it('filters columns by name, type, description, or classification without case sensitivity', () => {
    render(<DatasetColumns columns={columns} />);
    const search = screen.getByRole('searchbox', { name: 'Filter columns' });

    fireEvent.change(search, { target: { value: 'timestamp' } });
    expect(screen.getByRole('rowheader', { name: 'created_at' })).toBeInTheDocument();
    expect(screen.queryByRole('rowheader', { name: 'account_id' })).not.toBeInTheDocument();

    fireEvent.change(search, { target: { value: 'CONTACT ADDRESS' } });
    expect(screen.getByRole('rowheader', { name: 'email' })).toBeInTheDocument();

    fireEvent.change(search, { target: { value: 'RESTRICTED' } });
    expect(screen.getByRole('rowheader', { name: 'email' })).toBeInTheDocument();
  });

  it('announces when no column matches the filter', () => {
    render(<DatasetColumns columns={columns} />);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Filter columns' }), { target: { value: 'not a real field' } });

    expect(screen.getByRole('status')).toHaveTextContent('No columns match this filter');
    expect(screen.getByText('Showing 0 of 3 columns')).toBeInTheDocument();
    expect(within(screen.getByRole('table')).getAllByRole('columnheader')).toHaveLength(5);
  });
});
