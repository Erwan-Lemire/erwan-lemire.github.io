import { portfolioByLocale } from '@/data/profile';
import { useLocale } from '@/contexts/LocaleContext';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';
import { getIndexedSearchTargetId } from '@/utils';

export function SkillsSection() {
  const { locale, t } = useLocale();
  const { skills } = portfolioByLocale[locale];

  return (
    <section className="section-card" id="skills">
      <SectionHeader
        title={t.sections.skills.title}
        intro={t.sections.skills.intro}
      />

      <div className="timeline">
        {skills.map((skillGroup, idx) => (
          <TimelineItem
            key={skillGroup.title}
            id={getIndexedSearchTargetId('skill', idx)}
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

