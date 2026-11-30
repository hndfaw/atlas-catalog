import { SavedListCard } from './SavedListCard';
import { useSavedLists } from './useSavedLists';

export default function SavedListsPage() {
  const { lists, loading, error } = useSavedLists();
  const legacyRows: any[] = lists.map((list) => ({ ...list, sortKey: list.name.toLowerCase() }));

  return (
    <main className="lists-page" id="main-content">
      <a className="back-link" href="/">← Back to search</a>
      <div className="lists-page__heading"><p className="eyebrow">COLLECTIONS</p><h1>Saved lists</h1></div>
      {loading && <div role="status">Loading saved lists…</div>}
      {error && <div role="alert">{error}</div>}
      {!loading && !error && legacyRows.length === 0 && <p>No saved lists yet.</p>}
      <div className="saved-list-grid">{legacyRows.map((row) => <SavedListCard key={row.id} list={row} />)}</div>
    </main>
  );
}
