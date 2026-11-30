import { useMemo, useState } from 'react';
import type { DatasetColumn } from '../../api/contract';

export function DatasetColumns({ columns }: { columns: DatasetColumn[] }) {
  const [query, setQuery] = useState('');
  const visibleColumns = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    if (!normalizedQuery) return columns;
    return columns.filter((column) => [column.name, column.type, column.description, column.classification]
      .some((value) => value.toLocaleLowerCase().includes(normalizedQuery)));
  }, [columns, query]);

  return (
    <section className="dataset-panel" aria-labelledby="columns-heading">
      <h2 id="columns-heading">Columns</h2>
      <label className="column-search">
        <span>Filter columns</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Name, type, or classification" />
      </label>
      <p className="column-count" aria-live="polite">Showing {visibleColumns.length} of {columns.length} columns</p>
      <div className="table-scroll">
        <table>
          <thead><tr><th scope="col">Column</th><th scope="col">Type</th><th scope="col">Description</th><th scope="col">Nullable</th><th scope="col">Class</th></tr></thead>
          <tbody>{visibleColumns.map((column) => (
            <tr key={column.name}>
              <th scope="row">{column.name}</th>
              <td><code>{column.type}</code></td>
              <td>{column.description}</td>
              <td>{column.nullable ? 'Yes' : 'No'}</td>
              <td>{column.classification}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      {visibleColumns.length === 0 && <p className="column-empty" role="status">No columns match this filter.</p>}
    </section>
  );
}
