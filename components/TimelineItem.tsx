import type { Experience } from '@/data/profile_template';

type TimelineItemProps = {
  id?: string;
  link?: string;
} & Partial<Pick<Experience, 'description' | 'location' | 'period' | 'tasks'>> &
  Pick<Experience, 'organization' | 'title'>;

export function TimelineItem({
  title,
  period,
  organization,
  location,
  description,
  tasks,
  id,
  link,
}: TimelineItemProps) {
  const isCompact = !description && !tasks;
  const hasPeriod = Boolean(period?.trim());

  return (
    <article className={`timeline-item ${isCompact ? 'timeline-item--compact' : ''}`} id={id}>
      <div className="timeline-item__header">
        {link ? (
          <a href={link} target="_blank" rel="noreferrer" className="timeline-item__title-link">
            <h3>{title}</h3>
          </a>
        ) : (
          <h3>{title}</h3>
        )}
        {hasPeriod && <p className="timeline-date">{period}</p>}
      </div>
      <div className="timeline-org-row">
        {organization && <p className="timeline-org">{organization}</p>}
        {location && <p className="timeline-location">{location}</p>}
      </div>
      {description && <p className="timeline-description">{description}</p>}
      {tasks && tasks.length > 0 && (
        <ul className="bullet-list">
          {tasks.map((task) => (
            <li key={task}>{task}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
