import type { SavedListSummary } from '../../api/contract';

export type SavedListSort = 'updated' | 'name';

export function filterSavedLists(lists: SavedListSummary[], query: string, sort: SavedListSort): SavedListSummary[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return lists.filter((list) => !normalizedQuery || [list.name, list.description, list.owner.displayName, list.owner.team]
    .some((value) => value.toLocaleLowerCase().includes(normalizedQuery)))
    .sort((left, right) => {
      if (sort === 'name') return left.name.localeCompare(right.name);
      return right.updatedAt.localeCompare(left.updatedAt) || left.id.localeCompare(right.id);
    });
}
