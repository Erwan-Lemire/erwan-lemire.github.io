import { projects } from '@/data/profile';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';

export function ProjectsSection() {
  return (
    <section className="section-card" id="projects">
      <SectionHeader
        title="Projets"
        intro="Une sélection de travaux qui illustrent le mieux mon profil technique et méthodologique."
      />

      <div className="timeline">
        {[...projects]
          .sort((a, b) => {
            const dateA = parseInt(a.period || '0', 10);
            const dateB = parseInt(b.period || '0', 10);
            return dateB - dateA;
          })
          .map((project, idx) => (
            <TimelineItem
              key={project.title}
              id={`project-${idx}`}
              title={project.title}
              period={project.period}
              organization={project.organization}
              location={project.location}
              description={project.description}
              tasks={project.tasks}
            />
          ))}
      </div>
    </section>
  );
}

