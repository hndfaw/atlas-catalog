import DatasetPage from '../pages/dataset/DatasetPage';
import SavedListDetailPage from '../pages/lists/SavedListDetailPage';
import SavedListsPage from '../pages/lists/SavedListsPage';
import SearchPage from '../pages/search/SearchPage';
import OwnerPage from '../pages/owners/OwnerPage';
import FacetIndexPage from '../pages/browse/FacetIndexPage';
import FacetValuePage from '../pages/browse/FacetValuePage';

export function RouteOutlet({ pathname }: { pathname: string }) {
  const datasetMatch = pathname.match(/^\/dataset\/(.+)$/);
  const listDetailMatch = pathname.match(/^\/lists\/(.+)$/);
  const ownerMatch = pathname.match(/^\/owners\/(.+)$/);
  const tagMatch = pathname.match(/^\/tags\/(.+)$/);
  const domainMatch = pathname.match(/^\/domains\/(.+)$/);

  if (datasetMatch) return <DatasetPage urn={decodeURIComponent(datasetMatch[1])} />;
  if (listDetailMatch) return <SavedListDetailPage id={decodeURIComponent(listDetailMatch[1])} />;
  if (ownerMatch) return <OwnerPage ownerId={decodeURIComponent(ownerMatch[1])} />;
  if (tagMatch) return <FacetValuePage kind="tag" value={decodeURIComponent(tagMatch[1])} />;
  if (domainMatch) return <FacetValuePage kind="domain" value={decodeURIComponent(domainMatch[1])} />;
  if (pathname === '/tags') return <FacetIndexPage kind="tag" />;
  if (pathname === '/domains') return <FacetIndexPage kind="domain" />;
  if (pathname === '/lists') return <SavedListsPage />;
  return <SearchPage />;
}
