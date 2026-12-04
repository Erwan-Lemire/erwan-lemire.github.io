type TimelineItemProps = {
  title: string;
  period: string;
  organization: string;
  location?: string;
  description?: string;
  tasks?: string[];
};

export function TimelineItem({
  title,
  period,
  organization,
  location,
  description,
  tasks,
}: TimelineItemProps) {
  const isCompact = !description && !tasks;

  return (
    <article className={`timeline-item ${isCompact ? 'timeline-item--compact' : ''}`}>
      <div className="timeline-item__header">
        <h3>{title}</h3>
        <p className="timeline-date">{period}</p>
      </div>
      <div className="timeline-org-row">
        <p className="timeline-org">{organization}</p>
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
