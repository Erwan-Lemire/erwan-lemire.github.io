import { experiences } from '@/data/profile';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';

export function ExperiencesSection() {
  return (
    <section className="section-card" id="experiences">
      <SectionHeader
        title="Expériences"
        intro="Des mandats et stages qui démontrent la progression de mon profil sur le terrain."
      />

      <div className="timeline">
        {experiences.map((item, idx) => (
          <TimelineItem
            key={`${item.period}-${item.title}`}
            id={`experience-${idx}`}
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

