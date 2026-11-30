import type { DatasetColumn, DatasetOwner, DatasetRecord } from '../../src/api/contract';
import { choose, seededRandom } from './random';

const FIRST_WORDS = ['account', 'activity', 'billing', 'campaign', 'device', 'event', 'invoice', 'journey', 'order', 'payment', 'profile', 'session', 'support', 'usage', 'warehouse'];
const SECOND_WORDS = ['archive', 'daily', 'detail', 'events', 'history', 'ledger', 'metrics', 'snapshot', 'summary', 'timeline'];
const DOMAINS = ['Finance', 'Growth', 'Operations', 'Product', 'Support'];
const TAGS = ['gdpr', 'pii', 'finance', 'internal', 'public', 'restricted', 'retention', 'sensitive'];
const PLATFORMS = ['BigQuery', 'Databricks', 'PostgreSQL', 'Snowflake'];
const CLASSIFICATIONS = ['public', 'internal', 'confidential', 'restricted'] as const;
const OWNER_NAMES = ['Alex Morgan', 'Ari Patel', 'Casey Rivera', 'Drew Kim', 'Jordan Lee', 'Morgan Chen', 'Riley Brooks', 'Sam Taylor'];
const OWNER_TEAMS = ['Analytics Engineering', 'Data Platform', 'Finance Systems', 'Product Insights'];
const COLUMN_NAMES = ['account_id', 'created_at', 'event_type', 'is_active', 'region', 'source_id', 'status', 'updated_at', 'user_id', 'value'];
const COLUMN_TYPES = ['BOOLEAN', 'DATE', 'FLOAT', 'INTEGER', 'STRING', 'TIMESTAMP'];

const ownerCache = new Map<string, DatasetOwner>();

function makeOwner(index: number): DatasetOwner {
  const id = `owner-${String(index + 1).padStart(2, '0')}`;
  const existing = ownerCache.get(id);
  if (existing) return existing;
  const displayName = OWNER_NAMES[index % OWNER_NAMES.length];
  const owner = {
    id,
    displayName,
    email: `${displayName.toLowerCase().replaceAll(' ', '.')}@atlas.example`,
    team: OWNER_TEAMS[index % OWNER_TEAMS.length],
  };
  ownerCache.set(id, owner);
  return owner;
}

function makeColumns(random: () => number, classification: DatasetRecord['classification']): DatasetColumn[] {
  const count = 4 + Math.floor(random() * 5);
  const names = [...COLUMN_NAMES];
  for (let index = names.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [names[index], names[swapIndex]] = [names[swapIndex], names[index]];
  }
  return names.slice(0, count).map((name) => ({
    name,
    type: choose(COLUMN_TYPES, random),
    description: `${name.replaceAll('_', ' ')} captured by the source system.`,
    nullable: random() > 0.35,
    classification,
  }));
}

export function createDatasetFixture(seed = 20261130, count = 1200): DatasetRecord[] {
  const random = seededRandom(seed);
  ownerCache.clear();
  const baseTime = Date.UTC(2025, 0, 1);

  return Array.from({ length: count }, (_, index) => {
    const suffix = String(index + 1).padStart(4, '0');
    const classification = choose(CLASSIFICATIONS, random);
    const createdAt = new Date(baseTime - Math.floor(random() * 1_000_000_000)).toISOString();
    const updatedAt = new Date(baseTime + Math.floor(random() * 30 * 86_400_000)).toISOString();
    const tags = [...new Set(Array.from({ length: 1 + Math.floor(random() * 4) }, () => choose(TAGS, random)))];
    const name = `${choose(FIRST_WORDS, random)}-${choose(SECOND_WORDS, random)}-${suffix}`;
    const domain = choose(DOMAINS, random);
    const owner = makeOwner(Math.floor(random() * OWNER_NAMES.length));

    return {
      urn: `urn:atlas:dataset:${name}`,
      name,
      description: `${domain} dataset for ${name.replaceAll('-', ' ')} and related reporting.`,
      owner,
      domain,
      tags,
      updatedAt,
      createdAt,
      rowCount: Math.floor(random() * 8_000_000),
      sizeBytes: Math.floor(random() * 90_000_000_000),
      platform: choose(PLATFORMS, random),
      path: `${domain.toLowerCase()}/${name}`,
      classification,
      certified: random() > 0.72,
      popularity: Math.floor(random() * 1000),
      columns: makeColumns(random, classification),
    };
  });
}

export const FIXTURE_SEED = 20261130;
export const FIXTURE_COUNT = 1200;
export const datasets = createDatasetFixture(FIXTURE_SEED, FIXTURE_COUNT);
