import { formations } from '@/data/profile';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';

export function FormationsSection() {
  return (
    <section className="section-card" id="formations">
      <SectionHeader
        title="Formations"
        intro="Le parcours académique qui soutient mon profil en technologies de l'information."
      />

      <div className="timeline">
        {formations.map((item, idx) => (
          <TimelineItem
            key={item.title}
            id={`formation-${idx}`}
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

