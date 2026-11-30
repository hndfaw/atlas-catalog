export type FilterKind = 'owner' | 'tag' | 'domain' | 'platform' | 'classification';
export type SortOrder = 'relevance' | 'updated' | 'name' | 'popularity';

export interface DatasetOwner {
  id: string;
  displayName: string;
  email: string;
  team: string;
}

export interface DatasetColumn {
  name: string;
  type: string;
  description: string;
  nullable: boolean;
  classification: 'public' | 'internal' | 'confidential' | 'restricted';
}

export interface DatasetRecord {
  urn: string;
  name: string;
  description: string;
  owner: DatasetOwner;
  domain: string;
  tags: string[];
  updatedAt: string;
  createdAt: string;
  rowCount: number;
  sizeBytes: number;
  platform: string;
  path: string;
  classification: 'public' | 'internal' | 'confidential' | 'restricted';
  certified: boolean;
  popularity: number;
  columns: DatasetColumn[];
}

export interface SearchRequest {
  query: string;
  filters: string[];
  sort: SortOrder;
  page: number;
  pageSize: number;
  excludeFacetGroup?: FilterKind;
}

export interface FacetValue {
  value: string;
  label: string;
  count: number;
}

export type FacetCounts = Record<FilterKind, FacetValue[]>;

export interface SearchResponse {
  results: DatasetRecord[];
  total: number;
  page: number;
  pageSize: number;
  facets: FacetCounts;
  appliedFilters: string[];
}

export interface SavedListSummary {
  id: string;
  name: string;
  description: string;
  datasetCount: number;
  updatedAt: string;
  owner: DatasetOwner;
}

export interface SavedListRecord extends SavedListSummary {
  datasetUrns: string[];
  isShared: boolean;
}

export interface ApiErrorBody {
  code: string;
  message: string;
  requestId?: string;
}
