import type { Skill } from '@/data/profile_template';

export function SkillGroup({ title, description, items }: Skill) {
  return (
    <article className="skill-group">
      <h3>{title}</h3>
      {description && <p className="skill-description">{description}</p>}
      <div className="skill-items">
        {items.map((item, index) => (
          <span key={item} className="skill-item">
            {item}
            {index < items.length - 1 && <span className="skill-separator">•</span>}
          </span>
        ))}
      </div>
    </article>
  );
}
