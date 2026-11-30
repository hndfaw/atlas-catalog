import { useState } from 'react';
import { Paginator } from '../../legacy/components/Paginator';
import { ResultList } from '../../components/results/ResultList';
import type { SortOrder } from '../../api/contract';
import { OWNER_PAGE_SIZE, useOwnerDatasets } from './useOwnerDatasets';

export default function OwnerPage({ ownerId }: { ownerId: string }) {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [domain, setDomain] = useState('');
  const [sort, setSort] = useState<SortOrder>('updated');
  const { owner, datasets, total, domains, loading, error } = useOwnerDatasets(ownerId, page, query, domain, sort);

  if (error) return <main className="owner-page" role="alert">{error}</main>;
  if (!loading && !owner) return <main className="owner-page" role="alert">Owner not found.</main>;

  return (
    <main className="owner-page" id="main-content">
      <a className="back-link" href="/">← Back to search</a>
      {owner ? (
        <section className="owner-profile" aria-labelledby="owner-heading">
          <p className="eyebrow">DATA CATALOG OWNER</p>
          <h1 id="owner-heading">{owner.displayName}</h1>
          <p className="owner-profile__team">{owner.team}</p>
          <a href={`mailto:${owner.email}`}>{owner.email}</a>
          <p className="owner-profile__count">{total.toLocaleString('en-US')} matching datasets</p>
        </section>
      ) : <div className="owner-profile__loading" role="status">Loading owner details…</div>}

      <section className="owner-datasets" aria-labelledby="owner-datasets-heading">
        <div className="owner-datasets__heading">
          <h2 id="owner-datasets-heading">Datasets maintained by this owner</h2>
          <span>{loading ? 'Updating…' : `${datasets.length} shown`}</span>
        </div>
        <div className="owner-filters">
          <label><span>Search this owner’s datasets</span><input type="search" value={query} onChange={(event) => { setQuery(event.currentTarget.value); setPage(1); }} /></label>
          <label><span>Filter by domain</span><select value={domain} onChange={(event) => { setDomain(event.currentTarget.value); setPage(1); }}>
            <option value="">All domains</option>
            {domains.map((value) => <option key={value.value} value={value.value}>{value.label} ({value.count})</option>)}
          </select></label>
          <label><span>Sort by</span><select value={sort} onChange={(event) => { setSort(event.currentTarget.value as SortOrder); setPage(1); }}>
            <option value="updated">Recently updated</option>
            <option value="name">Name</option>
            <option value="popularity">Popularity</option>
          </select></label>
        </div>
        <ResultList datasets={datasets} loading={loading} error={error} query={query} />
        {total > OWNER_PAGE_SIZE && (
          <Paginator page={page} pageSize={OWNER_PAGE_SIZE} total={total} onPageChange={setPage} />
        )}
      </section>
    </main>
  );
}
