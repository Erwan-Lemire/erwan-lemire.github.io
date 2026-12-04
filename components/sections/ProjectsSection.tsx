import { projects } from '@/data/profile';
import { SectionHeader } from '@/components/SectionHeader';
import { ProjectCard } from '@/components/ProjectCard';

export function ProjectsSection() {
  return (
    <section className="section-card" id="projects">
      <SectionHeader
        title="Projets"
        intro="Une sélection de travaux qui illustrent le mieux mon profil technique et méthodologique."
      />

      <div className="project-grid">
        {projects
          .sort((a, b) => {
            const dateA = parseInt(a.period || '0', 10);
            const dateB = parseInt(b.period || '0', 10);
            return dateB - dateA;
          })
          .map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              period={project.period}
              organization={project.organization}
              location={project.location}
              description={project.description}
              tasks={project.tasks}
              tags={project.tags}
            />
          ))}
      </div>
    </section>
  );
}

