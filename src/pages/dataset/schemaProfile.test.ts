import type { DatasetColumn } from '../../api/contract';
import { summarizeSchema } from './schemaProfile';

const columns: DatasetColumn[] = [
  { name: 'account_id', type: 'STRING', description: 'Account identifier', nullable: false, classification: 'internal' },
  { name: 'email', type: 'STRING', description: 'Contact address', nullable: true, classification: 'restricted' },
  { name: 'created_at', type: 'TIMESTAMP', description: 'Creation time', nullable: true, classification: 'public' },
  { name: 'cost', type: 'FLOAT', description: 'Estimated cost', nullable: false, classification: 'confidential' },
];

describe('catalog schema profile', () => {
  it('summarizes column and classification totals from metadata', () => {
    expect(summarizeSchema(columns)).toEqual({
      totalColumns: 4,
      nullableColumns: 2,
      classifiedColumns: 4,
      restrictedColumns: 1,
      classificationCounts: { public: 1, internal: 1, confidential: 1, restricted: 1 },
    });
  });

  it('handles datasets with no cataloged columns', () => {
    expect(summarizeSchema([])).toEqual({
      totalColumns: 0,
      nullableColumns: 0,
      classifiedColumns: 0,
      restrictedColumns: 0,
      classificationCounts: { public: 0, internal: 0, confidential: 0, restricted: 0 },
    });
  });
});
