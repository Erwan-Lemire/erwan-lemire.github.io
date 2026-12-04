import { skills } from '@/data/profile';
import { SectionHeader } from '@/components/SectionHeader';
import { SkillGroup } from '@/components/SkillGroup';

export function SkillsSection() {
  return (
    <section className="section-card" id="skills">
      <SectionHeader
        title="Compétences"
        intro="Mes axes techniques principaux, organisés par domaine pour une lecture rapide."
      />

      <div className="skills-grid">
        {skills.map((skillGroup) => (
          <SkillGroup
            key={skillGroup.title}
            title={skillGroup.title}
            description={skillGroup.description}
            items={skillGroup.items}
          />
        ))}
      </div>
    </section>
  );
}

