import type { DatasetRecord } from '../../api/contract';

export type ListDatasetSort = 'updated' | 'name';

export function filterListDatasets(datasets: DatasetRecord[], query: string, sort: ListDatasetSort): DatasetRecord[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return datasets.filter((dataset) => !normalizedQuery || [
    dataset.name,
    dataset.description,
    dataset.owner.displayName,
    dataset.domain,
    ...dataset.tags,
  ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery)))
    .sort((left, right) => sort === 'name'
      ? left.name.localeCompare(right.name)
      : right.updatedAt.localeCompare(left.updatedAt) || left.name.localeCompare(right.name));
}
