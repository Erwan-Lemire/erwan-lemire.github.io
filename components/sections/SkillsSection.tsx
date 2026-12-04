import { skills } from '@/data/profile';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';

export function SkillsSection() {
  return (
    <section className="section-card" id="skills">
      <SectionHeader
        title="Compétences"
        intro="Mes axes techniques principaux, organisés par domaine."
      />

      <div className="timeline">
        {skills.map((skillGroup, idx) => (
          <TimelineItem
            key={skillGroup.title}
            id={`skill-${idx}`}
            title={skillGroup.title}
            organization={skillGroup.description || ''}
            description={skillGroup.items.join(' • ')}
            period=""
          />
        ))}
      </div>
    </section>
  );
}

