import { portfolioByLocale } from '@/data/profile';
import { useLocale } from '@/contexts/LocaleContext';
import { SectionHeader } from '@/components/SectionHeader';
import { TimelineItem } from '@/components/TimelineItem';
import { getIndexedSearchTargetId, getProjectsInDisplayOrder } from '@/utils';

export function ProjectsSection() {
  const { locale, t } = useLocale();
  const { projects } = portfolioByLocale[locale];

  return (
    <section className="section-card" id="projects">
      <SectionHeader
        title={t.sections.projects.title}
        intro={t.sections.projects.intro}
      />

      <div className="timeline">
        {getProjectsInDisplayOrder(projects).map((project, idx) => (
          <TimelineItem
            key={project.title}
            id={getIndexedSearchTargetId('project', idx)}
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

