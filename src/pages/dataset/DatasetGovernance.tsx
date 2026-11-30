import type { DatasetRecord } from '../../api/contract';

export function DatasetGovernance({ dataset }: { dataset: DatasetRecord }) {
  return (
    <section className="dataset-panel" aria-labelledby="governance-heading">
      <h2 id="governance-heading">Governance</h2>
      <dl className="dataset-governance">
        <div><dt>Certification</dt><dd>{dataset.certified ? 'Certified' : 'Not certified'}</dd></div>
        <div><dt>Classification</dt><dd>{dataset.classification}</dd></div>
        <div><dt>Owner group</dt><dd>{dataset.owner.team}</dd></div>
        <div><dt>Business domain</dt><dd>{dataset.domain}</dd></div>
      </dl>
      <p className="governance-note">Contact the listed owner for access questions or corrections.</p>
    </section>
  );
}
