import type { SavedListRecord, SavedListSummary } from './contract';
import { requestJson } from './http';

export const listApi = {
  getAll(): Promise<SavedListSummary[]> {
    return requestJson<SavedListSummary[]>('/api/lists');
  },
  getById(id: string): Promise<SavedListRecord> {
    return requestJson<SavedListRecord>(`/api/lists/${encodeURIComponent(id)}`);
  },
};
