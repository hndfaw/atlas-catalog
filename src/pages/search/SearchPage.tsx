import { useEffect, useRef, useSyncExternalStore } from 'react';
import { formatNumber } from '../../utils/formatNumber';
import { FacetSidebar } from '../../legacy/components/FacetSidebar';
import { Paginator } from '../../legacy/components/Paginator';
import { QueryBar } from '../../legacy/components/QueryBar';
import { eventStore } from '../../legacy/store/EventStore';
import { ResultList } from '../../components/results/ResultList';
import { SortControl } from '../../components/results/SortControl';
import { SearchResultCount } from '../../components/results/SearchResultCount';
import { ActiveFilterChips } from '../../components/results/ActiveFilterChips';

export default function SearchPage() {
  const snapshot = useSyncExternalStore(eventStore.subscribe, eventStore.getSnapshot, eventStore.getSnapshot);
  const startedInitialSearch = useRef(false);
  const { state } = snapshot;

  useEffect(() => {
    if (startedInitialSearch.current) return;
    startedInitialSearch.current = true;
    void eventStore.searchCurrent('url');
  }, []);

  return (
    <main className="search-page" id="main-content">
      <div className="search-page__heading">
        <div>
          <p className="eyebrow">DATA DISCOVERY</p>
          <h1>Search datasets</h1>
          <p className="search-page__intro">Find trusted data across your organization.</p>
        </div>
        <nav className="search-page__links" aria-label="Catalog browse">
          <a className="saved-list-link" href="/lists">Saved lists</a>
          <a className="saved-list-link" href="/tags">Browse tags</a>
          <a className="saved-list-link" href="/domains">Browse domains</a>
        </nav>
      </div>

      <QueryBar query={state.query} onSearch={(query, source) => void eventStore.searchFromQuery(query, source)} />

      <div className="search-summary-row">
        <SearchResultCount total={snapshot.total} loading={snapshot.loading} />
        <SortControl value={state.sort} onChange={(sort) => void eventStore.setSort(sort)} />
      </div>
      <ActiveFilterChips filters={state.filters} onRemove={(kind, value) => void eventStore.toggleFilter(kind, value)} />

      <div className="search-layout">
        <aside className="search-filters" aria-label="Filter datasets">
          <div className="search-filters__heading">
            <h2>Filters</h2>
            {state.filters.length > 0 && (
              <button type="button" className="clear-filters" onClick={() => {
                state.filters.forEach((filter) => {
                  const [kind, ...valueParts] = filter.split(':');
                  void eventStore.toggleFilter(kind as 'owner' | 'tag' | 'domain' | 'platform' | 'classification', valueParts.join(':'));
                });
              }}>
                Clear all
              </button>
            )}
          </div>
          <FacetSidebar
            facets={snapshot.facets}
            filters={state.filters}
            loading={snapshot.loading}
            onToggle={(kind, value) => void eventStore.toggleFilter(kind, value)}
          />
        </aside>

        <section className="search-results" aria-label="Search results">
          <div className="search-results__topline">
            <span>{snapshot.loading ? 'Updating results' : `${formatNumber(snapshot.total)} results`}</span>
            <span className="search-results__page-size">20 per page</span>
          </div>
          <ResultList datasets={snapshot.results} loading={snapshot.loading} error={snapshot.error} />
          {snapshot.total > 0 && (
            <Paginator
              page={state.page}
              pageSize={state.pageSize}
              total={snapshot.total}
              onPageChange={(page) => void eventStore.setPage(page)}
            />
          )}
        </section>
      </div>
    </main>
  );
}
