import { certifications } from '@/data/profile';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';

export function CertificationsSection() {
  if (!certifications || certifications.length === 0) {
    return null;
  }

  return (
    <section className="section-card" id="certifications">
      <SectionHeader
        title="Certifications"
        intro="Les certifications professionnelles qui valident mes compétences techniques."
      />

      <div className="timeline">
        {certifications.map((cert, idx) => (
          <TimelineItem
            key={cert.title}
            id={`certification-${idx}`}
            title={cert.title}
            organization={cert.issuer || ''}
            period={cert.date}
            link={cert.link}
          />
        ))}
      </div>
    </section>
  );
}
