import type { Project } from '@/data/profile_template';

type ProjectCardProps = Omit<Project, 'link'>;

export function ProjectCard({
  title,
  period,
  organization,
  location,
  description,
  tasks,
  tags,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-header">
        <h3>{title}</h3>
        {period && <p className="project-period">{period}</p>}
      </div>
      <div className="project-meta">
        <p className="project-context">{organization}</p>
        {location && <p className="project-location">{location}</p>}
      </div>
      <p>{description}</p>
      <ul className="bullet-list">
        {tasks.map((task) => (
          <li key={task}>{task}</li>
        ))}
      </ul>
      <div className="tag-row">
        {tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
