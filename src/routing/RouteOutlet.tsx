import DatasetPage from '../pages/dataset/DatasetPage';
import SavedListDetailPage from '../pages/lists/SavedListDetailPage';
import SavedListsPage from '../pages/lists/SavedListsPage';
import SearchPage from '../pages/search/SearchPage';
import OwnerPage from '../pages/owners/OwnerPage';

export function RouteOutlet({ pathname }: { pathname: string }) {
  const datasetMatch = pathname.match(/^\/dataset\/(.+)$/);
  const listDetailMatch = pathname.match(/^\/lists\/(.+)$/);
  const ownerMatch = pathname.match(/^\/owners\/(.+)$/);

  if (datasetMatch) return <DatasetPage urn={decodeURIComponent(datasetMatch[1])} />;
  if (listDetailMatch) return <SavedListDetailPage id={decodeURIComponent(listDetailMatch[1])} />;
  if (ownerMatch) return <OwnerPage ownerId={decodeURIComponent(ownerMatch[1])} />;
  if (pathname === '/lists') return <SavedListsPage />;
  return <SearchPage />;
}
