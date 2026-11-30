import type { DatasetRecord } from '../../api/contract';
import { summarizeSchema } from './schemaProfile';

export function DatasetProfile({ dataset }: { dataset: DatasetRecord }) {
  const profile = summarizeSchema(dataset.columns);
  const classificationLabels = Object.entries(profile.classificationCounts)
    .filter(([, count]) => count > 0);

  return (
    <section className="dataset-panel" aria-labelledby="profile-heading">
      <h2 id="profile-heading">Schema profile</h2>
      <p className="dataset-panel__intro">This profile summarizes catalog metadata. It does not measure the live contents of the source table.</p>
      <dl className="schema-profile__summary">
        <div><dt>Cataloged columns</dt><dd>{profile.totalColumns}</dd></div>
        <div><dt>Nullable columns</dt><dd>{profile.nullableColumns}</dd></div>
        <div><dt>Restricted columns</dt><dd>{profile.restrictedColumns}</dd></div>
        <div><dt>Classified columns</dt><dd>{profile.classifiedColumns} of {profile.totalColumns}</dd></div>
      </dl>
      <h3>Classification breakdown</h3>
      <ul className="schema-profile__breakdown">
        {classificationLabels.map(([classification, count]) => (
          <li key={classification}><span>{classification}</span><strong>{count}</strong></li>
        ))}
        {classificationLabels.length === 0 && <li>No classified columns yet.</li>}
      </ul>
    </section>
  );
}
