import type { SavedListRecord } from '../../src/api/contract';
import { datasets } from './datasetFactory';

export const savedLists: SavedListRecord[] = [
  {
    id: 'list-finance-month-end',
    name: 'Month-end review',
    description: 'Datasets commonly used for finance close.',
    datasetCount: 0,
    updatedAt: '2025-01-18T14:00:00.000Z',
    owner: datasets[0].owner,
    datasetUrns: datasets.slice(0, 7).map((dataset) => dataset.urn),
    isShared: true,
  },
  {
    id: 'list-product-health',
    name: 'Product health signals',
    description: 'Operational datasets used in weekly product reviews.',
    datasetCount: 0,
    updatedAt: '2025-01-16T09:30:00.000Z',
    owner: datasets[8].owner,
    datasetUrns: datasets.slice(8, 14).map((dataset) => dataset.urn),
    isShared: false,
  },
].map((list) => ({ ...list, datasetCount: list.datasetUrns.length }));
