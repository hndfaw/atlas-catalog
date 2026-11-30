import type { DatasetRecord } from '../../api/contract';
import { formatDate } from '../../utils/formatDate';

export function DatasetActivity({ dataset }: { dataset: DatasetRecord }) {
  const milestones = [
    { label: 'Added to catalog', date: dataset.createdAt, detail: 'The dataset record was first discovered by Atlas.' },
    { label: 'Metadata refreshed', date: dataset.updatedAt, detail: `The latest catalog metadata came from ${dataset.platform}.` },
  ].sort((left, right) => right.date.localeCompare(left.date));

  return (
    <section className="dataset-panel" aria-labelledby="activity-heading">
      <h2 id="activity-heading">Catalog activity</h2>
      <ol className="activity-timeline">
        {milestones.map((milestone) => (
          <li key={milestone.label}>
            <span className="activity-timeline__marker" aria-hidden="true" />
            <div><h3>{milestone.label}</h3><p>{milestone.detail}</p></div>
            <time dateTime={milestone.date}>{formatDate(milestone.date)}</time>
          </li>
        ))}
      </ol>
      <p className="dataset-panel__intro">Activity reflects catalog metadata timestamps. Source-side changes may occur between refreshes.</p>
    </section>
  );
}
