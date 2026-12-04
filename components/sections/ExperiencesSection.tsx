import { portfolioByLocale } from '@/data/profile';
import { useLocale } from '@/contexts/LocaleContext';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';
import { getIndexedSearchTargetId } from '@/utils';

export function ExperiencesSection() {
  const { locale, t } = useLocale();
  const { experiences } = portfolioByLocale[locale];

  return (
    <section className="section-card" id="experiences">
      <SectionHeader
        title={t.sections.experience.title}
        intro={t.sections.experience.intro}
      />

      <div className="timeline">
        {experiences.map((item, idx) => (
          <TimelineItem
            key={`${item.period}-${item.title}`}
            id={getIndexedSearchTargetId('experience', idx)}
            title={item.title}
            period={item.period}
            organization={item.organization}
            location={item.location}
            description={item.description}
            tasks={item.tasks}
          />
        ))}
      </div>
    </section>
  );
}

