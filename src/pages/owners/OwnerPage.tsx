import { useState } from 'react';
import { Paginator } from '../../legacy/components/Paginator';
import { ResultList } from '../../components/results/ResultList';
import { OWNER_PAGE_SIZE, useOwnerDatasets } from './useOwnerDatasets';

export default function OwnerPage({ ownerId }: { ownerId: string }) {
  const [page, setPage] = useState(1);
  const { owner, datasets, total, loading, error } = useOwnerDatasets(ownerId, page);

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
          <p className="owner-profile__count">{total.toLocaleString('en-US')} cataloged datasets</p>
        </section>
      ) : <div className="owner-profile__loading" role="status">Loading owner details…</div>}

      <section className="owner-datasets" aria-labelledby="owner-datasets-heading">
        <div className="owner-datasets__heading">
          <h2 id="owner-datasets-heading">Datasets maintained by this owner</h2>
          <span>{loading ? 'Updating…' : `${datasets.length} shown`}</span>
        </div>
        <ResultList datasets={datasets} loading={loading} error={error} />
        {total > OWNER_PAGE_SIZE && (
          <Paginator page={page} pageSize={OWNER_PAGE_SIZE} total={total} onPageChange={setPage} />
        )}
      </section>
    </main>
  );
}
