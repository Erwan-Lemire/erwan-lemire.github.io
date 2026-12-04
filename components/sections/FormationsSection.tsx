import { portfolioByLocale } from '@/data/profile';
import { useLocale } from '@/contexts/LocaleContext';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';
import { getIndexedSearchTargetId } from '@/utils';

export function FormationsSection() {
  const { locale, t } = useLocale();
  const { formations } = portfolioByLocale[locale];

  return (
    <section className="section-card" id="formations">
      <SectionHeader
        title={t.sections.education.title}
        intro={t.sections.education.intro}
      />

      <div className="timeline">
        {formations.map((item, idx) => (
          <TimelineItem
            key={item.title}
            id={getIndexedSearchTargetId('formation', idx)}
            title={item.title}
            period={item.period}
            organization={item.organization}
            location={item.location}
          />
        ))}
      </div>
    </section>
  );
}

