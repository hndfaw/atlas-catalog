import { useMemo, useState } from 'react';
import type { FacetValue } from '../../api/contract';
import { useFacetValues } from './useFacetValues';

type BrowseFacetKind = 'tag' | 'domain';
type FacetValueSort = 'count' | 'name';

const FACET_TITLES: Record<BrowseFacetKind, { title: string; noun: string; route: string }> = {
  tag: { title: 'Browse tags', noun: 'tags', route: '/tags' },
  domain: { title: 'Browse domains', noun: 'domains', route: '/domains' },
};

function sortFacets(values: FacetValue[], query: string, sort: FacetValueSort): FacetValue[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return values.filter((value) => !normalizedQuery || value.label.toLocaleLowerCase().includes(normalizedQuery))
    .sort((left, right) => sort === 'name'
      ? left.label.localeCompare(right.label)
      : right.count - left.count || left.label.localeCompare(right.label));
}

export default function FacetIndexPage({ kind }: { kind: BrowseFacetKind }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<FacetValueSort>('count');
  const { values, loading, error } = useFacetValues(kind);
  const content = FACET_TITLES[kind];
  const visibleValues = useMemo(() => sortFacets(values, query, sort), [values, query, sort]);

  return (
    <main className="facet-index-page" id="main-content">
      <a className="back-link" href="/">← Back to search</a>
      <p className="eyebrow">CATALOG BROWSE</p>
      <h1>{content.title}</h1>
      <p className="facet-index-page__intro">Explore the {content.noun} used to organize datasets across Atlas Catalog.</p>
      <div className="facet-index-controls">
        <label><span>Find {content.noun}</span><input type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} /></label>
        <label><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.currentTarget.value as FacetValueSort)}>
          <option value="count">Most datasets</option>
          <option value="name">Name</option>
        </select></label>
      </div>
      {loading && <p role="status">Loading {content.noun}…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && visibleValues.length === 0 && <p role="status">No {content.noun} match your search.</p>}
      {!loading && !error && visibleValues.length > 0 && (
        <p className="facet-index-page__count" aria-live="polite">Showing {visibleValues.length} of {values.length} {content.noun}</p>
      )}
      <ul className="facet-index-grid">
        {visibleValues.map((value) => (
          <li key={value.value}>
            <a href={`${content.route}/${encodeURIComponent(value.value)}`}>
              <span>{value.label}</span><strong>{value.count.toLocaleString('en-US')} datasets</strong>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
