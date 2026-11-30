import type { DatasetRecord } from './contract';
import { requestJson } from './http';

export const datasetApi = {
  getByUrn(urn: string): Promise<DatasetRecord> {
    return requestJson<DatasetRecord>(`/api/datasets/${encodeURIComponent(urn)}`);
  },
};
