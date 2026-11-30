import { useMemo, useState } from 'react';
import { SavedListCard } from './SavedListCard';
import { filterSavedLists, type SavedListSort } from './filterSavedLists';
import { useSavedLists } from './useSavedLists';

export default function SavedListsPage() {
  const { lists, loading, error } = useSavedLists();
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SavedListSort>('updated');
  const legacyRows: any[] = lists.map((list) => ({ ...list, sortKey: list.name.toLowerCase() }));
  const visibleLists = useMemo(() => filterSavedLists(legacyRows, query, sort), [legacyRows, query, sort]);

  return (
    <main className="lists-page" id="main-content">
      <a className="back-link" href="/">← Back to search</a>
      <div className="lists-page__heading"><p className="eyebrow">COLLECTIONS</p><h1>Saved lists</h1></div>
      <div className="saved-list-controls">
        <label><span>Find a saved list</span><input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Name, owner, or description" /></label>
        <label><span>Sort lists by</span><select value={sort} onChange={(event) => setSort(event.currentTarget.value as SavedListSort)}>
          <option value="updated">Recently updated</option>
          <option value="name">Name</option>
        </select></label>
      </div>
      {loading && <div role="status">Loading saved lists…</div>}
      {error && <div role="alert">{error}</div>}
      {!loading && !error && lists.length === 0 && <p>No saved lists yet.</p>}
      {!loading && !error && lists.length > 0 && visibleLists.length === 0 && <p role="status">No saved lists match your search.</p>}
      {!loading && !error && visibleLists.length > 0 && <p className="saved-list-controls__count" aria-live="polite">Showing {visibleLists.length} of {lists.length} saved lists</p>}
      <div className="saved-list-grid">{visibleLists.map((row) => <SavedListCard key={row.id} list={row} />)}</div>
    </main>
  );
}
