import { useEffect, useState } from 'react';
import type { SavedListRecord, SavedListSummary } from '../../api/contract';
import { listApi } from '../../api/listApi';

interface SavedListsState<T> {
  lists: T[];
  loading: boolean;
  error: string | null;
}

export function useSavedLists(): SavedListsState<SavedListSummary> {
  const [state, setState] = useState<SavedListsState<SavedListSummary>>({ lists: [], loading: true, error: null });
  useEffect(() => {
    let current = true;
    listApi.getAll().then((lists) => {
      if (current) setState({ lists, loading: false, error: null });
    }).catch((error: unknown) => {
      if (current) setState({ lists: [], loading: false, error: error instanceof Error ? error.message : 'Lists could not be loaded.' });
    });
    return () => { current = false; };
  }, []);
  return state;
}

export async function loadSavedList(id: string): Promise<SavedListRecord> {
  return listApi.getById(id);
}
