import { portfolioByLocale } from '@/data/profile';
import { useLocale } from '@/contexts/LocaleContext';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';
import { getIndexedSearchTargetId } from '@/utils';

export function CertificationsSection() {
  const { locale, t } = useLocale();
  const { certifications } = portfolioByLocale[locale];

  if (!certifications || certifications.length === 0) {
    return null;
  }

  return (
    <section className="section-card" id="certifications">
      <SectionHeader
        title={t.sections.certifications.title}
        intro={t.sections.certifications.intro}
      />

      <div className="timeline">
        {certifications.map((cert, idx) => (
          <TimelineItem
            key={cert.title}
            id={getIndexedSearchTargetId('certification', idx)}
            title={cert.title}
            organization={cert.issuer}
            period={cert.date}
            link={cert.link}
          />
        ))}
      </div>
    </section>
  );
}
