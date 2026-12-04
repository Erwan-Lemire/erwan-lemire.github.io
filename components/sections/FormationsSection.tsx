import { useLocale } from '@/contexts/LocaleContext';
import { usePortfolio } from '@/hooks/usePortfolio';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';
import type { Formation } from '@/data/profile_template';
import { getIndexedSearchTargetId } from '@/utils';

export function FormationsSection() {
  const { t } = useLocale();
  const { formations } = usePortfolio();

  return (
    <section className="section-card" id="formations">
      <SectionHeader
        title={t.sections.education.title}
        intro={t.sections.education.intro}
      />

      <div className="timeline">
        {formations.map((item: Formation, idx) => (
          <TimelineItem
            key={item.title}
            id={getIndexedSearchTargetId('formation', idx)}
            title={item.title}
            period={item.period}
            organization={item.organization}
            location={item.location}
            link={item.link}
          />
        ))}
      </div>
    </section>
  );
}

