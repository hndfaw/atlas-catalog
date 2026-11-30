import type { DatasetColumn } from '../../api/contract';

export interface SchemaProfile {
  totalColumns: number;
  nullableColumns: number;
  classifiedColumns: number;
  restrictedColumns: number;
  classificationCounts: Record<DatasetColumn['classification'], number>;
}

export function summarizeSchema(columns: DatasetColumn[]): SchemaProfile {
  const classificationCounts: SchemaProfile['classificationCounts'] = {
    public: 0,
    internal: 0,
    confidential: 0,
    restricted: 0,
  };
  columns.forEach((column) => { classificationCounts[column.classification] += 1; });
  return {
    totalColumns: columns.length,
    nullableColumns: columns.filter((column) => column.nullable).length,
    classifiedColumns: columns.filter((column) => Boolean(column.classification)).length,
    restrictedColumns: classificationCounts.restricted,
    classificationCounts,
  };
}
