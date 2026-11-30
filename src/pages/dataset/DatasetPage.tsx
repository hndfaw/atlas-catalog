import { useState } from 'react';
import { DatasetColumns } from './DatasetColumns';
import { DatasetGovernance } from './DatasetGovernance';
import { DatasetLineage } from './DatasetLineage';
import { DatasetSummary } from './DatasetSummary';
import { DatasetProfile } from './DatasetProfile';
import { DatasetActivity } from './DatasetActivity';
import { useDatasetRecord } from './useDatasetRecord';

type DatasetTab = 'overview' | 'columns' | 'profile' | 'lineage' | 'governance' | 'activity';

const TABS: Array<{ key: DatasetTab; label: string }> = [
  { key: 'overview', label: 'Overview' },
  { key: 'columns', label: 'Columns' },
  { key: 'profile', label: 'Schema profile' },
  { key: 'lineage', label: 'Lineage' },
  { key: 'governance', label: 'Governance' },
  { key: 'activity', label: 'Activity' },
];

export default function DatasetPage({ urn }: { urn: string }) {
  const { dataset, loading, error } = useDatasetRecord(urn);
  const [activeTab, setActiveTab] = useState<DatasetTab>('overview');

  if (loading) return <main className="dataset-page" role="status">Loading dataset details…</main>;
  if (error || !dataset) return <main className="dataset-page" role="alert">{error ?? 'Dataset not found.'}</main>;

  return (
    <main className="dataset-page" id="main-content">
      <a className="back-link" href="/">← Back to search</a>
      <div className="dataset-page__heading">
        <div><p className="eyebrow">{dataset.domain.toUpperCase()}</p><h1>{dataset.name}</h1></div>
        <span className="dataset-urn">{dataset.urn}</span>
      </div>
      <div className="dataset-tabs" role="tablist" aria-label="Dataset details">
        {TABS.map((tab) => (
          <button
            role="tab"
            id={`tab-${tab.key}`}
            aria-controls={`panel-${tab.key}`}
            aria-selected={activeTab === tab.key}
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="dataset-tab-panel" id={`panel-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
        {activeTab === 'overview' && <DatasetSummary dataset={dataset} />}
        {activeTab === 'columns' && <DatasetColumns columns={dataset.columns} />}
        {activeTab === 'profile' && <DatasetProfile dataset={dataset} />}
        {activeTab === 'lineage' && <DatasetLineage dataset={dataset} />}
        {activeTab === 'governance' && <DatasetGovernance dataset={dataset} />}
        {activeTab === 'activity' && <DatasetActivity dataset={dataset} />}
      </div>
    </main>
  );
}
