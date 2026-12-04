import type { Project } from '@/data/profile_template';

export function getProjectsInDisplayOrder(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => {
    const periodA = Number(a.period?.match(/\d{4}/)?.[0] ?? 0);
    const periodB = Number(b.period?.match(/\d{4}/)?.[0] ?? 0);
    return periodB - periodA;
  });
}
